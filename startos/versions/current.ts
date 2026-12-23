import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.27:0',
  releaseNotes: {
    en_US: `This version prepares your guardian for an upcoming Fedi app, in which your linked phone checks your guardian for alerts itself. Phones that are already linked keep getting alerts as before.

No settings need to change. The database update is one-way: after updating, you can’t go back to an earlier version.

Image commit: aed7974bc66fd89c891882e3f52be25fa2fee318. Fedimint: 0.13.1-fedi3.5.`,
    es_ES: `Esta versión prepara tu guardian para una próxima versión de la app Fedi, en la que tu teléfono vinculado consultará por sí mismo las alertas a tu guardian. Los teléfonos ya vinculados seguirán recibiendo las alertas como hasta ahora.

No necesitas cambiar la configuración. La actualización de la base de datos es irreversible: una vez que actualices, no podrás volver a una versión anterior.

Commit de la imagen: aed7974bc66fd89c891882e3f52be25fa2fee318. Fedimint: 0.13.1-fedi3.5.`,
    de_DE: `Diese Version bereitet deinen Guardian auf eine kommende Version der Fedi-App vor, in der dein verknüpftes Telefon selbst bei deinem Guardian nach Benachrichtigungen fragt. Bereits verknüpfte Telefone erhalten ihre Benachrichtigungen weiterhin wie bisher.

Du musst keine Einstellungen ändern. Das Datenbankupdate lässt sich nicht rückgängig machen: Danach kannst du nicht zu einer früheren Version zurückkehren.

Image-Commit: aed7974bc66fd89c891882e3f52be25fa2fee318. Fedimint: 0.13.1-fedi3.5.`,
    pl_PL: `Ta wersja przygotowuje Twojego guardiana na nadchodzącą wersję aplikacji Fedi, w której połączony telefon sam sprawdza alerty u Twojego guardiana. Telefony już połączone będą nadal otrzymywać alerty tak jak dotychczas.

Nie musisz zmieniać żadnych ustawień. Aktualizacja bazy danych jest nieodwracalna: po aktualizacji nie można wrócić do wcześniejszej wersji.

Commit obrazu: aed7974bc66fd89c891882e3f52be25fa2fee318. Fedimint: 0.13.1-fedi3.5.`,
    fr_FR: `Cette version prépare votre guardian à une prochaine version de l’application Fedi, dans laquelle votre téléphone associé interroge lui-même votre guardian pour obtenir ses alertes. Les téléphones déjà associés continuent de recevoir les alertes comme avant.

Vous n’avez aucun réglage à modifier. La mise à jour de la base de données est irréversible : après la mise à jour, vous ne pourrez plus revenir à une version antérieure.

Commit de l’image : aed7974bc66fd89c891882e3f52be25fa2fee318. Fedimint : 0.13.1-fedi3.5.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
