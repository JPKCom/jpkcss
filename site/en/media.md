---
key: media
order: 6
title: Media
description: Images, figures with captions, inline SVG, video, audio and embedded pages.
---

Images, videos and embedded pages never get wider than their column. Small ones keep their size.

## Images

{% code "media-image" %}

Always write these three attributes:

- `width` and `height` are the real size of the file in pixels. The browser uses them to keep the space free, so that the text does not jump while the image loads. The image still shrinks in proportion.
- `alt` says what the image shows. If the image is only decoration, write `alt=""`.

Images look the same in light and dark mode, nothing is dimmed.

## Figures

{% example "media-figure" %}

A `<figure>` can also hold a code block, a table or a quote. The `<figcaption>` can stand first or last, the spacing fits both.

The caption does not replace the `alt` text. The caption adds something for everybody, the `alt` text stands in for the image.

## SVG

Use `currentColor` for lines and fills, and the drawing follows the text colour in light and dark mode.

{% example "media-svg" %}

- **Size:** write a `viewBox` and leave out `height`. The drawing then scales in proportion. `width` sets the size it has when there is enough room, without it the drawing fills the column.
- **Name:** a drawing that says something gets `role="img"` and an `aria-label`, as in the figure above. A drawing next to a text that says the same gets `aria-hidden="true"`.

## Video

This site loads no media files, so the following examples are only shown as code.

{% code "media-video" %}

As with images, `width` and `height` keep the space free. Captions in a `<track>` help everybody who cannot hear the sound or has it switched off.

## Audio

{% code "media-audio" %}

The player is at most 24 rem wide. Offer the spoken text as well, for example as a link in the caption.

## Embedded pages

{% code "media-iframe" %}

An `<iframe>` gets a thin border and round corners. The `title` tells screen readers what is inside.

The width shrinks with the column, the height does not. For a video player, set the proportions in your own CSS:

```css
iframe {
	inline-size: 100%;
	block-size: auto;
	aspect-ratio: 16 / 9;
}
```
