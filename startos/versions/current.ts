import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.22:0',
  releaseNotes: {
    en_US: `The guardian and its seats now use less memory over time, because two memory leaks are fixed, and they handle consensus messages faster.

There are no configuration changes, and you do not need to do anything. After this update, the guardian cannot go back to 0.1.21.

Image commit: cce6c56bb9cbf6d3dfa082b3f6be278ea9cf59e0. Fedimint: 0.13.1-fedi3.`,
    es_ES: `El guardian y sus puestos ahora usan menos memoria con el tiempo, porque se corrigen dos fugas de memoria, y procesan los mensajes de consenso más rápido.

No hay cambios de configuración y no necesitas hacer nada. Después de esta actualización, el guardian no puede volver a 0.1.21.

Commit de la imagen: cce6c56bb9cbf6d3dfa082b3f6be278ea9cf59e0. Fedimint: 0.13.1-fedi3.`,
    de_DE: `Der Guardian und seine Plätze verbrauchen jetzt mit der Zeit weniger Speicher, weil zwei Speicherlecks behoben sind, und sie verarbeiten Konsensnachrichten schneller.

Es gibt keine Konfigurationsänderungen, und du musst nichts tun. Nach diesem Update kann der Guardian nicht mehr zu 0.1.21 zurückkehren.

Image-Commit: cce6c56bb9cbf6d3dfa082b3f6be278ea9cf59e0. Fedimint: 0.13.1-fedi3.`,
    pl_PL: `Guardian i jego miejsca zużywają teraz z czasem mniej pamięci, bo naprawiono dwa wycieki pamięci, i szybciej obsługują wiadomości konsensusu.

Nie ma zmian w konfiguracji i nie musisz nic robić. Po tej aktualizacji guardian nie może wrócić do wersji 0.1.21.

Commit obrazu: cce6c56bb9cbf6d3dfa082b3f6be278ea9cf59e0. Fedimint: 0.13.1-fedi3.`,
    fr_FR: `Le guardian et ses places utilisent désormais moins de mémoire au fil du temps, grâce à la correction de deux fuites de mémoire, et traitent plus vite les messages de consensus.

Il n’y a aucun changement de configuration, et vous n’avez rien à faire. Après cette mise à jour, le guardian ne peut plus revenir à 0.1.21.

Commit de l’image : cce6c56bb9cbf6d3dfa082b3f6be278ea9cf59e0. Fedimint : 0.13.1-fedi3.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
