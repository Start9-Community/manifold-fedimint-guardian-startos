import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.24:0',
  releaseNotes: {
    en_US: `Behind-the-scenes improvements to the guardian. There are no configuration changes, and you do not need to do anything.

Image commit: c113f71c1d5e63dc087545f574292cb8eefd7fae.`,
    es_ES: `Mejoras internas del guardian. No hay cambios de configuración y no necesitas hacer nada.

Commit de la imagen: c113f71c1d5e63dc087545f574292cb8eefd7fae.`,
    de_DE: `Verbesserungen im Hintergrund des Guardians. Es gibt keine Konfigurationsänderungen, und du musst nichts tun.

Image-Commit: c113f71c1d5e63dc087545f574292cb8eefd7fae.`,
    pl_PL: `Usprawnienia guardiana działające w tle. Nie ma zmian w konfiguracji i nie musisz nic robić.

Commit obrazu: c113f71c1d5e63dc087545f574292cb8eefd7fae.`,
    fr_FR: `Améliorations internes du guardian. Il n’y a aucun changement de configuration, et vous n’avez rien à faire.

Commit de l’image : c113f71c1d5e63dc087545f574292cb8eefd7fae.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
