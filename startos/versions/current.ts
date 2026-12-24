import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.28:0',
  releaseNotes: {
    en_US: `Security update: this version fixes a security problem in the networking library your guardian uses. Please update as soon as you can.

No settings need to change. If you update from 0.1.26 or earlier, the database update is one-way: you can’t go back to an earlier version than 0.1.27.

Image commit: 09b75d1973176e6a12898fdcd9261e626262f001. Fedimint: 0.13.1-fedi3.7.`,
    es_ES: `Actualización de seguridad: esta versión corrige un problema de seguridad en la biblioteca de red que usa tu guardian. Actualiza lo antes posible.

No necesitas cambiar la configuración. Si actualizas desde la 0.1.26 o una versión anterior, la actualización de la base de datos es irreversible: no podrás volver a una versión anterior a la 0.1.27.

Commit de la imagen: 09b75d1973176e6a12898fdcd9261e626262f001. Fedimint: 0.13.1-fedi3.7.`,
    de_DE: `Sicherheitsupdate: Diese Version behebt ein Sicherheitsproblem in der Netzwerkbibliothek, die dein Guardian verwendet. Bitte aktualisiere so bald wie möglich.

Du musst keine Einstellungen ändern. Wenn du von 0.1.26 oder einer älteren Version aktualisierst, lässt sich das Datenbankupdate nicht rückgängig machen: Du kannst dann nicht zu einer Version vor 0.1.27 zurückkehren.

Image-Commit: 09b75d1973176e6a12898fdcd9261e626262f001. Fedimint: 0.13.1-fedi3.7.`,
    pl_PL: `Aktualizacja bezpieczeństwa: ta wersja usuwa problem z bezpieczeństwem w bibliotece sieciowej, z której korzysta Twój guardian. Zaktualizuj go jak najszybciej.

Nie musisz zmieniać żadnych ustawień. Jeśli aktualizujesz z wersji 0.1.26 lub starszej, aktualizacja bazy danych jest nieodwracalna: nie można wrócić do wersji starszej niż 0.1.27.

Commit obrazu: 09b75d1973176e6a12898fdcd9261e626262f001. Fedimint: 0.13.1-fedi3.7.`,
    fr_FR: `Mise à jour de sécurité : cette version corrige un problème de sécurité dans la bibliothèque réseau utilisée par votre guardian. Faites la mise à jour dès que possible.

Vous n’avez aucun réglage à modifier. Si vous partez de la version 0.1.26 ou d’une version antérieure, la mise à jour de la base de données est irréversible : vous ne pourrez pas revenir à une version antérieure à la 0.1.27.

Commit de l’image : 09b75d1973176e6a12898fdcd9261e626262f001. Fedimint : 0.13.1-fedi3.7.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
