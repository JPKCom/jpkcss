---
key: forms
order: 5
title: Formulare
description: Beschriftungen, Felder, Auswahl, Buttons, Suchformulare, Fehler und gesperrte Felder, alles mit schlichtem HTML.
---

Felder, Auswahl und Buttons brauchen nur ihr HTML. Textfelder und Buttons sind mindestens 2.75rem hoch, das sind bei normaler Schriftgröße 44 Pixel, und kein Feld wird breiter als seine Umgebung.

## Beschriftungen und Felder

Setze das Label um das Feld herum oder mit `for` und `id` direkt davor. In beiden Fällen steht es über dem Feld.

{% example "forms-labels" %}

Ein Platzhalter verschwindet, sobald jemand tippt, und ersetzt deshalb kein Label. Ein `<textarea>` lässt sich von Hand höher ziehen, aber nicht breiter.

## Kontrollkästchen und Optionsfelder

Hier umschließt das Label das Kästchen und den Text. Ein `<fieldset>` fasst zusammen, was zusammengehört, und sein `<legend>` benennt die Gruppe.

{% example "forms-choices" %}

Beide bleiben die nativen Bedienelemente des Browsers, 1.5rem groß und mit `accent-color` eingefärbt. So behalten sie Form und Zustand auch dann, wenn jemand erzwungene Farben nutzt, zum Beispiel ein Kontrastdesign in Windows.

## Regler, Farbe, Datum und Datei

{% example "forms-pickers" %}

Regler und Auswahlfenster zeichnet der Browser, sie sehen deshalb überall etwas anders aus. Der Button des Dateifelds passt zu den übrigen Buttons.

## Fortschritt und Messwert

Nimm `<progress>` für eine laufende Aufgabe und `<meter>` für einen Wert in einem bekannten Bereich.

{% example "forms-progress" %}

Der Fortschrittsbalken übernimmt die Akzentfarbe. Der Messwert behält die Farben des Browsers, die von `low`, `high` und `optimum` abhängen. Kommt es auf den Wert an, schreib ihn daneben.

## Buttons

Der `type` bestimmt, wie ein Button aussieht. `submit` ist gefüllt, `button` und `reset` haben nur einen Rahmen.

{% example "forms-buttons" %}

Gib jedem Button einen `type`. Ohne ihn sendet er das Formular zwar auch ab, ist aber nicht gefüllt und sieht wie ein Nebenbutton aus. Für Links, die wie Buttons aussehen, und für andere Farben gibt es [optionale Klassen]({{ "/de/classes/" | url }}).

### Buttons, die gedrückt bleiben

Ein Button, der etwas ein- und ausschaltet, trägt `aria-pressed`. Er ist gefüllt, solange der Wert `true` ist.

{% example "forms-pressed" %}

Den Wert ändert ein kurzes Skript:

```js
button.addEventListener("click", () => {
	button.setAttribute("aria-pressed", String(button.getAttribute("aria-pressed") !== "true"));
});
```

## Suche

In einem Formular direkt in `<search>` oder mit `role="search"` stehen Feld und Button in einer Zeile und brechen um, wenn der Platz fehlt.

{% example "forms-search" %}

## Fehler

Kennzeichne ein falsch ausgefülltes Feld mit `aria-invalid="true"` und verbinde es über `aria-describedby` mit seiner Meldung. Das Feld bekommt einen dickeren roten Rahmen. Die Meldung sagt, was zu tun ist.

{% example "forms-errors" %}

Felder, die der Browser selbst prüft, also mit `required`, `type` oder `pattern`, bekommen denselben Rahmen über `:user-invalid`. Das passiert erst, wenn jemand das Feld geändert hat oder das Formular absenden wollte, nicht schon beim Laden der Seite.

{% example "forms-required" %}

Dieser Rahmen ist nur ein sichtbares Zeichen. Schreibst du eine eigene Meldung, setze zusätzlich `aria-invalid`. Kontrollkästchen und Optionsfelder bekommen in beiden Fällen eine rote Umrandung.

## Schreibgeschützt und deaktiviert

{% example "forms-states" %}

Ein Feld mit `readonly` hat einen getönten Grund und einen gepunkteten Rahmen. Man kann es noch fokussieren und kopieren, und es wird mit dem Formular gesendet. Ein Feld mit `disabled` hat einen gestrichelten Rahmen und gedämpften Text, lässt sich nicht fokussieren und wird nicht gesendet. Ein Button mit `aria-disabled="true"` sieht ebenfalls deaktiviert aus, bleibt aber fokussierbar, und dein Skript muss den Klick abfangen.

## Tokens für Formulare

Diese [Tokens]({{ "/de/theming/" | url }}) sind hier am wichtigsten:

| Token | Wofür |
|---|---|
| `--jpk-surface` | Grund von Feldern und umrandeten Buttons |
| `--jpk-line-strong` | Rahmen von Feldern und umrandeten Buttons |
| `--jpk-radius-l` | Ecken von Feldern, Buttons und Feldgruppen |
| `--jpk-value` | Absende-Buttons, Fokusring |
| `--jpk-accent` | Kontrollkästchen, Optionsfelder, Regler, Fortschritt, gedrückte Buttons |
| `--jpk-ink` | Text auf gefüllten Buttons |
| `--jpk-danger` | Rahmen fehlerhafter Felder |
| `--jpk-muted` | Platzhalter, Text deaktivierter Elemente |

```css
@supports (color: light-dark(red, red)) {
	:root {
		--jpk-value: light-dark(#075866, #8be9fd);
	}
}

:root {
	--jpk-radius-l: 2px;
}
```
