---
key: interactive
order: 7
title: Interaktive Elemente
description: Aufklappbare Abschnitte, Dialoge und Popover in schlichtem HTML, dazu Ladezustände und reduzierte Bewegung.
---

HTML kann von sich aus Dinge öffnen und schließen. JPKCSS gestaltet diese Elemente und bringt kein eigenes Skript mit.

## Abschnitte zum Aufklappen

`<details>` verbirgt seinen Inhalt, bis ihn jemand öffnet. Immer sichtbar ist nur die Zeile im `<summary>`. Mit `open` ist der Abschnitt von Anfang an offen.

{% example "interactive-details" %}

## Immer nur einer offen

Gib mehreren `<details>` denselben `name`. Öffnet jemand eines davon, schließen sich die anderen.

{% example "interactive-exclusive" %}

Das funktioniert ab Chrome und Edge 120, Firefox 130 und Safari 17.2. Ältere Browser ignorieren den Namen, dort öffnet sich jeder Abschnitt für sich.

## Dialog

Ein modaler Dialog sperrt den Rest der Seite, bis er geschlossen wird. Nimm ihn für Fragen, die zuerst eine Antwort brauchen. Der Button öffnet ihn ohne Skript: `command` sagt, was passieren soll, `commandfor` nennt den Dialog.

{% example "interactive-dialog" %}

- `aria-labelledby` gibt dem Dialog seinen Namen.
- <kbd>Esc</kbd> schließt ihn ebenfalls, und der Fokus kehrt zu dem Button zurück, der ihn geöffnet hat.
- Ein Formular mit `method="dialog"` schließt den Dialog und sendet nichts. Dein Skript kann die Antwort aus `returnValue` lesen.
- `autofocus` setzt den Fokus auf die harmlose Antwort.

### Browser ohne command

`command` und `commandfor` funktionieren ab Chrome und Edge 135, Firefox 144 und Safari 26.2. In älteren Browsern tut der Button nichts. Willst du sie unterstützen, füge am Ende der Seite diese Zeilen ein:

```js
if (!("commandForElement" in HTMLButtonElement.prototype)) {
	for (const button of document.querySelectorAll("button[commandfor]")) {
		button.addEventListener("click", () => {
			const dialog = document.getElementById(button.getAttribute("commandfor"));
			if (button.getAttribute("command") === "show-modal") dialog.showModal();
			else dialog.close();
		});
	}
}
```

## Popover

Ein Popover ist für Zusatzinformationen da. Die Seite dahinter bleibt bedienbar, und ein Klick daneben oder <kbd>Esc</kbd> schließt es. `popovertarget` am Button nennt das Element mit dem Attribut `popover`.

{% example "interactive-popover" %}

Es öffnet sich in der Mitte des Fensters. Soll es woanders stehen, positioniere es mit eigenem CSS. Popover funktionieren ab Chrome und Edge 114, Firefox 125 und Safari 17. Ältere Browser zeigen den Inhalt ständig, als Kasten innerhalb der Seite.

## Laden

`aria-busy="true"` sagt Hilfstechnologien, dass sich ein Bereich noch ändert. JPKCSS ändert dort nur den Mauszeiger und zeichnet kein Ladesymbol. Schreib deshalb dazu, was gerade passiert.

{% example "interactive-busy" %}

Entferne das Attribut, sobald der Inhalt da ist.

## Reduzierte Bewegung

JPKCSS bewegt nur wenig: Der Grund von Buttons, Aufklappzeilen und Navigationslinks blendet in 0,15 Sekunden über, und Sprünge innerhalb der Seite scrollen weich. Beides passiert nur, wenn im System keine reduzierte Bewegung eingestellt ist. Halte es bei deinen eigenen Effekten genauso:

```css
@media (prefers-reduced-motion: no-preference) {
	.photo {
		transition: scale .3s;
	}
}
```
