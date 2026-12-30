---
key: forms
order: 5
title: Forms
description: Labels, fields, choices, buttons, search forms, errors and locked fields, all with plain HTML.
---

Fields, choices and buttons need nothing but their HTML. Text fields and buttons are at least 2.75rem high, which is 44 pixels at the default font size, and no field gets wider than its container.

## Labels and fields

Put the label around the field, or right before it with `for` and `id`. In both cases it stands above the field.

{% example "forms-labels" %}

A placeholder disappears as soon as somebody types, so it does not replace a label. A `<textarea>` can be made taller by hand, but not wider.

## Checkboxes and radio buttons

Here the label goes around the box and the text. A `<fieldset>` holds the choices that belong together, and its `<legend>` names the group.

{% example "forms-choices" %}

Both stay the native controls of the browser, 1.5rem in size and tinted with `accent-color`. That way they also keep their shape and their states when somebody uses forced colours, for example a contrast theme in Windows.

## Range, colour, date and file

{% example "forms-pickers" %}

The browser draws the slider and the pickers, so they look a little different in each one. The button of the file field matches the other buttons.

## Progress and meter

Use `<progress>` for a task that is under way and `<meter>` for a value within a known range.

{% example "forms-progress" %}

The progress bar takes on the accent colour. The meter keeps the colours of the browser, which depend on `low`, `high` and `optimum`. Write the value next to it if it matters.

## Buttons

The `type` decides how a button looks. `submit` is filled, `button` and `reset` are outlined.

{% example "forms-buttons" %}

Give every button a `type`. Without one it still submits its form, but it is not filled and looks like a secondary button. For links that look like buttons and for other colours there are [optional classes]({{ "/classes/" | url }}).

### Buttons that stay pressed

A button that switches something on and off carries `aria-pressed`. It is filled as long as the value is `true`.

{% example "forms-pressed" %}

Changing the value takes a short script:

```js
button.addEventListener("click", () => {
	button.setAttribute("aria-pressed", String(button.getAttribute("aria-pressed") !== "true"));
});
```

## Search

In a form directly inside `<search>`, or with `role="search"`, field and button stand in one row and wrap when there is no room.

{% example "forms-search" %}

## Errors

Mark a wrong field with `aria-invalid="true"` and connect it to its message with `aria-describedby`. The field gets a thicker red edge. The message says what to do.

{% example "forms-errors" %}

Fields that the browser checks itself, through `required`, `type` or `pattern`, get the same edge from `:user-invalid`. That happens after somebody has changed the field or tried to submit the form, not when the page loads.

{% example "forms-required" %}

That edge is only a visual sign. If you write your own message, set `aria-invalid` as well. Checkboxes and radio buttons get a red outline in both cases.

## Read-only and disabled

{% example "forms-states" %}

A `readonly` field has a tinted ground and a dotted edge. It can still be focused and copied, and it is sent with the form. A `disabled` one has a dashed edge and muted text, cannot be focused and is not sent. A button with `aria-disabled="true"` looks disabled too, but it can be focused, and your script has to stop the click.

## Tokens for forms

These [tokens]({{ "/theming/" | url }}) matter most here:

| Token | Used for |
|---|---|
| `--jpk-surface` | ground of fields and outlined buttons |
| `--jpk-line-strong` | edges of fields and outlined buttons |
| `--jpk-radius-l` | corners of fields, buttons and fieldsets |
| `--jpk-value` | submit buttons, focus ring |
| `--jpk-accent` | checkboxes, radio buttons, range, progress, pressed buttons |
| `--jpk-ink` | text on filled buttons |
| `--jpk-danger` | edges of wrong fields |
| `--jpk-muted` | placeholders, text of disabled controls |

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
