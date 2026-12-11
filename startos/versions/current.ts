import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.25:0',
  releaseNotes: {
    en_US: `The guardian now connects to other guardians and to Fedi apps through relays run by Fedimint instead of public third-party relays. There are no configuration changes, and you do not need to do anything.

Image commit: 7700bb39dce27394e3db191f37417825e6e36a60. Fedimint: 0.13.1-fedi3.4.`,
    es_ES: `El guardian ahora se conecta con los demás guardians y con las apps de Fedi a través de relays operados por Fedimint, en lugar de relays públicos de terceros. No hay cambios de configuración y no necesitas hacer nada.

Commit de la imagen: 7700bb39dce27394e3db191f37417825e6e36a60. Fedimint: 0.13.1-fedi3.4.`,
    de_DE: `Der Guardian verbindet sich jetzt über von Fedimint betriebene Relays mit anderen Guardians und mit Fedi-Apps statt über öffentliche Relays Dritter. Es gibt keine Konfigurationsänderungen, und du musst nichts tun.

Image-Commit: 7700bb39dce27394e3db191f37417825e6e36a60. Fedimint: 0.13.1-fedi3.4.`,
    pl_PL: `Guardian łączy się teraz z innymi guardianami i z aplikacjami Fedi przez relaye prowadzone przez Fedimint zamiast przez publiczne relaye stron trzecich. Nie ma zmian w konfiguracji i nie musisz nic robić.

Commit obrazu: 7700bb39dce27394e3db191f37417825e6e36a60. Fedimint: 0.13.1-fedi3.4.`,
    fr_FR: `Le guardian se connecte désormais aux autres guardians et aux apps Fedi via des relais gérés par Fedimint, au lieu de relais publics tiers. Il n’y a aucun changement de configuration, et vous n’avez rien à faire.

Commit de l’image : 7700bb39dce27394e3db191f37417825e6e36a60. Fedimint : 0.13.1-fedi3.4.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
