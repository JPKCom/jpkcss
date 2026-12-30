---
key: accessibility
order: 11
title: Barrierefreiheit
description: Was JPKCSS für eine barrierefreie Seite tut, was deine Aufgabe bleibt und was bisher auf welche Weise getestet ist.
---

Ein Stylesheet kann eine Seite nicht barrierefrei machen. Es kann Barrieren vermeiden und die Einstellungen deiner Besucher achten. Hier steht, was JPKCSS tut, was deine Aufgabe bleibt und was bisher getestet ist.

## Was JPKCSS tut

- **Kontrast.** Text hat auf jedem Grund der eingebauten Palette mindestens 4,5:1, die Kanten von Feldern und Buttons haben mindestens 3:1, hell wie dunkel. Reine Zierlinien sind schwächer.
- **Fokus.** Was die Tastatur erreicht, bekommt einen 2 Pixel breiten Ring. Nur `<main>` kommt ohne aus, weil es bloß das Ziel des Sprunglinks ist.
- **Zielgröße.** Buttons, Textfelder und `<summary>` sind bei üblicher Schriftgröße mindestens 44 Pixel hoch. Kontrollkästchen, Optionsfelder und Links in einem `<nav>` sind mindestens 24 Pixel hoch.
- **Schmale Bildschirme.** Die Seite scrollt bei 320 Pixeln nicht seitlich, auch nicht mit den größeren Textabständen aus WCAG 1.4.12. Breite Tabellen und langer Code scrollen in ihrem eigenen Kasten.
- **Erzwungene Farben.** Buttons, Felder und Kästen haben echte Rahmen. Sie bleiben, wenn das System Hintergründe entfernt. Die aktuelle Seite in der Navigation bekommt eine Umrandung.
- **Mehr Kontrast.** Mit `prefers-contrast: more` erreicht Text mindestens 7:1 auf der Seite und auf abgesetzten Flächen, auf farbigen Hinweisboxen etwas weniger, und Linien werden kräftiger.
- **Weniger Bewegung.** Weiches Scrollen und Übergänge gibt es nur, wenn niemand um weniger Bewegung gebeten hat.
- **Bedeutung.** Listen bleiben für Hilfsmittel Listen und Tabellen bleiben Tabellen. Das Listenzeichen `❯` hat einen leeren Alternativtext, damit Screenreader es in [Browsern, die das unterstützen]({{ "/de/browsers/" | url }}), übergehen können.

## Was deine Aufgabe bleibt

- **Sprache und Titel.** Setze `lang` an `<html>` und gib jeder Seite einen eigenen `<title>`.
- **Aufbau.** Verwende ein `<main>` und überspringe keine Überschriftenebene. Landmarken und Sprunglink zeigt der [Seitenaufbau]({{ "/de/layout/" | url }}).
- **Bilder.** Schreibe einen `alt`-Text, oder `alt=""`, wenn das Bild nur schmückt. Siehe [Medien]({{ "/de/media/" | url }}).
- **Formulare.** Gib jedem Feld ein `<label>` und verbinde Fehlermeldungen mit ihrem Feld. Siehe [Formulare]({{ "/de/forms/" | url }}).
- **Tabellen.** Zeichne Kopfzellen mit `<th>` und `scope` aus und ergänze eine `<caption>`, wo ein Titel hilft. Siehe [Listen und Tabellen]({{ "/de/lists-tables/" | url }}).
- **Scrollende Bereiche.** Setze breite Tabellen in ein Element mit `role="region"`, `tabindex="0"` und einem Namen in `aria-label`. Gib langen Codeblöcken `tabindex="0"`. Safari lässt die Tastatur sonst nicht in einen scrollenden Bereich.
- **Links und Buttons.** Ihr Text sagt, was passiert. Ein Symbol allein braucht einen Namen.
- **Eigene Farben.** [Prüfe ihren Kontrast]({{ "/de/theming/" | url }}).

### Worte neben Farben

Eine Farbe allein reicht nie, um etwas mitzuteilen. Sag es auch mit Worten:

{% example "accessibility-words" %}

## Was getestet ist

Die Tests gehören zum Projekt und laufen automatisch. Alles, was einen Browser braucht, läuft in Chromium ohne Fenster.

| Was | Wie |
|---|---|
| Kontrast der eingebauten Farben | berechnet für Text, Kanten, gefüllte Buttons, farbige Hinweisboxen und Syntaxfarben |
| Jede Seite dieser Doku, hell und dunkel | axe-core findet keine Verstöße |
| Eine Testseite mit allen Elementen | axe-core, ohne die Landmarken-Regeln, die ihre verschachtelten Layouts absichtlich verletzen, und mit `tabindex="0"` an den breiten Tabellen ohne Bereich, die axe-core sonst meldet |
| Fokus, Größen, Kanten und Zustände | berechnete Stile auf der Testseite, der Ring an jedem Tab-Stopp auf 3:1 geprüft |
| Erzwungene Farben, mehr Kontrast, weniger Bewegung | von Chromium nachgestellt, geprüft über berechnete Stile und Screenshots von Kontrollkästchen und Optionsfeldern |
| Seitliches Scrollen bei 320 Pixeln | gemessen auf jeder Seite dieser Doku, mit größeren Textabständen auf den Testseiten |
| Rollen von Listen und Tabellen | aus dem Accessibility-Baum von Chromium gelesen |

Automatische Tests finden nur einen Teil der Probleme, die eine Seite haben kann. Sie ersetzen keinen Test durch Menschen.

### Noch nicht getestet

- Firefox und Safari
- Screenreader
- echte Windows-Kontrastdesigns

Wenn dort oder anderswo etwas nicht funktioniert, [melde es bitte](https://github.com/JPKCom/jpkcss/issues).
