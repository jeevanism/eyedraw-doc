# Tools_js Documentation

## File: `src/eyedraw/tools/js/CommandGenerator.js`

### Developer Comment
```text
The CommandGenerator class is used to generate canvas commands from a given SVG object.
It uses values to translate and scale the output - these are altered by using the input fields in the UI.
Two sets of commands are generated - one for use in a doodle class, the second set for use in previewing the
generated shape.

Standard use:

var CG = new app.CommandGenerator('canvasView', 'commandView', 'xOffset', 'yOffset', 'scale');
// oDom must be a traversable SVG object containing paths
CG.setSvg(oDOM);
// Generate text version of commands and preview canvas
CG.generateCanvasCommands();
```

### Developer Comment
```text
* @class CommandGenerator

* @property {Object} commandConstants string mappings for SVG commands to their canvas equivalent
* @property (Float) SCALE used to translate SVG coords
* @property (Float) X_OFFSET used to translate SVG coords
* @property (Float) Y_OFFSET used to translate SVG coords
* @property (Float) Y_OFFSET used to translate SVG coords
* @property (Float) PREVIEW_OFFSET used to translate SVG coords for use in the preview pane
* @property (String) pattern regex used to parse the paths from the SVG

* @param {String} canvasElement ID of dom element to be used as canvas
* @param {String} viewElement ID of dom element to be used for command output
* @param {String} xInput ID of dom element to be used as input for X_OFFSET
* @param {String} yInput ID of dom element to be used as input for Y_OFFSET
* @param {String} scaleInput ID of dom element to be used as input for SCALE
```

### Functions / Methods
- `CommandGenerator()`

## File: `src/eyedraw/tools/js/CommandGenerator2.js`

### Developer Comment
```text
The CommandGenerator class is used to generate canvas commands from a given SVG object.
It uses values to translate and scale the output - these are altered by using the input fields in the UI.
Two sets of commands are generated - one for use in a doodle class, the second set for use in previewing the
generated shape.

Standard use:

var CG = new app.CommandGenerator('canvasView', 'commandView', 'xOffset', 'yOffset', 'scale');
// oDom must be a traversable SVG object containing paths
CG.setSvg(oDOM);
// Generate text version of commands and preview canvas
CG.generateCanvasCommands();
```

### Developer Comment
```text
* @class CommandGenerator

* @property {Object} commandConstants string mappings for SVG commands to their canvas equivalent
* @property (Float) SCALE used to translate SVG coords
* @property (Float) X_OFFSET used to translate SVG coords
* @property (Float) Y_OFFSET used to translate SVG coords
* @property (Float) Y_OFFSET used to translate SVG coords
* @property (Float) PREVIEW_OFFSET used to translate SVG coords for use in the preview pane
* @property (String) pattern regex used to parse the paths from the SVG

* @param {String} canvasElement ID of dom element to be used as canvas
* @param {String} viewElement ID of dom element to be used for command output
* @param {String} xInput ID of dom element to be used as input for X_OFFSET
* @param {String} yInput ID of dom element to be used as input for Y_OFFSET
* @param {String} scaleInput ID of dom element to be used as input for SCALE
```

### Functions / Methods
- `CommandGenerator()`

## File: `src/eyedraw/tools/js/DoodleBuilder.js`

### Functions / Methods
- `DoodleBuilder.init()`
- `DoodleBuilder.setDefaultControlValues()`
- `DoodleBuilder.bindControls()`
- `DoodleBuilder.writeClassFromTemplate()`
- `DoodleBuilder.updateEyedraw()`
- `DoodleBuilder.initEyedraw()`
- `DoodleBuilder.setClassData()`

## File: `src/eyedraw/tools/js/FileWriter.js`

### Developer Comment
```text
The FileWriter class is used to download a generated Doodle class javascript file
```

### Developer Comment
```text
* @class FileWriter
```

### Functions / Methods
- `FileWriter()`
- `onInitFs()`
- `fileWriter.onwriteend()`
- `fileWriter.onerror()`
- `errorHandler()`
- `onUpdateFs()`
- `errorHandler()`
- `writeNew()`
- `onReplaceFs()`
- `errorHandler()`
- `updateAction()`
- `replaceAction()`

## File: `src/eyedraw/tools/js/uiInteraction.js`

*No standard JS functions or block comments found.*

## File: `src/eyedraw/tools/js/writeFile.js`

*No standard JS functions or block comments found.*

