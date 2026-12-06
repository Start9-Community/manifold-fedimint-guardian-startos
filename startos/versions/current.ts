import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.23:0',
  releaseNotes: {
    en_US: `Guardian seats now keep their connections to the other guardians of a federation through short network stalls. Seats run Fedimint 0.13.1-fedi3.2, which waits as long as Fedimint 0.12 did before it gives up on a quiet connection to another guardian, so a slow network no longer cuts a seat off from one of its peers. Fedi can also switch the timeouts of the seats' other connections remotely, and that switch now takes effect without restarting the seats.

The guardian now takes on new seats gradually. On top of the seats it already runs, it can sell 3 more now and 3 more each week, up to what your machine allows. Seats you already run are not affected. The seat capacity hint on the dashboard shows how many seats are unlocked so far.

A phone linked to the guardian for mobile notifications can now approve federation members' social recoveries, once the Fedi app supports it. The seat passwords stay on the guardian. A phone linked before this update has to be linked again for this.

There are no configuration changes, and you do not need to do anything. The guardian updates its database on its first start, so after this update it cannot go back to 0.1.22.

Image commit: 1893bb13a9f0b0f7087d81ef08cd1e1a930cbb63. Fedimint: 0.13.1-fedi3.2.`,
    es_ES: `Los puestos de guardian ahora mantienen sus conexiones con los demás guardians de una federación durante cortes breves de la red. Los puestos ejecutan Fedimint 0.13.1-fedi3.2, que espera tanto como Fedimint 0.12 antes de abandonar una conexión inactiva con otro guardian, así que una red lenta ya no deja a un puesto aislado de uno de sus pares. Fedi también puede cambiar a distancia los tiempos de espera de las demás conexiones de los puestos, y ese cambio ahora se aplica sin reiniciar los puestos.

El guardian ahora acepta puestos nuevos de forma gradual. Además de los puestos que ya ejecuta, puede vender 3 más ahora y 3 más cada semana, hasta lo que permita tu máquina. Los puestos que ya ejecutas no se ven afectados. La indicación de capacidad de puestos del panel muestra cuántos puestos se han desbloqueado hasta ahora.

Un teléfono vinculado al guardian para las notificaciones móviles ahora puede aprobar las recuperaciones sociales de los miembros de una federación, cuando la app de Fedi lo admita. Las contraseñas de los puestos se quedan en el guardian. Un teléfono vinculado antes de esta actualización tiene que vincularse de nuevo para ello.

No hay cambios de configuración y no necesitas hacer nada. El guardian actualiza su base de datos en su primer arranque, así que después de esta actualización no puede volver a 0.1.22.

Commit de la imagen: 1893bb13a9f0b0f7087d81ef08cd1e1a930cbb63. Fedimint: 0.13.1-fedi3.2.`,
    de_DE: `Guardian-Plätze halten ihre Verbindungen zu den anderen Guardians einer Föderation jetzt auch bei kurzen Netzwerkaussetzern aufrecht. Die Plätze laufen mit Fedimint 0.13.1-fedi3.2, das so lange wie Fedimint 0.12 wartet, bevor es eine stille Verbindung zu einem anderen Guardian aufgibt. Ein langsames Netzwerk trennt einen Platz also nicht mehr von einem seiner Peers. Fedi kann außerdem die Zeitlimits der übrigen Verbindungen der Plätze aus der Ferne umschalten, und diese Umschaltung wirkt jetzt, ohne die Plätze neu zu starten.

Der Guardian nimmt neue Plätze jetzt schrittweise an. Zusätzlich zu den Plätzen, die er schon betreibt, kann er jetzt 3 weitere verkaufen und jede Woche 3 mehr, bis zu dem, was dein Rechner zulässt. Plätze, die du schon betreibst, sind nicht betroffen. Der Hinweis zur Platzkapazität im Dashboard zeigt, wie viele Plätze bisher freigeschaltet sind.

Ein Telefon, das für mobile Benachrichtigungen mit dem Guardian verknüpft ist, kann jetzt soziale Wiederherstellungen von Föderationsmitgliedern genehmigen, sobald die Fedi-App das unterstützt. Die Passwörter der Plätze bleiben auf dem Guardian. Ein Telefon, das vor diesem Update verknüpft wurde, muss dafür neu verknüpft werden.

Es gibt keine Konfigurationsänderungen, und du musst nichts tun. Der Guardian aktualisiert beim ersten Start seine Datenbank, daher kann er nach diesem Update nicht mehr zu 0.1.22 zurückkehren.

Image-Commit: 1893bb13a9f0b0f7087d81ef08cd1e1a930cbb63. Fedimint: 0.13.1-fedi3.2.`,
    pl_PL: `Miejsca guardiana utrzymują teraz połączenia z pozostałymi guardianami federacji podczas krótkich przestojów sieci. Miejsca działają na Fedimint 0.13.1-fedi3.2, który czeka tak długo jak Fedimint 0.12, zanim zrezygnuje z cichego połączenia z innym guardianem, więc wolna sieć nie odcina już miejsca od jednego z jego peerów. Fedi może też zdalnie przełączyć limity czasu pozostałych połączeń miejsc, a to przełączenie działa teraz bez restartu miejsc.

Guardian przyjmuje teraz nowe miejsca stopniowo. Oprócz miejsc, które już prowadzi, może teraz sprzedać 3 kolejne i co tydzień 3 następne, aż do tego, na co pozwala twój komputer. Miejsca, które już prowadzisz, się nie zmieniają. Podpowiedź o pojemności miejsc w panelu pokazuje, ile miejsc odblokowano do tej pory.

Telefon połączony z guardianem na potrzeby powiadomień mobilnych może teraz zatwierdzać społecznościowe odzyskiwanie kont członków federacji, gdy aplikacja Fedi zacznie to obsługiwać. Hasła miejsc zostają na guardianie. Telefon połączony przed tą aktualizacją trzeba w tym celu połączyć ponownie.

Nie ma zmian w konfiguracji i nie musisz nic robić. Guardian aktualizuje swoją bazę danych przy pierwszym uruchomieniu, więc po tej aktualizacji nie może wrócić do wersji 0.1.22.

Commit obrazu: 1893bb13a9f0b0f7087d81ef08cd1e1a930cbb63. Fedimint: 0.13.1-fedi3.2.`,
    fr_FR: `Les places de guardian gardent désormais leurs connexions avec les autres guardians d’une fédération pendant les brèves coupures du réseau. Les places utilisent Fedimint 0.13.1-fedi3.2, qui attend aussi longtemps que Fedimint 0.12 avant d’abandonner une connexion silencieuse avec un autre guardian ; un réseau lent ne coupe donc plus une place de l’un de ses pairs. Fedi peut aussi changer à distance les délais des autres connexions des places, et ce changement s’applique désormais sans redémarrer les places.

Le guardian accepte désormais les nouvelles places progressivement. En plus des places qu’il fait déjà tourner, il peut en vendre 3 de plus maintenant, puis 3 de plus chaque semaine, dans la limite de ce que permet votre machine. Les places que vous faites déjà tourner ne sont pas concernées. L’indication de capacité du tableau de bord montre combien de places sont débloquées jusqu’ici.

Un téléphone lié au guardian pour les notifications mobiles peut désormais approuver les récupérations sociales des membres d’une fédération, dès que l’application Fedi le permettra. Les mots de passe des places restent sur le guardian. Un téléphone lié avant cette mise à jour doit être lié à nouveau pour cela.

Il n’y a aucun changement de configuration, et vous n’avez rien à faire. Le guardian met à jour sa base de données au premier démarrage ; après cette mise à jour, il ne peut donc plus revenir à 0.1.22.

Commit de l’image : 1893bb13a9f0b0f7087d81ef08cd1e1a930cbb63. Fedimint : 0.13.1-fedi3.2.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
