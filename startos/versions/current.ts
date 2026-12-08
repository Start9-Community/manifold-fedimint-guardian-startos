import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.24:0',
  releaseNotes: {
    en_US: `Seats run Fedimint 0.13.1-fedi3.3, which accepts the larger request a member sends to start a social recovery with their verification video; before, guardians refused it in federations that connect over Iroh, so the recovery could not start.

This release also prepares the guardian for federations formed from guardian codes. That stays off until Fedi turns it on.

There are no configuration changes, and you do not need to do anything. This update does not change the guardian's database.

Image commit: c113f71c1d5e63dc087545f574292cb8eefd7fae. Fedimint: 0.13.1-fedi3.3.`,
    es_ES: `Los puestos ejecutan Fedimint 0.13.1-fedi3.3, que acepta la solicitud más grande que envía un miembro para iniciar una recuperación con su video de verificación; antes, los guardianes la rechazaban en las federaciones que se conectan por Iroh, así que la recuperación no podía empezar.

Esta versión también prepara el guardian para federaciones formadas con códigos de guardian. Esto sigue desactivado hasta que Fedi lo active.

No hay cambios de configuración y no necesitas hacer nada. Esta actualización no cambia la base de datos del guardian.

Commit de la imagen: c113f71c1d5e63dc087545f574292cb8eefd7fae. Fedimint: 0.13.1-fedi3.3.`,
    de_DE: `Die Plätze laufen mit Fedimint 0.13.1-fedi3.3, das die größere Anfrage annimmt, mit der ein Mitglied eine Wiederherstellung mit seinem Bestätigungsvideo startet; bisher lehnten Guardians sie in Föderationen ab, die über Iroh verbunden sind, sodass die Wiederherstellung nicht starten konnte.

Diese Version bereitet den Guardian außerdem auf Föderationen vor, die aus Guardian-Codes gebildet werden. Das bleibt ausgeschaltet, bis Fedi es einschaltet.

Es gibt keine Konfigurationsänderungen, und du musst nichts tun. Dieses Update ändert die Datenbank des Guardians nicht.

Image-Commit: c113f71c1d5e63dc087545f574292cb8eefd7fae. Fedimint: 0.13.1-fedi3.3.`,
    pl_PL: `Miejsca działają na Fedimint 0.13.1-fedi3.3, który przyjmuje większe żądanie, jakie członek wysyła, aby rozpocząć odzyskiwanie ze swoim filmem weryfikacyjnym; wcześniej guardianie odrzucali je w federacjach łączących się przez Iroh, więc odzyskiwanie nie mogło się rozpocząć.

To wydanie przygotowuje też guardiana do federacji tworzonych z kodów guardiana. Pozostaje to wyłączone, dopóki Fedi tego nie włączy.

Nie ma zmian w konfiguracji i nie musisz nic robić. Ta aktualizacja nie zmienia bazy danych guardiana.

Commit obrazu: c113f71c1d5e63dc087545f574292cb8eefd7fae. Fedimint: 0.13.1-fedi3.3.`,
    fr_FR: `Les places utilisent Fedimint 0.13.1-fedi3.3, qui accepte la requête plus volumineuse qu’un membre envoie pour lancer une récupération avec sa vidéo de vérification ; auparavant, les guardians la refusaient dans les fédérations connectées via Iroh, si bien que la récupération ne pouvait pas démarrer.

Cette version prépare aussi le guardian aux fédérations formées à partir de codes de guardian. Cette fonction reste désactivée tant que Fedi ne l’active pas.

Il n’y a aucun changement de configuration, et vous n’avez rien à faire. Cette mise à jour ne modifie pas la base de données du guardian.

Commit de l’image : c113f71c1d5e63dc087545f574292cb8eefd7fae. Fedimint : 0.13.1-fedi3.3.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
