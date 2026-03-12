# Introduction

EyeDraw is a browser-based medical drawing library originally built for OpenEyes. It is not a generic paint tool. Its central abstraction is the **doodle**: a reusable, semantically meaningful graphical object such as a retinal tear, a stent, or an ear drum perforation.

## Core Model

The runtime is organized around a few core pieces:

- `ED` is the global namespace for constants, enums, helpers, and classes.
- `ED.Drawing` owns a canvas and manages the full drawing session.
- `ED.Doodle` is the base class for all drawable clinical objects.
- `ED.Controller` wires the drawing engine to the widget UI.
- `ED.View` underpins toolbars, popups, and related interface components.

## Why It Matters

EyeDraw combines two things that are usually separate:

- vector drawing and direct manipulation on canvas
- structured clinical data that can be serialized and restored

That means a clinician is not just sketching. They are placing domain-specific objects with known parameters and behavior.

## Source Anchors

The most important implementation files are:

- `src/eyedraw/src/ED.js`
- `src/eyedraw/src/ED/Drawing.js`
- `src/eyedraw/src/ED/Doodle.js`
- `src/eyedraw/src/ED/Controller.js`
- `src/eyedraw/src/ED/View.js`
- `src/eyedraw/src/OEEyeDraw.js`
