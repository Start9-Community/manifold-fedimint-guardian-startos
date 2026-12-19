import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.26:0',
  releaseNotes: {
    en_US: `The guardian now uses one name for each relay run by Fedimint. This fixes a problem that could stall setup of a new federation.

If your guardian isn’t verified, the new Get verified page shows how verification works and estimates what your open seats could earn.

No settings need to change. The database update is one-way: after updating, you can’t go back to an earlier version.

Image commit: 930ba4abcf8bc6936d4075e977ad9087291a2326. Fedimint: 0.13.1-fedi3.5.`,
    es_ES: `El guardian ahora usa un solo nombre para cada relay operado por Fedimint. Esto corrige un problema que podía bloquear la creación de una federación.

Si tu guardian no está verificado, la nueva página Get verified explica cómo funciona la verificación y muestra una estimación de lo que podrías ganar con tus puestos disponibles.

No necesitas cambiar la configuración. La actualización de la base de datos es irreversible: una vez que actualices, no podrás volver a una versión anterior.

Commit de la imagen: 930ba4abcf8bc6936d4075e977ad9087291a2326. Fedimint: 0.13.1-fedi3.5.`,
    de_DE: `Der Guardian verwendet jetzt für jedes von Fedimint betriebene Relay nur einen Namen. Damit ist ein Problem behoben, durch das die Einrichtung einer neuen Föderation stecken bleiben konnte.

Wenn dein Guardian nicht verifiziert ist, erklärt die neue Seite „Get verified“, wie die Verifizierung funktioniert und wie viel du mit deinen freien Plätzen voraussichtlich verdienen könntest.

Du musst keine Einstellungen ändern. Das Datenbankupdate lässt sich nicht rückgängig machen: Danach kannst du nicht zu einer früheren Version zurückkehren.

Image-Commit: 930ba4abcf8bc6936d4075e977ad9087291a2326. Fedimint: 0.13.1-fedi3.5.`,
    pl_PL: `Guardian używa teraz tylko jednej nazwy dla każdego serwera przekaźnikowego obsługiwanego przez Fedimint. Rozwiązuje to problem, który mógł blokować tworzenie nowej federacji.

Jeśli Twój guardian nie jest zweryfikowany, na nowej stronie „Get verified” znajdziesz opis procesu weryfikacji i szacunkowe zarobki z wolnych miejsc.

Nie musisz zmieniać żadnych ustawień. Aktualizacja bazy danych jest nieodwracalna: po aktualizacji nie można wrócić do wcześniejszej wersji.

Commit obrazu: 930ba4abcf8bc6936d4075e977ad9087291a2326. Fedimint: 0.13.1-fedi3.5.`,
    fr_FR: `Le guardian utilise désormais un seul nom pour chaque relais géré par Fedimint. Cela corrige un problème qui pouvait bloquer la création d’une fédération.

Si votre guardian n’est pas vérifié, la nouvelle page « Get verified » explique la procédure de vérification et indique ce que vos places disponibles pourraient vous rapporter.

Vous n’avez aucun réglage à modifier. La mise à jour de la base de données est irréversible : après la mise à jour, vous ne pourrez plus revenir à une version antérieure.

Commit de l’image : 930ba4abcf8bc6936d4075e977ad9087291a2326. Fedimint : 0.13.1-fedi3.5.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
