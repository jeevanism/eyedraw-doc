# Integration

## Entry Point

The widget entry point is `ED.init(properties, done)` in `src/eyedraw/src/OEEyeDraw.js`.

That call creates an `ED.Controller`, which then creates the drawing instance and associated UI objects.

## Minimum Integration Concepts

A host integration usually needs:

- a canvas element
- an input field or other persistence target for serialized drawing data
- widget markup for toolbars or popup controls if editable mode is enabled
- the EyeDraw scripts and stylesheets loaded before initialization completes

## Controller Responsibilities

The controller handles:

- locating the canvas and related DOM nodes
- creating `ED.Drawing`
- registering for drawing notifications
- syncing drawing state back into form inputs
- creating optional views only when the widget is editable

## Drawing Notifications

The drawing engine exposes an internal notification system used by controller and view code. Events such as these are central to integration behavior:

- `ready`
- `doodlesLoaded`
- `parameterChanged`
- `doodleAdded`
- `doodleDeleted`
- `mouseup`
- `mouseout`
- `drawingZoom`

## Documentation Direction

This site documents the integration model in prose first, then links to the generated method-level reference for the detailed API surface.
