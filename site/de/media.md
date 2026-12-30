---
key: media
order: 6
title: Medien
description: Bilder, Abbildungen mit Unterschrift, SVG im HTML, Video, Audio und eingebettete Seiten.
---

Bilder, Videos und eingebettete Seiten werden nie breiter als ihre Spalte. Kleine behalten ihre Größe.

## Bilder

{% code "media-image" %}

Schreibe immer diese drei Attribute:

- `width` und `height` sind die echte Größe der Datei in Pixeln. Damit hält der Browser den Platz frei, und der Text springt nicht, während das Bild lädt. Das Bild wird trotzdem im richtigen Verhältnis kleiner.
- `alt` sagt, was auf dem Bild zu sehen ist. Ist das Bild nur Schmuck, schreibe `alt=""`.

Bilder sehen im hellen und im dunklen Modus gleich aus, nichts wird abgedunkelt.

## Abbildungen

{% example "media-figure" %}

In einer `<figure>` kann auch ein Codeblock, eine Tabelle oder ein Zitat stehen. Die `<figcaption>` kann am Anfang oder am Ende stehen, die Abstände passen zu beidem.

Die Unterschrift ersetzt den `alt`-Text nicht. Sie ergänzt etwas für alle, der `alt`-Text steht für das Bild selbst.

## SVG

Nimm `currentColor` für Linien und Flächen, dann folgt die Zeichnung im hellen und im dunklen Modus der Textfarbe.

{% example "media-svg" %}

- **Größe:** Schreibe eine `viewBox` und lass `height` weg. Dann wächst und schrumpft die Zeichnung im richtigen Verhältnis. `width` legt fest, wie groß sie ist, wenn genug Platz da ist. Ohne `width` füllt sie die Spalte.
- **Name:** Eine Zeichnung mit Aussage bekommt `role="img"` und ein `aria-label`, wie in der Abbildung oben. Steht daneben ein Text, der dasselbe sagt, bekommt sie `aria-hidden="true"`.

## Video

Diese Website lädt keine Mediendateien, die folgenden Beispiele gibt es deshalb nur als Code.

{% code "media-video" %}

Wie bei Bildern halten `width` und `height` den Platz frei. Untertitel in einem `<track>` helfen allen, die den Ton nicht hören können oder ausgeschaltet haben.

## Audio

{% code "media-audio" %}

Der Player ist höchstens 24 rem breit. Biete den gesprochenen Text auch zum Lesen an, zum Beispiel als Link in der Unterschrift.

## Eingebettete Seiten

{% code "media-iframe" %}

Ein `<iframe>` bekommt einen dünnen Rahmen und runde Ecken. Der `title` sagt Screenreadern, was darin steckt.

Die Breite schrumpft mit der Spalte, die Höhe nicht. Für einen Videoplayer legst du das Seitenverhältnis in deinem eigenen CSS fest:

```css
iframe {
	inline-size: 100%;
	block-size: auto;
	aspect-ratio: 16 / 9;
}
```
