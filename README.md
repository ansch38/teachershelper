# Lehrerhelfer

[Web-App öffnen](https://ansch38.github.io/teachershelper/)

Zum lokalen Starten die Datei `index.html` im Browser öffnen. Die Anwendung benötigt keinen Build-Schritt.

## Versionierung

Der erste Eintrag in `projectHistory` in `pages/about.js` bestimmt die angezeigte Version.
Die Nummer besteht aus drei Teilen. Bei mehreren Änderungen zählt die größte Änderung.

- **Hauptversion** erhöhen, wenn eine Änderung mit bestehenden Daten oder Schnittstellen nicht kompatibel ist.
- **Nebenversion** für neue, kompatible Funktionen erhöhen.
- **Korrekturversion** für kompatible Fehlerkorrekturen erhöhen.

Beim Erhöhen einer Stelle alle rechts davon stehenden Stellen auf null setzen.
Während der Entwicklung trägt die nächste Version den Zusatz `-dev`.

## Veröffentlichung

1. Im obersten Eintrag den Zusatz `-dev` entfernen, das Veröffentlichungsdatum als `JJJJ-MM-TT` setzen und die Änderungen zusammenfassen. Frühere Veröffentlichungen darunter erhalten.
2. Die Infoseite prüfen. Mit Node.js lässt sich der geplante Tag vorab testen, zum Beispiel für Version 0.2.0 mit `export RELEASE_TAG=v0.2.0` und anschließend `cat pages/about.js scripts/check-release.js | node`.
3. Änderungen und Backlog gemeinsam committen. Den Tag im Format `vX.Y.Z` für genau diesen Commit auf GitHub bereitstellen. Vor dem Erstellen des Releases die erfolgreiche Versionsprüfung abwarten.
4. Beim Veröffentlichen des GitHub-Releases läuft die Prüfung erneut. Sie meldet Abweichungen zwischen Tag, sichtbarer Version und neuestem Releaseeintrag. Sie macht eine Veröffentlichung nicht automatisch rückgängig.
5. Für die nächste Entwicklung einen neuen Eintrag mit dem Zusatz `-dev` voranstellen.

## Web-App lokal testen

Im Projektordner mit Python 3 den lokalen Server starten.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Auf demselben Rechner `http://127.0.0.1:8080/` aufrufen. Unter **Einstellungen → Web-App und Offlinebetrieb** auf „Offline bereit“ warten. Den Server stoppen und dieselbe Adresse im selben Browserprofil erneut öffnen. Der Testserver ist nur auf diesem Rechner erreichbar. Beim direkten Öffnen von `index.html` über `file:` ist der Service Worker deaktiviert.

## Auf dem iPad installieren und aktualisieren

1. Auf dem iPad [Lehrerhelfer in Safari öffnen](https://ansch38.github.io/teachershelper/). Die Loopback-Adresse des Mac funktioniert auf dem iPad nicht.
2. In Safari über **Teilen → Zum Home-Bildschirm** die Option „Als Web-App öffnen“ aktivieren, falls angeboten, und „Hinzufügen“ wählen.
3. Die App vom Home-Bildschirm aus mit Internet starten. In den Einstellungen „Offline bereit“ abwarten. Erst mit einer fiktiven Klasse und einem Testtermin prüfen, ob beide nach einem Offline-Neustart erhalten bleiben.
4. Bei bestehender Verbindung kann die App neue Versionen erkennen. Unter Einstellungen lässt sich die Suche auch manuell starten. Vor dem Neuladen Eingaben sichern und Timer beenden. „Später“ lässt die aktuelle Sitzung weiterlaufen. Nach dem Schließen aller App-Fenster kann ein bereitstehendes Update beim nächsten Start aktiv sein.

Die Web-App verwendet weiter den lokalen Webspeicher. Eine andere Adresse, ein anderes Browserprofil und die Home-Bildschirm-App können getrennte Datenbestände haben. Das Löschen von Websitedaten oder Speicherbereinigung kann Einträge entfernen. Unter **Einstellungen → Sicherung erstellen** eine JSON-Datei geschützt ablegen. Sie enthält unverschlüsselte Klassenlisten, Kalender und Stundenpläne einschließlich Pausen und Ausnahmen. Zum Übertragen auf dem Zielgerät unter **Einstellungen → Sicherung laden** die Datei wählen und das Ersetzen bestätigen. Vorher den bisherigen Stand sichern. Anwesenheiten und persönliche Einstellungen bleiben im jeweiligen Browser. Nach dem Wechsel der Klassenlisten sind frühere Anwesenheiten unter Umständen nicht mehr zugänglich. Der Ferienabruf und externe Links benötigen eine Verbindung.

GitHub Pages kann die statischen Programmdateien über HTTPS anbieten. Diese Dateien können auch bei einem privaten Repository öffentlich erreichbar sein. Eine signierte iPad-App mit eigener Datenablage erfordert einen getrennten Build und eine eigene Verteilung. Diese Web-App ist kein signiertes iPad-Paket.

## Offline-Dateien pflegen

Bei Änderungen an Programmdateien die Cache-Version in `service-worker.js` erhöhen und neue lokale Abhängigkeiten in `files` aufnehmen. Nur Programmdateien werden vorab geladen. Alle URLs sind relativ zum Installationsverzeichnis. Bei einer fehlgeschlagenen Installation bleibt die bisherige Version aktiv.
