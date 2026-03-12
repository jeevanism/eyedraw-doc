# EyeDraw: A Comprehensive Overview

## What is EyeDraw?

**EyeDraw** is a specialized, open-source JavaScript library designed specifically for creating, editing, and managing interactive medical drawings within clinical web applications. Originally developed for the OpenEyes electronic medical record (EMR) system, EyeDraw provides a robust engine for clinicians to visually document anatomical findings, surgical procedures, and pathologies directly in the browser.

Unlike generic drawing tools (like MS Paint or basic canvas apps), EyeDraw is highly structured and domain-specific. It operates on the concept of **"Doodles"**—pre-defined, medically accurate vector graphical objects representing specific anatomical structures or clinical observations (e.g., a cataract, a retinal tear, a cardiac stent). 

## Core Functionalities

EyeDraw bridges the gap between structured clinical data and freehand medical illustration. Its core functionalities include:

1. **Structured Medical Illustration:** Clinicians don't just draw lines; they place semantic "Doodle" objects onto a canvas. Each Doodle knows how to render itself and what clinical parameters it represents.
2. **Data Serialization & Deserialization:** The entire drawing, including the position, size, rotation, and specific properties of every placed Doodle, can be serialized into a structured JSON format (`drawing.json()`). This allows the drawing to be easily saved to a database and perfectly reconstituted later (`drawing.loadDoodles()`).
3. **Interactive Canvas Engine:** EyeDraw handles complex canvas operations such as zooming, panning, layer management (bringing Doodles to the front or back), and bounding-box hit detection for selecting and moving objects.
4. **Event & Notification System:** The library includes a built-in notification system (`registerForNotifications`, `notify`) that allows the drawing canvas to communicate with the host application (e.g., updating a web form when a specific clinical Doodle is added to the drawing).

## Key Features

*   **Modular "Doodle" Architecture:** The library is highly extensible. New medical concepts can be added by creating new Doodle classes without modifying the core engine.
*   **Vector-Based Rendering:** Drawings are rendered dynamically using HTML5 Canvas primitives (lines, arcs, bezier curves), ensuring they scale cleanly without pixelation across different screen sizes.
*   **Parametric Objects:** Doodles are not static images. They are parametric. For example, a "Corneal Graft" Doodle can have its radius or number of sutures adjusted programmatically or via user interaction.
*   **Built-in Toolbars and UI:** EyeDraw includes optional, integrated UI components like Toolbars (`Toolbar.js`) and Popup dialogs (`DoodlePopup.js`) to facilitate user interaction, allowing users to select tools, change colors, and adjust doodle properties.
*   **Freehand Support:** While focused on structured Doodles, EyeDraw also supports basic freehand drawing (`Squiggle.js`) for annotations that don't fit a predefined template.
*   **Image Overlays:** The engine can load background images (e.g., a fundus photograph or an anatomical template) over which Doodles can be placed.

## Supported Clinical Domains

Based on the library's extensive catalog of nearly 300 unique Doodle modules, EyeDraw is equipped to handle a wide variety of medical specialties. The primary domains include:

*   **Ophthalmology (`Oph`):** The most extensive module, covering everything from Anterior Segment (Cornea, Lens, IOLs, Glaucoma findings) to Posterior Segment (Retina, Macula, Optic Disc, Vascular occlusions).
*   **Strabismus:** Specialized tools for documenting eye muscle conditions and surgical plans (e.g., V-Pattern, Orthoptic Eye).
*   **Cardiology (`Cd`):** Tools for documenting cardiovascular findings such as Aorta anomalies, Bruits, Stents, Bypasses, and Heart anatomy.
*   **Ear, Nose, and Throat (`Ent`):** Modules for illustrating structures like the Ear Drum, Perforations, and Grommets.
*   **Anaesthesia (`An`):** Tools for recording anesthetic grids, agent durations, and doses.

## Primary Use Cases

1. **Electronic Medical Records (EMRs):** The primary use case is embedding EyeDraw into EMRs to allow doctors to visually document patient encounters. For example, an ophthalmologist can quickly sketch the location of a retinal detachment, which is then saved as structured data alongside the clinical text.
2. **Surgical Planning:** Surgeons can use the tool to visually plan procedures, placing incisions, sutures, or implants (like an IOL or a cardiac stent) on an anatomical template before the operation.
3. **Medical Reporting:** Generated drawings can be exported as static images (`replaceWithImage()`) to be included in printed or PDF medical reports and referral letters.
4. **Clinical Research & Education:** Because the drawings are stored as structured JSON rather than flat image files, researchers can potentially query the database for specific graphical findings (e.g., "Find all patients with a Doodle representing 'Cystoid Macular Oedema' in the left eye").

## High-Level Architecture

*   **`ED.Drawing`:** The central controller and canvas manager. It handles the HTML5 canvas context, manages the list of active Doodles, handles mouse/touch events, and coordinates saving/loading.
*   **`ED.Doodle`:** The abstract base class for all graphical objects. It defines standard methods for geometry, rendering, interaction, and serialization.
*   **`ED.Doodles.*`:** The concrete implementations of specific medical concepts (e.g., `ED.Doodles.Oph.MacularHole`).
*   **Geometry Primitives:** Helper classes like `ED.Point`, `ED.Vector2D`, and `ED.Drawing.Squiggle` handle the underlying math for complex shape generation and hit detection.