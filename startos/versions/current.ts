import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.23:0',
  releaseNotes: {
    en_US: `Guardian seats now keep their connections to the other guardians of a federation through short network stalls. Seats run Fedimint 0.13.1-fedi3.2, which waits as long as Fedimint 0.12 did before it gives up on a quiet connection to another guardian, so a slow network no longer cuts a seat off from one of its peers. Fedi can also switch the timeouts of the seats' other connections remotely, and that switch now takes effect without restarting the seats.

The guardian now takes on new seats gradually. On top of the seats it already runs, it can sell 3 more now and 3 more each week, up to what your machine allows. Seats you already run are not affected. The seat capacity hint on the dashboard shows how many seats are unlocked so far.

If the guardian's data is on btrfs, as on every StartOS server, its seats now write about half as much to the disk: from this update on, the seats' new database files skip btrfs copy-on-write, which spares the drive. Other filesystems are not affected.

A Lightning payout that stopped without a result the guardian can read now shows as Needs attention instead of staying in progress. Cancelling an ecash payout now refreshes its status even when the cancel fails.

The guardian can also run all of its seats in one process, which uses less memory. This stays off unless Fedi switches it on, and switching needs no restart.

There are no configuration changes, and you do not need to do anything. The guardian updates its database on its first start, so after this update it cannot go back to 0.1.22.

Image commit: 3bf597d3f73122678d91b69c2c32da7dfa850084. Fedimint: 0.13.1-fedi3.2.`,
    es_ES: `Los puestos de guardian ahora mantienen sus conexiones con los demás guardians de una federación durante cortes breves de la red. Los puestos ejecutan Fedimint 0.13.1-fedi3.2, que espera tanto como Fedimint 0.12 antes de abandonar una conexión inactiva con otro guardian, así que una red lenta ya no deja a un puesto aislado de uno de sus pares. Fedi también puede cambiar a distancia los tiempos de espera de las demás conexiones de los puestos, y ese cambio ahora se aplica sin reiniciar los puestos.

El guardian ahora acepta puestos nuevos de forma gradual. Además de los puestos que ya ejecuta, puede vender 3 más ahora y 3 más cada semana, hasta lo que permita tu máquina. Los puestos que ya ejecutas no se ven afectados. La indicación de capacidad de puestos del panel muestra cuántos puestos se han desbloqueado hasta ahora.

Si los datos del guardian están en btrfs, como en todos los servidores StartOS, sus puestos ahora escriben en el disco aproximadamente la mitad: desde esta actualización, los archivos nuevos de las bases de datos de los puestos no usan la copia en escritura de btrfs, lo que cuida el disco. Los demás sistemas de archivos no se ven afectados.

Un pago por Lightning que se detuvo sin un resultado que el guardian pueda leer ahora aparece como «Needs attention» en lugar de seguir en curso. Cancelar un pago en ecash ahora actualiza su estado aunque la cancelación falle.

El guardian también puede ejecutar todos sus puestos en un solo proceso, que usa menos memoria. Esto sigue desactivado salvo que Fedi lo active, y el cambio no requiere reiniciar.

No hay cambios de configuración y no necesitas hacer nada. El guardian actualiza su base de datos en su primer arranque, así que después de esta actualización no puede volver a 0.1.22.

Commit de la imagen: 3bf597d3f73122678d91b69c2c32da7dfa850084. Fedimint: 0.13.1-fedi3.2.`,
    de_DE: `Guardian-Plätze halten ihre Verbindungen zu den anderen Guardians einer Föderation jetzt auch bei kurzen Netzwerkaussetzern aufrecht. Die Plätze laufen mit Fedimint 0.13.1-fedi3.2, das so lange wie Fedimint 0.12 wartet, bevor es eine stille Verbindung zu einem anderen Guardian aufgibt. Ein langsames Netzwerk trennt einen Platz also nicht mehr von einem seiner Peers. Fedi kann außerdem die Zeitlimits der übrigen Verbindungen der Plätze aus der Ferne umschalten, und diese Umschaltung wirkt jetzt, ohne die Plätze neu zu starten.

Der Guardian nimmt neue Plätze jetzt schrittweise an. Zusätzlich zu den Plätzen, die er schon betreibt, kann er jetzt 3 weitere verkaufen und jede Woche 3 mehr, bis zu dem, was dein Rechner zulässt. Plätze, die du schon betreibst, sind nicht betroffen. Der Hinweis zur Platzkapazität im Dashboard zeigt, wie viele Plätze bisher freigeschaltet sind.

Liegen die Daten des Guardians auf btrfs, wie auf jedem StartOS-Server, schreiben seine Plätze jetzt etwa halb so viel auf die Festplatte: Ab diesem Update verzichten die neuen Datenbankdateien der Plätze auf das Copy-on-Write von btrfs, was das Laufwerk schont. Andere Dateisysteme sind nicht betroffen.

Eine Lightning-Auszahlung, die ohne ein für den Guardian lesbares Ergebnis angehalten hat, wird jetzt als „Needs attention“ angezeigt, statt weiter als laufend zu gelten. Das Abbrechen einer Ecash-Auszahlung aktualisiert jetzt ihren Status, auch wenn der Abbruch fehlschlägt.

Der Guardian kann außerdem alle seine Plätze in einem einzigen Prozess betreiben, der weniger Speicher braucht. Das bleibt ausgeschaltet, solange Fedi es nicht einschaltet, und die Umschaltung braucht keinen Neustart.

Es gibt keine Konfigurationsänderungen, und du musst nichts tun. Der Guardian aktualisiert beim ersten Start seine Datenbank, daher kann er nach diesem Update nicht mehr zu 0.1.22 zurückkehren.

Image-Commit: 3bf597d3f73122678d91b69c2c32da7dfa850084. Fedimint: 0.13.1-fedi3.2.`,
    pl_PL: `Miejsca guardiana utrzymują teraz połączenia z pozostałymi guardianami federacji podczas krótkich przestojów sieci. Miejsca działają na Fedimint 0.13.1-fedi3.2, który czeka tak długo jak Fedimint 0.12, zanim zrezygnuje z cichego połączenia z innym guardianem, więc wolna sieć nie odcina już miejsca od jednego z jego peerów. Fedi może też zdalnie przełączyć limity czasu pozostałych połączeń miejsc, a to przełączenie działa teraz bez restartu miejsc.

Guardian przyjmuje teraz nowe miejsca stopniowo. Oprócz miejsc, które już prowadzi, może teraz sprzedać 3 kolejne i co tydzień 3 następne, aż do tego, na co pozwala twój komputer. Miejsca, które już prowadzisz, się nie zmieniają. Podpowiedź o pojemności miejsc w panelu pokazuje, ile miejsc odblokowano do tej pory.

Jeśli dane guardiana są na btrfs, jak na każdym serwerze StartOS, jego miejsca zapisują teraz na dysk mniej więcej o połowę mniej: od tej aktualizacji nowe pliki baz danych miejsc pomijają copy-on-write btrfs, co oszczędza dysk. Inne systemy plików się nie zmieniają.

Wypłata przez Lightning, która zatrzymała się bez wyniku możliwego do odczytania przez guardiana, jest teraz oznaczona jako „Needs attention”, zamiast pozostawać w toku. Anulowanie wypłaty w ecash odświeża teraz jej stan, nawet gdy anulowanie się nie powiedzie.

Guardian może też uruchamiać wszystkie swoje miejsca w jednym procesie, który zużywa mniej pamięci. Pozostaje to wyłączone, dopóki Fedi tego nie włączy, a przełączenie nie wymaga restartu.

Nie ma zmian w konfiguracji i nie musisz nic robić. Guardian aktualizuje swoją bazę danych przy pierwszym uruchomieniu, więc po tej aktualizacji nie może wrócić do wersji 0.1.22.

Commit obrazu: 3bf597d3f73122678d91b69c2c32da7dfa850084. Fedimint: 0.13.1-fedi3.2.`,
    fr_FR: `Les places de guardian gardent désormais leurs connexions avec les autres guardians d’une fédération pendant les brèves coupures du réseau. Les places utilisent Fedimint 0.13.1-fedi3.2, qui attend aussi longtemps que Fedimint 0.12 avant d’abandonner une connexion silencieuse avec un autre guardian ; un réseau lent ne coupe donc plus une place de l’un de ses pairs. Fedi peut aussi changer à distance les délais des autres connexions des places, et ce changement s’applique désormais sans redémarrer les places.

Le guardian accepte désormais les nouvelles places progressivement. En plus des places qu’il fait déjà tourner, il peut en vendre 3 de plus maintenant, puis 3 de plus chaque semaine, dans la limite de ce que permet votre machine. Les places que vous faites déjà tourner ne sont pas concernées. L’indication de capacité du tableau de bord montre combien de places sont débloquées jusqu’ici.

Si les données du guardian sont sur btrfs, comme sur tous les serveurs StartOS, ses places écrivent désormais environ deux fois moins sur le disque : à partir de cette mise à jour, les nouveaux fichiers de base de données des places n’utilisent plus la copie sur écriture de btrfs, ce qui ménage le disque. Les autres systèmes de fichiers ne sont pas concernés.

Un paiement Lightning qui s’est arrêté sans résultat lisible par le guardian s’affiche désormais comme « Needs attention » au lieu de rester en cours. Annuler un paiement en ecash actualise désormais son état, même si l’annulation échoue.

Le guardian peut aussi faire tourner toutes ses places dans un seul processus, qui utilise moins de mémoire. Cette option reste désactivée tant que Fedi ne l’active pas, et le changement ne nécessite aucun redémarrage.

Il n’y a aucun changement de configuration, et vous n’avez rien à faire. Le guardian met à jour sa base de données au premier démarrage ; après cette mise à jour, il ne peut donc plus revenir à 0.1.22.

Commit de l’image : 3bf597d3f73122678d91b69c2c32da7dfa850084. Fedimint : 0.13.1-fedi3.2.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
