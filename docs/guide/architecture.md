# Architecture

## Runtime Flow

A typical widget lifecycle is:

1. The host page calls `ED.init(properties)`.
2. `ED.init` constructs an `ED.Controller`.
3. The controller creates an `ED.Drawing` for the canvas.
4. The controller optionally creates toolbars, popup views, selected doodle UI, and tag cloud support.
5. `ED.Drawing` initializes the canvas, preloads assets, registers event listeners, and manages doodles.
6. Individual doodle classes extend `ED.Doodle` and implement their own geometry, drawing, and parameter logic.

## Namespace Layer

`ED.js` defines the shared namespace and cross-cutting constants such as:

- eye side values
- interaction modes
- handle ring values
- geometry helpers like `ED.Mod()` and `ED.positiveAngle()`

## Drawing Layer

`ED.Drawing` is the central engine. It is responsible for:

- canvas ownership and context setup
- doodle collection management
- coordinate transforms between canvas space and doodle space
- mouse interaction and selection
- save and load operations
- notifications to interested UI components

## Doodle Layer

`ED.Doodle` provides the reusable base behavior for all concrete doodles. Each subclass inherits:

- common transform state such as origin, scale, arc, and rotation
- validation rules for editable parameters
- selection and hit testing behavior
- handle management
- optional reporting, snapping, and synchronization features

## UI Layer

`ED.Controller` and the `ED.View` hierarchy connect the engine to DOM-based controls such as:

- toolbars
- doodle popups
- selected doodle controls
- search and tag cloud components

This separation is useful for the docs site because it gives a natural information architecture: guide pages for concepts, API pages for low-level details, and domain pages for doodle catalogs.
