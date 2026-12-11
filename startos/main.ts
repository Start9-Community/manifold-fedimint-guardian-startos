import * as fs from 'fs'
import { FileHelper } from '@start9labs/start-sdk'
import { manifest as bitcoinManifest } from 'bitcoin-core-startos/startos/manifest'
import {
  rpcCookieName,
  rpcHostId,
  rpcPort,
  rpcVolumeId,
} from 'bitcoin-core-startos/startos/utils'
import { storeJson } from './fileModels/store'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { passwordContainerPath, passwordVolumePath, uiPort } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  const password = await storeJson
    .read((s) => s?.operatorPassword)
    .const(effects)
  if (!password)
    throw new Error(i18n('Set the dashboard password before starting.'))
  // The daemon refuses a password file readable by other users.
  fs.writeFileSync(passwordVolumePath, `${password}\n`, { mode: 0o600 })
  fs.chmodSync(passwordVolumePath, 0o600)

  // An older Bitcoin lacks the public volume, and mounting a missing volume fails the start.
  const hasRpcVolume = await sdk
    .getServiceManifest(effects, 'bitcoind', (m) =>
      m?.volumes.includes(rpcVolumeId),
    )
    .const()
  if (hasRpcVolume === false) {
    return sdk.Daemons.of(effects).addHealthCheck('bitcoin', {
      ready: {
        display: i18n('Bitcoin Connection'),
        trigger: sdk.trigger.onceTrigger,
        gracePeriod: 0,
        fn: () => ({
          result: 'failure',
          message: i18n('Update Bitcoin so the guardian can connect to it'),
        }),
      },
      requires: [],
    })
  }

  const mounts = sdk.Mounts.of()
    .mountVolume({
      volume: sdk.volumes.main,
      subpath: null,
      mountpoint: '/data',
      readonly: false,
    })
    .mountDependency<typeof bitcoinManifest>({
      dependencyId: 'bitcoind',
      volumeId: rpcVolumeId,
      subpath: null,
      mountpoint: '/mnt/bitcoin',
      readonly: true,
    })
  const sub = sdk.SubContainer.of(
    effects,
    { imageId: 'fman' },
    mounts,
    'fman-sub',
  )
  const address = await sdk.host
    .getBridgeAddress(effects, {
      packageId: 'bitcoind',
      hostId: rpcHostId,
      internalPort: rpcPort,
      ssl: false,
    })
    .const()
  if (!address) throw new Error(i18n('Local Bitcoin is not reachable.'))
  const rootfs = await sub.rootfs
  const cookie = await FileHelper.string(
    `${rootfs}/mnt/bitcoin/${rpcCookieName}`,
  )
    .read(
      (value) => value?.trim(),
      (previous, next) => next === null || previous === next,
    )
    .const(effects)
  if (!cookie || !/^[^:]+:.+$/.test(cookie)) {
    throw new Error(i18n('Local Bitcoin RPC credentials are unavailable.'))
  }
  const colon = cookie.indexOf(':')

  return sdk.Daemons.of(effects).addDaemon('fman', {
    subcontainer: sub,
    exec: {
      command: [
        '/bin/fleet-manager',
        'serve',
        '--data-dir',
        '/data',
        '--manifold-environment',
        'production',
        '--bitcoind-url',
        `http://${address}`,
        '--bitcoind-username',
        cookie.slice(0, colon),
        `--bitcoind-password=${cookie.slice(colon + 1)}`,
        '--esplora-url',
        'https://mempool.space/api',
        '--admin-http-bind',
        `0.0.0.0:${uiPort}`,
        '--admin-http-auth',
        'password',
        '--admin-http-password-file',
        passwordContainerPath,
      ],
      // Otherwise inherited from the container runtime as `warn`, hiding the daemon's info logs.
      env: { RUST_LOG: 'info' },
    },
    ready: {
      display: i18n('Operator Dashboard'),
      fn: () =>
        sdk.healthCheck.checkPortListening(effects, uiPort, {
          successMessage: i18n('The operator dashboard is ready'),
          errorMessage: i18n('The operator dashboard is not ready'),
        }),
    },
    requires: [],
  })
})
