---
layout: home

hero:
  name: EyeDraw
  text: Interactive medical drawing engine for structured clinical diagrams
  tagline: Canvas-based drawing, domain-specific doodles, serialization, and UI integration for OpenEyes-style medical workflows.
  actions:
    - theme: brand
      text: Read the Guide
      link: /guide/introduction
    - theme: alt
      text: Browse API
      link: /api/

features:
  - title: Drawing Engine
    details: ED.Drawing manages the canvas, coordinate transforms, event handling, zooming, selection, save and load flow.
  - title: Doodle Model
    details: ED.Doodle is the base abstraction for reusable medical shapes with parameters, validation, handles, and reporting behavior.
  - title: Domain Catalogs
    details: Ophthalmology, strabismus, cardiology, ENT, and anaesthesia doodles are documented as grouped domain references.
---

## What This Site Covers

This site reorganizes the existing EyeDraw documentation into a navigable VitePress site.

It combines:

- narrative pages that explain the architecture and integration model
- generated API reference pages already present in this repository
- domain catalogs listing the available doodle classes

## Start Here

- [Introduction](/guide/introduction)
- [Architecture](/guide/architecture)
- [Integration](/guide/integration)
- [API Overview](/api/)
- [Domain Overview](/domains/)
