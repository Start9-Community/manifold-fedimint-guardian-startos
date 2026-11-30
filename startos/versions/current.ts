import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.21:0',
  releaseNotes: {
    en_US: `Each guardian seat now runs Fedimint 0.13.1-fedi1, up from 0.12. Your seats update their data on their first start, and they keep working with guardians that are still on older versions.

You can now take your earnings as ecash. On the Payouts page, every balance has one Withdraw button, where you choose Lightning or ecash. Ecash comes as one QR code for the whole balance, which you scan with the Fedi app. The page also lists payouts in progress and your payout history, and a Lightning payout shows as sent only once it has arrived. Fedi can switch ecash payouts off remotely if it ever needs to.

Federations with nothing to do can now use much less internet data. When Fedi turns this on, an idle seat slows down its consensus rounds, which cut idle data use by about 16 times in testing.

It also fixes a rare problem where a seat stopped keeping up with its federation at the end of a consensus session until the guardian was restarted.

There are no configuration changes. The guardian updates its payout records on its first start, and you do not need to do anything. After this update, the guardian cannot go back to 0.1.20.

Image commit: d79450165b4f370684ded25797d70cc54bb3ce95. Fedimint: 0.13.1-fedi1.`,
    es_ES: `Cada puesto de guardian ejecuta ahora Fedimint 0.13.1-fedi1, en lugar de 0.12. Tus puestos actualizan sus datos en su primer arranque y siguen funcionando con guardians que aún usan versiones anteriores.

Ahora puedes cobrar tus ganancias en ecash. En la página Payouts, cada saldo tiene un único botón Withdraw, donde eliges Lightning o ecash. El ecash llega como un solo código QR por todo el saldo, que escaneas con la app Fedi. La página también muestra los pagos en curso y tu historial de pagos, y un pago Lightning aparece como enviado solo cuando ha llegado. Fedi puede desactivar los pagos en ecash a distancia si alguna vez lo necesita.

Las federaciones sin actividad pueden usar ahora muchos menos datos de internet. Cuando Fedi lo activa, un puesto inactivo ralentiza sus rondas de consenso, lo que en pruebas redujo unas 16 veces los datos usados en reposo.

También corrige un problema poco frecuente por el que un puesto dejaba de seguir a su federación al final de una sesión de consenso hasta que se reiniciaba el guardian.

No hay cambios de configuración. El guardian actualiza sus registros de pagos en el primer arranque, y no necesitas hacer nada. Después de esta actualización, el guardian no puede volver a 0.1.20.

Commit de la imagen: d79450165b4f370684ded25797d70cc54bb3ce95. Fedimint: 0.13.1-fedi1.`,
    de_DE: `Jeder Guardian-Platz läuft jetzt mit Fedimint 0.13.1-fedi1 statt 0.12. Deine Plätze aktualisieren ihre Daten beim ersten Start und arbeiten weiter mit Guardians zusammen, die noch ältere Versionen verwenden.

Du kannst deine Einnahmen jetzt als Ecash auszahlen lassen. Auf der Seite Payouts hat jedes Guthaben einen einzigen Withdraw-Button, über den du Lightning oder Ecash wählst. Ecash kommt als ein QR-Code für das ganze Guthaben, den du mit der Fedi-App scannst. Die Seite zeigt außerdem laufende Auszahlungen und deinen Auszahlungsverlauf, und eine Lightning-Auszahlung gilt erst als gesendet, wenn sie angekommen ist. Fedi kann Ecash-Auszahlungen bei Bedarf aus der Ferne abschalten.

Föderationen ohne Aktivität können jetzt viel weniger Internetdaten verbrauchen. Wenn Fedi das einschaltet, verlangsamt ein untätiger Platz seine Konsensrunden, was den Datenverbrauch im Leerlauf in Tests auf etwa ein Sechzehntel senkte.

Außerdem behebt die Version ein seltenes Problem, bei dem ein Platz am Ende einer Konsenssitzung nicht mehr mit seiner Föderation Schritt hielt, bis der Guardian neu gestartet wurde.

Es gibt keine Konfigurationsänderungen. Der Guardian aktualisiert beim ersten Start seine Auszahlungsdaten, und du musst nichts tun. Nach diesem Update kann der Guardian nicht mehr zu 0.1.20 zurückkehren.

Image-Commit: d79450165b4f370684ded25797d70cc54bb3ce95. Fedimint: 0.13.1-fedi1.`,
    pl_PL: `Każde miejsce guardiana działa teraz na Fedimint 0.13.1-fedi1 zamiast 0.12. Twoje miejsca aktualizują swoje dane przy pierwszym uruchomieniu i nadal współpracują z guardianami, którzy używają jeszcze starszych wersji.

Możesz teraz wypłacać swoje zarobki w ecash. Na stronie Payouts każde saldo ma jeden przycisk Withdraw, w którym wybierasz Lightning lub ecash. Ecash pojawia się jako jeden kod QR na całe saldo, który skanujesz aplikacją Fedi. Strona pokazuje też wypłaty w toku i historię wypłat, a wypłata Lightning jest oznaczana jako wysłana dopiero wtedy, gdy dotrze. Fedi może w razie potrzeby zdalnie wyłączyć wypłaty w ecash.

Federacje bez aktywności mogą teraz zużywać znacznie mniej danych internetowych. Gdy Fedi to włączy, bezczynne miejsce spowalnia swoje rundy konsensusu, co w testach zmniejszyło zużycie danych w bezczynności około 16 razy.

Wydanie naprawia też rzadki problem, przez który miejsce na końcu sesji konsensusu przestawało nadążać za swoją federacją aż do ponownego uruchomienia guardiana.

Nie ma zmian w konfiguracji. Przy pierwszym uruchomieniu guardian aktualizuje swoje zapisy wypłat i nie musisz nic robić. Po tej aktualizacji guardian nie może wrócić do wersji 0.1.20.

Commit obrazu: d79450165b4f370684ded25797d70cc54bb3ce95. Fedimint: 0.13.1-fedi1.`,
    fr_FR: `Chaque place de guardian fonctionne désormais avec Fedimint 0.13.1-fedi1 au lieu de 0.12. Vos places mettent à jour leurs données au premier démarrage et continuent de fonctionner avec des guardians encore sur des versions plus anciennes.

Vous pouvez maintenant retirer vos gains en ecash. Sur la page Payouts, chaque solde a un seul bouton Withdraw, où vous choisissez Lightning ou ecash. L’ecash arrive sous la forme d’un seul code QR pour tout le solde, que vous scannez avec l’application Fedi. La page affiche aussi les paiements en cours et votre historique de paiements, et un paiement Lightning n’apparaît comme envoyé qu’une fois arrivé. Fedi peut désactiver les paiements en ecash à distance si nécessaire.

Les fédérations sans activité peuvent maintenant utiliser beaucoup moins de données internet. Quand Fedi l’active, une place inactive ralentit ses tours de consensus, ce qui a divisé par environ 16 les données utilisées au repos lors des tests.

Cette version corrige aussi un problème rare où une place cessait de suivre sa fédération à la fin d’une session de consensus jusqu’au redémarrage du guardian.

Il n’y a aucun changement de configuration. Le guardian met à jour ses enregistrements de paiements au premier démarrage, et vous n’avez rien à faire. Après cette mise à jour, le guardian ne peut plus revenir à 0.1.20.

Commit de l’image : d79450165b4f370684ded25797d70cc54bb3ce95. Fedimint : 0.13.1-fedi1.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
