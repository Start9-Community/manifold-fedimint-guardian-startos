import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.29:0',
  releaseNotes: {
    en_US: `Includes the security update from 0.1.28. You can update directly if you skipped it.

A stalled relay connection is less likely to hold up other connections. Your guardian can also tell a future version of the Fedi app why it needs attention.

No settings need to change. After updating, you can’t go back to 0.1.28 or earlier.

Image commit: 8327bb2d35704e0caab007f6daa6b4dd2b67b798. Fedimint: 0.13.1-fedi7.1.`,
    es_ES: `Incluye la actualización de seguridad de la versión 0.1.28. Si te saltaste esa versión, puedes actualizar directamente a esta.

Ahora es menos probable que una conexión bloqueada con un servidor de retransmisión retrase otras conexiones. Tu guardian también podrá indicar a una futura versión de la app de Fedi por qué necesita tu atención.

No necesitas cambiar la configuración. Después de actualizar, no podrás volver a la versión 0.1.28 ni a ninguna anterior.

Commit de la imagen: 8327bb2d35704e0caab007f6daa6b4dd2b67b798. Fedimint: 0.13.1-fedi7.1.`,
    de_DE: `Enthält das Sicherheitsupdate aus Version 0.1.28. Wenn du diese Version übersprungen hast, kannst du direkt auf die neue Version aktualisieren.

Eine stockende Verbindung zu einem Relay bremst andere Verbindungen jetzt seltener aus. Dein Guardian kann einer künftigen Version der Fedi-App auch mitteilen, warum er deine Aufmerksamkeit braucht.

Du musst keine Einstellungen ändern. Nach dem Update kannst du nicht mehr zu Version 0.1.28 oder einer älteren Version zurückkehren.

Image-Commit: 8327bb2d35704e0caab007f6daa6b4dd2b67b798. Fedimint: 0.13.1-fedi7.1.`,
    pl_PL: `Ta wersja zawiera poprawkę bezpieczeństwa z wersji 0.1.28. Jeśli pominiesz wersję 0.1.28, możesz od razu zainstalować tę aktualizację.

Gdy połączenie z serwerem pośredniczącym się zawiesi, jest teraz mniej prawdopodobne, że spowolni to inne połączenia. Twój guardian będzie też mógł przekazać przyszłej wersji aplikacji Fedi, dlaczego wymaga Twojej uwagi.

Nie musisz zmieniać żadnych ustawień. Po aktualizacji nie będzie można wrócić do wersji 0.1.28 ani wcześniejszej.

Commit obrazu: 8327bb2d35704e0caab007f6daa6b4dd2b67b798. Fedimint: 0.13.1-fedi7.1.`,
    fr_FR: `Cette version inclut la mise à jour de sécurité de la version 0.1.28. Si vous avez sauté cette version, vous pouvez passer directement à celle-ci.

Une connexion bloquée avec un relais risque moins de ralentir les autres connexions. Votre guardian pourra aussi indiquer à une future version de l’application Fedi pourquoi il a besoin de votre attention.

Vous n’avez aucun réglage à modifier. Après la mise à jour, vous ne pourrez plus revenir à la version 0.1.28 ni à une version antérieure.

Commit de l’image : 8327bb2d35704e0caab007f6daa6b4dd2b67b798. Fedimint : 0.13.1-fedi7.1.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
