# ED Documentation

## Classes

<dl>
<dt><a href="#Handle">Handle</a></dt>
<dd></dd>
</dl>

## Members

<dl>
<dt><a href="#registerForReady">registerForReady</a></dt>
<dd><p>BACKWARDS COMPATABILITY</p>
</dd>
</dl>

## Objects

<dl>
<dt><a href="#ED">ED</a> : <code>object</code></dt>
<dd><p>Namespace for all EyeDraw classes</p>
</dd>
<dt><a href="#ED">ED</a> : <code>object</code></dt>
<dd><p>Namespace for all EyeDraw classes</p>
</dd>
<dt><a href="#ED">ED</a> : <code>object</code></dt>
<dd><p>Namespace for all EyeDraw classes</p>
</dd>
<dt><a href="#ED">ED</a> : <code>object</code></dt>
<dd><p>Namespace for all EyeDraw classes</p>
</dd>
</dl>

<a name="Handle"></a>

## Handle
**Kind**: global class  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| location | <code>Point</code> | Location in doodle plane |
| isVisible | <code>Bool</code> | Flag indicating whether handle should be shown |
| mode | <code>Enum</code> | The drawing mode that selection of the handle triggers |
| isRotatable | <code>Bool</code> | Flag indicating whether the handle shows an outer ring used for rotation |

<a name="new_Handle_new"></a>

### new Handle(_location, _isVisible, _mode, _isRotatable)
Represents a control handle on the doodle


| Param | Type |
| --- | --- |
| _location | <code>Point</code> | 
| _isVisible | <code>Bool</code> | 
| _mode | <code>Enum</code> | 
| _isRotatable | <code>Bool</code> | 

<a name="registerForReady"></a>

## registerForReady
BACKWARDS COMPATABILITY

**Kind**: global variable  
<a name="ED"></a>

## ED : <code>object</code>
Namespace for all EyeDraw classes

**Kind**: global namespace  

* [ED](#ED) : <code>object</code>
    * [.getInstance](#ED.getInstance)
    * [.TagCloud](#ED.TagCloud)
    * [.Checker](#ED.Checker) : <code>object</code>
    * [.Controller](#ED.Controller) : <code>object</code>
    * [.Doodle](#ED.Doodle) : <code>object</code>
        * [.parseObjectString(_string, _type)](#ED.Doodle+parseObjectString)
        * [.setHandles()](#ED.Doodle+setHandles)
        * [.setPropertyDefaults()](#ED.Doodle+setPropertyDefaults)
        * [.setParameterDefaults()](#ED.Doodle+setParameterDefaults)
        * [.position()](#ED.Doodle+position)
        * [.willDelete()](#ED.Doodle+willDelete) ⇒ <code>Bool</code>
        * [.move(_x, _y)](#ED.Doodle+move)
        * [.orientation()](#ED.Doodle+orientation) ⇒ <code>Float</code>
        * [.draw(_point)](#ED.Doodle+draw)
        * [.drawHandles(_point)](#ED.Doodle+drawHandles)
        * [.drawBoundary(_point)](#ED.Doodle+drawBoundary)
        * [.drawHighlightExtras()](#ED.Doodle+drawHighlightExtras)
        * [.setDisplayOfParameterControls(_flag)](#ED.Doodle+setDisplayOfParameterControls)
        * [.groupDescription()](#ED.Doodle+groupDescription) ⇒ <code>String</code>
        * [.description()](#ED.Doodle+description) ⇒ <code>String</code>
        * [.groupDescriptionEnd()](#ED.Doodle+groupDescriptionEnd) ⇒ <code>String</code>
        * [.snomedCode()](#ED.Doodle+snomedCode) ⇒ <code>Int</code>
        * [.diagnosticHierarchy()](#ED.Doodle+diagnosticHierarchy) ⇒ <code>Int</code>
        * [.snomedCodes()](#ED.Doodle+snomedCodes) ⇒ <code>Array</code>
        * [.dependentParameterValues(_parameter)](#ED.Doodle+dependentParameterValues) ⇒ <code>Array</code>
        * [.updateDependentParameters(_parameter, _updateBindings)](#ED.Doodle+updateDependentParameters)
        * [.validateParameter(_parameter, _value, _trim)](#ED.Doodle+validateParameter) ⇒ <code>Array</code>
        * [.parameterControlElementId(_parameter)](#ED.Doodle+parameterControlElementId) ⇒ <code>String</code>
        * [.onSelection()](#ED.Doodle+onSelection)
        * [.onDeselection()](#ED.Doodle+onDeselection)
        * [.getControlElements()](#ED.Doodle+getControlElements) ⇒ <code>Array</code>
        * [.addControlBindings()](#ED.Doodle+addControlBindings)
        * [.showControlValidationMsg(_parameter, _valid)](#ED.Doodle+showControlValidationMsg)
        * [.showDoodleControls(controlDiv)](#ED.Doodle+showDoodleControls)
        * [.removeDoodleControls(controlDiv)](#ED.Doodle+removeDoodleControls)
        * [.parameterElement(_parameter)](#ED.Doodle+parameterElement) ⇒ <code>String</code>
        * [.setParameterWithAnimation(_parameter, _value, _updateBindings)](#ED.Doodle+setParameterWithAnimation)
        * [.setSimpleParameter(_parameter, _value)](#ED.Doodle+setSimpleParameter)
        * [.setParameterFromString(_parameter, _value, _updateBindings)](#ED.Doodle+setParameterFromString)
        * [.setOriginWithDisplacements(_first, _next)](#ED.Doodle+setOriginWithDisplacements)
        * [.setOriginWithRotations(_radius, _first, _next)](#ED.Doodle+setOriginWithRotations)
        * [.setRotationWithDisplacements(_first, _next)](#ED.Doodle+setRotationWithDisplacements)
        * [.deselect()](#ED.Doodle+deselect)
        * [.getParameter(_parameter)](#ED.Doodle+getParameter) ⇒ <code>String</code>
        * [.increment(_parameter, _value, _updateBindings)](#ED.Doodle+increment)
        * [.addBinding(_parameter, _fieldParameters)](#ED.Doodle+addBinding)
        * [.removeBinding(_parameter)](#ED.Doodle+removeBinding)
        * [.clockHour(_Offset)](#ED.Doodle+clockHour) ⇒ <code>Int</code>
        * [.quadrant()](#ED.Doodle+quadrant) ⇒ <code>String</code>
        * [.degrees()](#ED.Doodle+degrees) ⇒ <code>Int</code>
        * [.clockHourExtent()](#ED.Doodle+clockHourExtent) ⇒ <code>Int</code>
        * [.degreesExtent()](#ED.Doodle+degreesExtent) ⇒ <code>Int</code>
        * [.locationRelativeToDisc()](#ED.Doodle+locationRelativeToDisc) ⇒ <code>String</code>
        * [.locationRelativeToFovea()](#ED.Doodle+locationRelativeToFovea) ⇒ <code>String</code>
        * [.addSquiggle()](#ED.Doodle+addSquiggle)
        * [.addPointToSquiggle(_point)](#ED.Doodle+addPointToSquiggle)
        * [.completeSquiggle()](#ED.Doodle+completeSquiggle)
        * [.calculateArc()](#ED.Doodle+calculateArc) ⇒
        * [.nearestPointTo(_point)](#ED.Doodle+nearestPointTo) ⇒ <code>ED.Point</code>
        * [.nearestAngleTo(_angle)](#ED.Doodle+nearestAngleTo) ⇒ <code>Float</code>
        * [.nearestArcTo(_arc)](#ED.Doodle+nearestArcTo) ⇒ <code>Float</code>
        * [.json()](#ED.Doodle+json) ⇒ <code>String</code>
        * [.drawSpot(_ctx, _x, _y, _r, _colour)](#ED.Doodle+drawSpot)
        * [.drawCircle(_ctx, _x, _y, _r, _fillColour, _lineWidth, _strokeColour)](#ED.Doodle+drawCircle)
        * [.drawLine(_ctx, _x1, _y1, _x2, _y2, _w, _colour)](#ED.Doodle+drawLine)
        * [.drawLaserSpot(_ctx, _x, _y)](#ED.Doodle+drawLaserSpot)
        * [.drawNFLHaem(_ctx, _x, _y)](#ED.Doodle+drawNFLHaem)
        * [.addEllipseToPath(_ctx, _x, _y, _w, _h)](#ED.Doodle+addEllipseToPath)
        * [.xForY(_r, _y)](#ED.Doodle+xForY) ⇒ <code>Float</code>
        * [.setScaleLevel(_level)](#ED.Doodle+setScaleLevel)
        * [.debug()](#ED.Doodle+debug)
    * [.Drawing](#ED.Drawing) : <code>object</code>
        * [.init()](#ED.Drawing+init)
        * [.replaceWithImage()](#ED.Drawing+replaceWithImage)
        * [.replaceWithBGImage(class_list, remove_ed_container)](#ED.Drawing+replaceWithBGImage)
        * [.preLoadImagesFrom(Relative)](#ED.Drawing+preLoadImagesFrom)
        * [.checkAllLoaded()](#ED.Drawing+checkAllLoaded)
        * [.registerForNotifications(_object, _methodName, _notificationList)](#ED.Drawing+registerForNotifications)
        * [.unRegisterForNotifications(_object)](#ED.Drawing+unRegisterForNotifications)
        * [.notify(_eventName, _object)](#ED.Drawing+notify)
        * [.loadDoodles(_id)](#ED.Drawing+loadDoodles)
        * [.load(_doodleSet)](#ED.Drawing+load)
        * [.save()](#ED.Drawing+save) ⇒ <code>String</code>
        * [.json()](#ED.Drawing+json) ⇒ <code>String</code>
        * [.drawAllDoodles()](#ED.Drawing+drawAllDoodles)
        * [.mouseover(_point)](#ED.Drawing+mouseover)
        * [.moveToFront()](#ED.Drawing+moveToFront)
        * [.moveToBack()](#ED.Drawing+moveToBack)
        * [.moveNextTo(_doodle, _className, _inFront)](#ED.Drawing+moveNextTo)
        * [.flipVer()](#ED.Drawing+flipVer)
        * [.flipHor()](#ED.Drawing+flipHor)
        * [.deleteDoodle(The)](#ED.Drawing+deleteDoodle)
        * [.deleteSelectedDoodle()](#ED.Drawing+deleteSelectedDoodle)
        * [.resetEyedraw()](#ED.Drawing+resetEyedraw)
        * [.setScaleForDrawingAndDoodles(level, eventName)](#ED.Drawing+setScaleForDrawingAndDoodles)
        * [.setScaleLevel(level)](#ED.Drawing+setScaleLevel)
        * [.toggleZoom()](#ED.Drawing+toggleZoom)
        * [.setSelectedDoodle(_element, _property)](#ED.Drawing+setSelectedDoodle)
        * [.deleteDoodleOfId()](#ED.Drawing+deleteDoodleOfId)
        * [.lock()](#ED.Drawing+lock)
        * [.unlock()](#ED.Drawing+unlock)
        * [.toggleHelp()](#ED.Drawing+toggleHelp)
        * [.deselectDoodles()](#ED.Drawing+deselectDoodles)
        * [.selectNextDoodle(_value)](#ED.Drawing+selectNextDoodle)
        * [.setDoodleAsSelected(_doodleId)](#ED.Drawing+setDoodleAsSelected)
        * [.selectDoodle(doodle)](#ED.Drawing+selectDoodle)
        * [.isReady()](#ED.Drawing+isReady)
        * [.addDoodle(_className, _parameterDefaults, _parameterBindings)](#ED.Drawing+addDoodle) ⇒ <code>Doodle</code>
        * [.addBindings(_bindingArray)](#ED.Drawing+addBindings)
        * [.addDeleteValues(_deleteValuesArray)](#ED.Drawing+addDeleteValues)
        * [.eventHandler(_type, _doodleId, _className, _elementId)](#ED.Drawing+eventHandler) ⇒ <code>Value</code>
        * [.updateBindings(_doodle)](#ED.Drawing+updateBindings)
        * [.hasDoodleOfClass(_className)](#ED.Drawing+hasDoodleOfClass) ⇒ <code>Bool</code>
        * [.numberOfDoodlesOfClass(_className)](#ED.Drawing+numberOfDoodlesOfClass) ⇒ <code>Int</code>
        * [.firstDoodleOfClass(_className)](#ED.Drawing+firstDoodleOfClass) ⇒ <code>Doodle</code>
        * [.lastDoodleOfClass(_className)](#ED.Drawing+lastDoodleOfClass) ⇒ <code>Doodle</code>
        * [.allDoodlesOfClass(_className)](#ED.Drawing+allDoodlesOfClass) ⇒ <code>Array</code>
        * [.setParameterValueForClass(_parameter, _className, _value)](#ED.Drawing+setParameterValueForClass)
        * [.doodleOfId(Id)](#ED.Drawing+doodleOfId) ⇒ <code>Doodle</code>
        * [.deleteAllDoodles()](#ED.Drawing+deleteAllDoodles)
        * [.deleteDoodlesOfClass(_className)](#ED.Drawing+deleteDoodlesOfClass)
        * [.setParameterForDoodle(_doodle, _parameter, _value)](#ED.Drawing+setParameterForDoodle)
        * [.setParameterForDoodleOfClass(_className, _parameter, _value)](#ED.Drawing+setParameterForDoodleOfClass)
        * [.totalDegreesExtent(_class)](#ED.Drawing+totalDegreesExtent) ⇒ <code>Int</code>
        * [.suppressReports()](#ED.Drawing+suppressReports)
        * [.reportData()](#ED.Drawing+reportData) ⇒ <code>Array</code>
        * [.report()](#ED.Drawing+report) ⇒ <code>String</code>
        * [.diagnosis()](#ED.Drawing+diagnosis) ⇒ <code>Array</code>
        * [.setEye(_eye)](#ED.Drawing+setEye)
        * [.clear()](#ED.Drawing+clear)
        * [.repaint()](#ED.Drawing+repaint)
        * [.innerAngle(_pointA, _pointM, _pointB)](#ED.Drawing+innerAngle) ⇒ <code>Float</code>
        * [.togglePointInLine()](#ED.Drawing+togglePointInLine)
        * [.nextDoodleId()](#ED.Drawing+nextDoodleId) ⇒ <code>Int</code>
        * ["click" (_point)](#ED.Drawing+event_click)
    * [.Report](#ED.Report) : <code>object</code>
        * [.inDetachment(_angle)](#ED.Report+inDetachment) ⇒ <code>Bool</code>
        * [.extent()](#ED.Report+extent) ⇒ <code>Array</code>
        * [.isMacOff()](#ED.Report+isMacOff) ⇒ <code>Bool</code>
    * [.View](#ED.View) : <code>object</code>

<a name="ED.getInstance"></a>

### ED.getInstance
Get eyedraw instance by drawingName.

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.TagCloud"></a>

### ED.TagCloud
**Kind**: static property of [<code>ED</code>](#ED)  
**Properties**

| Name | Description |
| --- | --- |
| Tag[ |  |
| Drawing |  |
| isEditable | Boolean |

<a name="ED.Checker"></a>

### ED.Checker : <code>object</code>
ED.Checker is used to track when eyedraws are "ready" and execute callbacks
when ready. An eyedraw is ready when all doodles have been loaded.

**Kind**: static namespace of [<code>ED</code>](#ED)  
<a name="ED.Controller"></a>

### ED.Controller : <code>object</code>
Namespace for EyeDraw Controller

**Kind**: static namespace of [<code>ED</code>](#ED)  
<a name="ED.Doodle"></a>

### ED.Doodle : <code>object</code>
Doodles are components of drawings which have built in knowledge of what they represent, and how to behave when manipulated;
Doodles are drawn in the 'doodle plane' consisting of 1001 pixel square grid with central origin (ie -500 to 500) and
are rendered in a canvas element using a combination of the affine transform of the host drawing, and the doodle's own transform.

**Kind**: static namespace of [<code>ED</code>](#ED)  

| Param | Type |
| --- | --- |
| _drawing | <code>Drawing</code> | 
| _parameterJSON | <code>Object</code> | 
| _order | <code>Int</code> | 
| linkedDoodleParameters | <code>Object</code> | 

**Properties**

| Name | Type | Description |
| --- | --- | --- |
| drawing | <code>Drawing</code> | Drawing to which this doodle belongs |
| originX | <code>Int</code> | X coordinate of origin in doodle plane |
| originY | <code>Int</code> | Y coordinate of origin in doodle plane |
| radius | <code>Float</code> | of doodle from origin (used for some rotatable doodles that are fixed at origin) |
| apexX | <code>Int</code> | X coordinate of apex in doodle plane |
| apexY | <code>Int</code> | Y coordinate of apex in doodle plane |
| scaleX | <code>Float</code> | Scale of doodle along X axis |
| scaleY | <code>Float</code> | Scale of doodle along Y axis |
| arc | <code>Float</code> | Angle of arc for doodles that extend in a circular fashion |
| rotation | <code>Float</code> | Angle of rotation from 12 o'clock |
| order | <code>Int</code> | Order in which doodle is drawn (0 first ie backmost layer) |
| squiggleArray | <code>Array</code> | Array containing squiggles (freehand drawings) |
| transform | <code>AffineTransform</code> | Affine transform which handles the doodle's position, scale and rotation |
| inverseTransform | <code>AffineTransform</code> | The inverse of transform |
| isLocked | <code>Bool</code> | True if doodle is locked (temporarily unselectable) |
| isSelectable | <code>Bool</code> | True if doodle is non-selectable |
| isShowHighlight | <code>Bool</code> | True if doodle shows a highlight when selected |
| willStaySelected | <code>Bool</code> | True if selection persists on mouseup |
| isDeletable | <code>Bool</code> | True if doodle can be deleted |
| isSaveable | <code>Bool</code> | Flag indicating whether doodle will be included in saved JSON string |
| isOrientated | <code>Bool</code> | True if doodle should always point to the centre (default = false) |
| isScaleable | <code>Bool</code> | True if doodle can be scaled. If false, doodle increases its arc angle |
| isSqueezable | <code>Bool</code> | True if scaleX and scaleY can be independently modifed (ie no fixed aspect ratio) |
| isMoveable | <code>Bool</code> | True if doodle can be moved. When combined with isOrientated allows automatic rotation. |
| isRotatable | <code>Bool</code> | True if doodle can be rotated |
| isDrawable | <code>Bool</code> | True if doodle accepts freehand drawings |
| isUnique | <code>Bool</code> | True if only one doodle of this class allowed in a drawing |
| isArcSymmetrical | <code>Bool</code> | True if changing arc does not change rotation |
| addAtBack | <code>Bool</code> | True if new doodles are added to the back of the drawing (ie first in array) |
| isPointInLine | <code>Bool</code> | True if centre of all doodles with this property should be connected by a line segment |
| snapToGrid | <code>Bool</code> | True if doodle should snap to a grid in doodle plane |
| snapToQuadrant | <code>Bool</code> | True if doodle should snap to a specific position in quadrant (defined in subclass) |
| snapToPoints | <code>Bool</code> | True if doodle should snap to one of a set of specific points |
| snapToAngles | <code>Bool</code> | True if doodle should snap to one of a set of specific rotation values |
| pointsArray | <code>Array</code> | Array of points to snap to |
| anglesArray | <code>Array</code> | Array of angles to snap to |
| willReport | <code>Bool</code> | True if doodle responds to a report request (can be used to suppress reports when not needed) |
| willSync | <code>Bool</code> | Flag used to indicate whether doodle will synchronise with another doodle |
| radius | <code>Float</code> | Distance from centre of doodle space, calculated for doodles with isRotable true |
| isSelected | <code>Bool</code> | True if doodle is currently selected |
| isBeingDragged | <code>Bool</code> | Flag indicating doodle is being dragged |
| draggingHandleIndex | <code>Int</code> | index of handle being dragged |
| draggingHandleRing | <code>Range</code> | Inner or outer ring of dragging handle |
| isClicked | <code>Bool</code> | Hit test flag |
| drawFunctionMode | <code>Enum</code> | Mode for boundary path |
| isFilled | <code>Bool</code> | True if boundary path is filled as well as stroked |
| showsToolTip | <code>Bool</code> | Shows a tooltip if true |
| frameCounter | <code>Int</code> | Keeps track of how many animation frames have been drawn |
| handleArray | <code>Array</code> | Array containing handles to be rendered |
| leftExtremity | <code>Point</code> | Point at left most extremity of doodle (used to calculate arc) |
| rightExtremity | <code>Point</code> | Point at right most extremity of doodle (used to calculate arc) |
| gridSpacing | <code>Int</code> | Separation of grid elements |
| gridDisplacementX | <code>Int</code> | Displacement of grid matrix from origin along x axis |
| gridDisplacementY | <code>Int</code> | Displacement of grid matrix from origin along y axis |
| version | <code>Float</code> | Version of doodle |


* [.Doodle](#ED.Doodle) : <code>object</code>
    * [.parseObjectString(_string, _type)](#ED.Doodle+parseObjectString)
    * [.setHandles()](#ED.Doodle+setHandles)
    * [.setPropertyDefaults()](#ED.Doodle+setPropertyDefaults)
    * [.setParameterDefaults()](#ED.Doodle+setParameterDefaults)
    * [.position()](#ED.Doodle+position)
    * [.willDelete()](#ED.Doodle+willDelete) ⇒ <code>Bool</code>
    * [.move(_x, _y)](#ED.Doodle+move)
    * [.orientation()](#ED.Doodle+orientation) ⇒ <code>Float</code>
    * [.draw(_point)](#ED.Doodle+draw)
    * [.drawHandles(_point)](#ED.Doodle+drawHandles)
    * [.drawBoundary(_point)](#ED.Doodle+drawBoundary)
    * [.drawHighlightExtras()](#ED.Doodle+drawHighlightExtras)
    * [.setDisplayOfParameterControls(_flag)](#ED.Doodle+setDisplayOfParameterControls)
    * [.groupDescription()](#ED.Doodle+groupDescription) ⇒ <code>String</code>
    * [.description()](#ED.Doodle+description) ⇒ <code>String</code>
    * [.groupDescriptionEnd()](#ED.Doodle+groupDescriptionEnd) ⇒ <code>String</code>
    * [.snomedCode()](#ED.Doodle+snomedCode) ⇒ <code>Int</code>
    * [.diagnosticHierarchy()](#ED.Doodle+diagnosticHierarchy) ⇒ <code>Int</code>
    * [.snomedCodes()](#ED.Doodle+snomedCodes) ⇒ <code>Array</code>
    * [.dependentParameterValues(_parameter)](#ED.Doodle+dependentParameterValues) ⇒ <code>Array</code>
    * [.updateDependentParameters(_parameter, _updateBindings)](#ED.Doodle+updateDependentParameters)
    * [.validateParameter(_parameter, _value, _trim)](#ED.Doodle+validateParameter) ⇒ <code>Array</code>
    * [.parameterControlElementId(_parameter)](#ED.Doodle+parameterControlElementId) ⇒ <code>String</code>
    * [.onSelection()](#ED.Doodle+onSelection)
    * [.onDeselection()](#ED.Doodle+onDeselection)
    * [.getControlElements()](#ED.Doodle+getControlElements) ⇒ <code>Array</code>
    * [.addControlBindings()](#ED.Doodle+addControlBindings)
    * [.showControlValidationMsg(_parameter, _valid)](#ED.Doodle+showControlValidationMsg)
    * [.showDoodleControls(controlDiv)](#ED.Doodle+showDoodleControls)
    * [.removeDoodleControls(controlDiv)](#ED.Doodle+removeDoodleControls)
    * [.parameterElement(_parameter)](#ED.Doodle+parameterElement) ⇒ <code>String</code>
    * [.setParameterWithAnimation(_parameter, _value, _updateBindings)](#ED.Doodle+setParameterWithAnimation)
    * [.setSimpleParameter(_parameter, _value)](#ED.Doodle+setSimpleParameter)
    * [.setParameterFromString(_parameter, _value, _updateBindings)](#ED.Doodle+setParameterFromString)
    * [.setOriginWithDisplacements(_first, _next)](#ED.Doodle+setOriginWithDisplacements)
    * [.setOriginWithRotations(_radius, _first, _next)](#ED.Doodle+setOriginWithRotations)
    * [.setRotationWithDisplacements(_first, _next)](#ED.Doodle+setRotationWithDisplacements)
    * [.deselect()](#ED.Doodle+deselect)
    * [.getParameter(_parameter)](#ED.Doodle+getParameter) ⇒ <code>String</code>
    * [.increment(_parameter, _value, _updateBindings)](#ED.Doodle+increment)
    * [.addBinding(_parameter, _fieldParameters)](#ED.Doodle+addBinding)
    * [.removeBinding(_parameter)](#ED.Doodle+removeBinding)
    * [.clockHour(_Offset)](#ED.Doodle+clockHour) ⇒ <code>Int</code>
    * [.quadrant()](#ED.Doodle+quadrant) ⇒ <code>String</code>
    * [.degrees()](#ED.Doodle+degrees) ⇒ <code>Int</code>
    * [.clockHourExtent()](#ED.Doodle+clockHourExtent) ⇒ <code>Int</code>
    * [.degreesExtent()](#ED.Doodle+degreesExtent) ⇒ <code>Int</code>
    * [.locationRelativeToDisc()](#ED.Doodle+locationRelativeToDisc) ⇒ <code>String</code>
    * [.locationRelativeToFovea()](#ED.Doodle+locationRelativeToFovea) ⇒ <code>String</code>
    * [.addSquiggle()](#ED.Doodle+addSquiggle)
    * [.addPointToSquiggle(_point)](#ED.Doodle+addPointToSquiggle)
    * [.completeSquiggle()](#ED.Doodle+completeSquiggle)
    * [.calculateArc()](#ED.Doodle+calculateArc) ⇒
    * [.nearestPointTo(_point)](#ED.Doodle+nearestPointTo) ⇒ <code>ED.Point</code>
    * [.nearestAngleTo(_angle)](#ED.Doodle+nearestAngleTo) ⇒ <code>Float</code>
    * [.nearestArcTo(_arc)](#ED.Doodle+nearestArcTo) ⇒ <code>Float</code>
    * [.json()](#ED.Doodle+json) ⇒ <code>String</code>
    * [.drawSpot(_ctx, _x, _y, _r, _colour)](#ED.Doodle+drawSpot)
    * [.drawCircle(_ctx, _x, _y, _r, _fillColour, _lineWidth, _strokeColour)](#ED.Doodle+drawCircle)
    * [.drawLine(_ctx, _x1, _y1, _x2, _y2, _w, _colour)](#ED.Doodle+drawLine)
    * [.drawLaserSpot(_ctx, _x, _y)](#ED.Doodle+drawLaserSpot)
    * [.drawNFLHaem(_ctx, _x, _y)](#ED.Doodle+drawNFLHaem)
    * [.addEllipseToPath(_ctx, _x, _y, _w, _h)](#ED.Doodle+addEllipseToPath)
    * [.xForY(_r, _y)](#ED.Doodle+xForY) ⇒ <code>Float</code>
    * [.setScaleLevel(_level)](#ED.Doodle+setScaleLevel)
    * [.debug()](#ED.Doodle+debug)

<a name="ED.Doodle+parseObjectString"></a>

#### doodle.parseObjectString(_string, _type)
Parses JSON string to reconstitute parameters which are entries in this.parameterObjectTypeArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _string | <code>String</code> | String containing object from JSON string |
| _type | <code>String</code> | Type of object |

<a name="ED.Doodle+setHandles"></a>

#### doodle.setHandles()
Sets default handle attributes (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+setPropertyDefaults"></a>

#### doodle.setPropertyDefaults()
Sets default properties (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+setParameterDefaults"></a>

#### doodle.setParameterDefaults()
Sets default parameters (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+position"></a>

#### doodle.position()
Sets position in array relative to other relevant doodles (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+willDelete"></a>

#### doodle.willDelete() ⇒ <code>Bool</code>
Called on attempt to delete doodle, and returns permission (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Bool</code> - True if OK to delete  
<a name="ED.Doodle+move"></a>

#### doodle.move(_x, _y)
Moves doodle and adjusts rotation as appropriate

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _x | <code>Float</code> | Distance to move along x axis in doodle plane |
| _y | <code>Float</code> | Distance to move along y axis in doodle plane |

<a name="ED.Doodle+orientation"></a>

#### doodle.orientation() ⇒ <code>Float</code>
Calculates orientation based on x and y coordinates of doodle

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Float</code> - Orientation in radians  
<a name="ED.Doodle+draw"></a>

#### doodle.draw(_point)
Draws doodle or performs a hit test if a Point parameter is passed

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | Optional point in canvas plane, passed if performing hit test |

<a name="ED.Doodle+drawHandles"></a>

#### doodle.drawHandles(_point)
Draws selection handles and sets dragging mode which is determined by which handle and part of handle is selected
Function either performs a hit test or draws the handles depending on whether a valid Point object is passed

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | Optional point in canvas plane, passed if performing hit test |

<a name="ED.Doodle+drawBoundary"></a>

#### doodle.drawBoundary(_point)
Draws the boundary path or performs a hit test if a Point parameter is passed

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | Optional point in canvas plane, passed if performing hit test |

<a name="ED.Doodle+drawHighlightExtras"></a>

#### doodle.drawHighlightExtras()
Draws extra items if the doodle is highlighted

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+setDisplayOfParameterControls"></a>

#### doodle.setDisplayOfParameterControls(_flag)
Shows doodle parameter controls. Doodle must set display:true in parameterValidationArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _flag | <code>Bool</code> | Flag determining whether display is shown or not shown |

<a name="ED.Doodle+groupDescription"></a>

#### doodle.groupDescription() ⇒ <code>String</code>
Returns a String which, if not empty, determines the root descriptions of multiple instances of the doodle

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Group description  
<a name="ED.Doodle+description"></a>

#### doodle.description() ⇒ <code>String</code>
Returns a string containing a text description of the doodle (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Description of doodle  
<a name="ED.Doodle+groupDescriptionEnd"></a>

#### doodle.groupDescriptionEnd() ⇒ <code>String</code>
Returns a String which, if not empty, determines the suffix following a group description

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Group description end  
<a name="ED.Doodle+snomedCode"></a>

#### doodle.snomedCode() ⇒ <code>Int</code>
Returns the SnoMed code of the doodle (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - SnoMed code of entity representated by doodle  
<a name="ED.Doodle+diagnosticHierarchy"></a>

#### doodle.diagnosticHierarchy() ⇒ <code>Int</code>
Returns a number indicating position in a hierarchy of diagnoses from 0 to 9 (highest) (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Position in diagnostic hierarchy  
<a name="ED.Doodle+snomedCodes"></a>

#### doodle.snomedCodes() ⇒ <code>Array</code>
Should be overridden for doodles that can provide multiple SNOMEDs - each should be paired with with a
diagnostic hierarchy value for appropriate ordering.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+dependentParameterValues"></a>

#### doodle.dependentParameterValues(_parameter) ⇒ <code>Array</code>
Calculates values of dependent parameters. This function embodies the relationship between simple and derived parameters
The returned parameters are animated if their 'animate' property is set to true

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Array</code> - Associative array of values of dependent parameters  
**Value**: <code>Undefined</code> _value Value of parameter to calculate  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter that has changed |

<a name="ED.Doodle+updateDependentParameters"></a>

#### doodle.updateDependentParameters(_parameter, _updateBindings)
Updates dependent parameters

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter for which dependent parameters will be updated |
| _updateBindings | <code>Boolean</code> | Update the doodle form control bindings? |

<a name="ED.Doodle+validateParameter"></a>

#### doodle.validateParameter(_parameter, _value, _trim) ⇒ <code>Array</code>
Validates the value of a parameter, and returns it in appropriate format
If value is invalid, returns a constrained value or the original value
Called by event handlers of HTML elements

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Array</code> - Array containing a bool indicating validity, and the correctly formatted value of the parameter  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| _parameter | <code>String</code> |  | Name of the parameter |
| _value | <code>Undefined</code> |  | Value of the parameter to validate |
| _trim | <code>Boolean</code> | <code>true</code> | Trim the value prior to validation |

<a name="ED.Doodle+parameterControlElementId"></a>

#### doodle.parameterControlElementId(_parameter) ⇒ <code>String</code>
Generates a unique id for a control element bound to a parameter ***TODO*** improve this

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - ID for a control element  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of the parameter |

<a name="ED.Doodle+onSelection"></a>

#### doodle.onSelection()
Runs when doodle is selected by the user

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+onDeselection"></a>

#### doodle.onDeselection()
Runs when doodle is deselected by the user

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+getControlElements"></a>

#### doodle.getControlElements() ⇒ <code>Array</code>
Creates an array of control elements

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Array</code> - The array of elements.  
<a name="ED.Doodle+addControlBindings"></a>

#### doodle.addControlBindings()
Add bindings to the control elements.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+showControlValidationMsg"></a>

#### doodle.showControlValidationMsg(_parameter, _valid)
Show a validation msg for a param that has a bound field control, only if the
associated form elements exist.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Parameter name |
| _valid | <code>Boolean</code> | Is the parameter value valid? |

<a name="ED.Doodle+showDoodleControls"></a>

#### doodle.showDoodleControls(controlDiv)
Generate and append the control elements to the DOM.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| controlDiv | <code>HTMLElement</code> | The container element. |

<a name="ED.Doodle+removeDoodleControls"></a>

#### doodle.removeDoodleControls(controlDiv)
Remove controls elements.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| controlDiv | <code>HTMLElement</code> | The container element. |

<a name="ED.Doodle+parameterElement"></a>

#### doodle.parameterElement(_parameter) ⇒ <code>String</code>
Creates an element for parameter in the doodle control bar

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - _id ID for a control element  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of the parameter |

<a name="ED.Doodle+setParameterWithAnimation"></a>

#### doodle.setParameterWithAnimation(_parameter, _value, _updateBindings)
Attempts to animate a change in value of a parameter

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _value | <code>String</code> | New value of parameter |
| _updateBindings | <code>Boolean</code> | Update the doodle form control bindings? We don't want to update the bindings if the new param values originated from the bound controls. |

<a name="ED.Doodle+setSimpleParameter"></a>

#### doodle.setSimpleParameter(_parameter, _value)
Set the value of a doodle's parameter directly, and triggers a notification

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _value | <code>Undefined</code> | New value of parameter |

<a name="ED.Doodle+setParameterFromString"></a>

#### doodle.setParameterFromString(_parameter, _value, _updateBindings)
Set the value of a doodle's parameter from a string format following validation

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _value | <code>String</code> | New value of parameter |
| _updateBindings | <code>Boolean</code> | Update form element bindings? |

<a name="ED.Doodle+setOriginWithDisplacements"></a>

#### doodle.setOriginWithDisplacements(_first, _next)
Set the value of a doodle's origin to avoid overlapping other doodles

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _first | <code>String</code> | Displacement of first doodle |
| _next | <code>String</code> | Displacement of subsequent doodles |

<a name="ED.Doodle+setOriginWithRotations"></a>

#### doodle.setOriginWithRotations(_radius, _first, _next)
Set the value of a doodle's origin as if rotating

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _radius | <code>Int</code> | The radius of rotation |
| _first | <code>Int</code> | Rotation in degrees of first doodle anticlockwise right eye, clockwise left eye |
| _next | <code>Int</code> | Additional rotation of subsequent doodles |

<a name="ED.Doodle+setRotationWithDisplacements"></a>

#### doodle.setRotationWithDisplacements(_first, _next)
Set the value of a doodle's rotation to avoid overlapping other doodles

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _first | <code>int</code> | Rotation in degrees of first doodle anticlockwise right eye, clockwise left eye |
| _next | <code>int</code> | Additional rotation of subsequent doodles |

<a name="ED.Doodle+deselect"></a>

#### doodle.deselect()
Deselects doodle

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+getParameter"></a>

#### doodle.getParameter(_parameter) ⇒ <code>String</code>
Returns parameter values in validated string format

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Value of parameter  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |

<a name="ED.Doodle+increment"></a>

#### doodle.increment(_parameter, _value, _updateBindings)
Uses a timeout to call itself and produce the animation

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _value | <code>String</code> | New value of parameter |
| _updateBindings | <code>Boolean</code> | Update the doodle form control bindings? |

<a name="ED.Doodle+addBinding"></a>

#### doodle.addBinding(_parameter, _fieldParameters)
Adds a binding to the doodle. Only derived parameters can be bound

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter to be bound |
| _fieldParameters | <code>String</code> | Details of bound HTML element |

<a name="ED.Doodle+removeBinding"></a>

#### doodle.removeBinding(_parameter)
Removes a binding from a doodle

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter whosse binding is to be removed |

<a name="ED.Doodle+clockHour"></a>

#### doodle.clockHour(_Offset) ⇒ <code>Int</code>
Returns the roation converted to clock hours

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Clock hour from 1 to 12  

| Param | Type | Description |
| --- | --- | --- |
| _Offset | <code>Int</code> | Optional integer offset (1 to 11) |

<a name="ED.Doodle+quadrant"></a>

#### doodle.quadrant() ⇒ <code>String</code>
Returns the quadrant of a doodle based on origin coordinates

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Description of quadrant  
<a name="ED.Doodle+degrees"></a>

#### doodle.degrees() ⇒ <code>Int</code>
Returns the rotation converted to degrees

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Degrees from 0 to 360  
<a name="ED.Doodle+clockHourExtent"></a>

#### doodle.clockHourExtent() ⇒ <code>Int</code>
Returns the extent converted to clock hours

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Clock hour from 1 to 12  
<a name="ED.Doodle+degreesExtent"></a>

#### doodle.degreesExtent() ⇒ <code>Int</code>
Returns the extent converted to degrees

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Extent 0 to 360 degrees  
<a name="ED.Doodle+locationRelativeToDisc"></a>

#### doodle.locationRelativeToDisc() ⇒ <code>String</code>
Returns the location relative to the disc

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Text description of location  
<a name="ED.Doodle+locationRelativeToFovea"></a>

#### doodle.locationRelativeToFovea() ⇒ <code>String</code>
Returns the location relative to the fovea

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Text description of location  
<a name="ED.Doodle+addSquiggle"></a>

#### doodle.addSquiggle()
Adds a new squiggle to the doodle's squiggle array

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+addPointToSquiggle"></a>

#### doodle.addPointToSquiggle(_point)
Adds a point to the active squiggle (the last in the squiggle array)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | The point in the doodle plane to be added |

<a name="ED.Doodle+completeSquiggle"></a>

#### doodle.completeSquiggle()
Complete the active squiggle (last in the array)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+calculateArc"></a>

#### doodle.calculateArc() ⇒
Calculates arc for doodles without a natural arc value

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: Arc value in radians  
<a name="ED.Doodle+nearestPointTo"></a>

#### doodle.nearestPointTo(_point) ⇒ <code>ED.Point</code>
Finds the nearest point in the doodle pointsArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>ED.Point</code> - The nearest point  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>ED.Point</code> | The point to test |

<a name="ED.Doodle+nearestAngleTo"></a>

#### doodle.nearestAngleTo(_angle) ⇒ <code>Float</code>
Finds the nearest angle in the doodle anglesArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Float</code> - The nearest angle  

| Param | Type | Description |
| --- | --- | --- |
| _angle | <code>Float</code> | The angle to test |

<a name="ED.Doodle+nearestArcTo"></a>

#### doodle.nearestArcTo(_arc) ⇒ <code>Float</code>
Finds the nearest arc in the doodle arcArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Float</code> - The nearest angle  

| Param | Type | Description |
| --- | --- | --- |
| _arc | <code>Float</code> | The angle to test |

<a name="ED.Doodle+json"></a>

#### doodle.json() ⇒ <code>String</code>
Returns a doodle in JSON format

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - A JSON encoded string representing the variable properties of the doodle  
<a name="ED.Doodle+drawSpot"></a>

#### doodle.drawSpot(_ctx, _x, _y, _r, _colour)
Draws a circular spot with given parameters

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |
| _r | <code>Float</code> | Radius |
| _colour | <code>String</code> | String containing colour |

<a name="ED.Doodle+drawCircle"></a>

#### doodle.drawCircle(_ctx, _x, _y, _r, _fillColour, _lineWidth, _strokeColour)
Draws a circle with given parameters

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |
| _r | <code>Float</code> | Radius |
| _fillColour | <code>String</code> | String containing fill colour |
| _lineWidth | <code>Int</code> | Line width in pixels |
| _strokeColour | <code>String</code> | String containing stroke colour |

<a name="ED.Doodle+drawLine"></a>

#### doodle.drawLine(_ctx, _x1, _y1, _x2, _y2, _w, _colour)
Draws a line with given parameters

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x1 | <code>Float</code> | X-coordinate of origin |
| _y1 | <code>Float</code> | Y-coordinate of origin |
| _x2 | <code>Float</code> | X-coordinate of origin |
| _y2 | <code>Float</code> | Y-coordinate of origin |
| _w | <code>Float</code> | Width of line |
| _colour | <code>String</code> | String containing colour |

<a name="ED.Doodle+drawLaserSpot"></a>

#### doodle.drawLaserSpot(_ctx, _x, _y)
Draws a laser spot

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |

<a name="ED.Doodle+drawNFLHaem"></a>

#### doodle.drawNFLHaem(_ctx, _x, _y)
Draws a haemorrhage orientated to be parallel to nerve fibre layer

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |

<a name="ED.Doodle+addEllipseToPath"></a>

#### doodle.addEllipseToPath(_ctx, _x, _y, _w, _h)
Adds an ellipse to a path

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |
| _w | <code>Float</code> | Width |
| _h | <code>Float</code> | Height |

<a name="ED.Doodle+xForY"></a>

#### doodle.xForY(_r, _y) ⇒ <code>Float</code>
Returns the x coordinate of a point given its y and the radius

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Float</code> - x coordinate of point  

| Param | Type | Description |
| --- | --- | --- |
| _r | <code>Float</code> | Radius to point |
| _y | <code>Float</code> | y coordinate of point |

<a name="ED.Doodle+setScaleLevel"></a>

#### doodle.setScaleLevel(_level)
Set the scale level.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _level | <code>Number</code> | The scaling level. |

<a name="ED.Doodle+debug"></a>

#### doodle.debug()
Outputs doodle information to the console

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Drawing"></a>

### ED.Drawing : <code>object</code>
A Drawing consists of one canvas element displaying one or more doodles;
Doodles are drawn in the 'doodle plane' consisting of a (nominal) 1001 pixel square grid -500 to 500) with central origin, and negative Y upwards
Affine transforms are used to convert points in the doodle plane to the canvas plane, the plane of the canvas element;
Each doodle contains additional transforms to handle individual position, rotation, and scale.

**Kind**: static namespace of [<code>ED</code>](#ED)  

| Param | Type | Description |
| --- | --- | --- |
| _canvas | <code>Canvas</code> | Canvas element |
| _eye | <code>Eye</code> | Right or left eye |
| _idSuffix | <code>String</code> | String suffix to identify HTML elements related to this drawing |
| _isEditable | <code>Bool</code> | Flag indicating whether canvas is editable or not |
| _options | <code>Array</code> | Associative array of optional parameters |

**Properties**

| Name | Type | Description |
| --- | --- | --- |
| canvas | <code>Canvas</code> | A canvas element used to edit and display the drawing |
| eye | <code>Eye</code> | Right or left eye (some doodles display differently according to side) |
| isEditable | <code>Bool</code> | Flag indicating whether canvas is editable or not |
| context | <code>Context</code> | The 2d context of the canvas element |
| doodleArray | <code>Array</code> | Array of doodles in the drawing |
| transform | <code>AffineTransform</code> | Transform converts doodle plane -> canvas plane |
| inverseTransform | <code>AffineTransform</code> | Inverse transform converts canvas plane -> doodle plane |
| selectedDoodle | <code>Doodle</code> | The currently selected doodle, null if no selection |
| mouseIsDown | <code>Bool</code> | Flag indicating whether mouse is down in canvas |
| mode | <code>Mode</code> | The current mouse dragging mode |
| lastMousePosition | <code>Point</code> | Last position of mouse in canvas coordinates |
| image | <code>Image</code> | Optional background image |
| doubleClickMilliSeconds | <code>Int</code> | Duration of double click |
| newPointOnClick | <code>Bool</code> | Flag indicating whether a mouse click will create a new PointInLine doodle |
| completeLine | <code>Bool</code> | Flag indicating whether to draw an additional line to the first PointInLine doodle |
| scale | <code>Float</code> | Scaling of transformation from canvas to doodle planes, preserving aspect ratio and maximising doodle plnae |
| globalScaleFactor | <code>Float</code> | Factor used to scale all added doodles to this drawing, defaults to 1 |
| scrollValue | <code>Int</code> | Current value of scrollFactor |
| lastDoodleId | <code>Int</code> | id of last doodle to be added |
| isActive | <code>Bool</code> | Flag indicating that the mouse is interacting with the drawing |
| isNew | <code>Bool</code> | Flag indicating that the drawing is new (false after doodles loaded from an input string) |
| isReady | <code>Bool</code> | Flag indicating that the drawing has finished loading (set by widget controller) |
| showDoodleControls | <code>Bool</code> | Flag indicating whether doodles should display controls when selected |
| scaleOn | <code>Float</code> | Options for setting scale to either width or height |


* [.Drawing](#ED.Drawing) : <code>object</code>
    * [.init()](#ED.Drawing+init)
    * [.replaceWithImage()](#ED.Drawing+replaceWithImage)
    * [.replaceWithBGImage(class_list, remove_ed_container)](#ED.Drawing+replaceWithBGImage)
    * [.preLoadImagesFrom(Relative)](#ED.Drawing+preLoadImagesFrom)
    * [.checkAllLoaded()](#ED.Drawing+checkAllLoaded)
    * [.registerForNotifications(_object, _methodName, _notificationList)](#ED.Drawing+registerForNotifications)
    * [.unRegisterForNotifications(_object)](#ED.Drawing+unRegisterForNotifications)
    * [.notify(_eventName, _object)](#ED.Drawing+notify)
    * [.loadDoodles(_id)](#ED.Drawing+loadDoodles)
    * [.load(_doodleSet)](#ED.Drawing+load)
    * [.save()](#ED.Drawing+save) ⇒ <code>String</code>
    * [.json()](#ED.Drawing+json) ⇒ <code>String</code>
    * [.drawAllDoodles()](#ED.Drawing+drawAllDoodles)
    * [.mouseover(_point)](#ED.Drawing+mouseover)
    * [.moveToFront()](#ED.Drawing+moveToFront)
    * [.moveToBack()](#ED.Drawing+moveToBack)
    * [.moveNextTo(_doodle, _className, _inFront)](#ED.Drawing+moveNextTo)
    * [.flipVer()](#ED.Drawing+flipVer)
    * [.flipHor()](#ED.Drawing+flipHor)
    * [.deleteDoodle(The)](#ED.Drawing+deleteDoodle)
    * [.deleteSelectedDoodle()](#ED.Drawing+deleteSelectedDoodle)
    * [.resetEyedraw()](#ED.Drawing+resetEyedraw)
    * [.setScaleForDrawingAndDoodles(level, eventName)](#ED.Drawing+setScaleForDrawingAndDoodles)
    * [.setScaleLevel(level)](#ED.Drawing+setScaleLevel)
    * [.toggleZoom()](#ED.Drawing+toggleZoom)
    * [.setSelectedDoodle(_element, _property)](#ED.Drawing+setSelectedDoodle)
    * [.deleteDoodleOfId()](#ED.Drawing+deleteDoodleOfId)
    * [.lock()](#ED.Drawing+lock)
    * [.unlock()](#ED.Drawing+unlock)
    * [.toggleHelp()](#ED.Drawing+toggleHelp)
    * [.deselectDoodles()](#ED.Drawing+deselectDoodles)
    * [.selectNextDoodle(_value)](#ED.Drawing+selectNextDoodle)
    * [.setDoodleAsSelected(_doodleId)](#ED.Drawing+setDoodleAsSelected)
    * [.selectDoodle(doodle)](#ED.Drawing+selectDoodle)
    * [.isReady()](#ED.Drawing+isReady)
    * [.addDoodle(_className, _parameterDefaults, _parameterBindings)](#ED.Drawing+addDoodle) ⇒ <code>Doodle</code>
    * [.addBindings(_bindingArray)](#ED.Drawing+addBindings)
    * [.addDeleteValues(_deleteValuesArray)](#ED.Drawing+addDeleteValues)
    * [.eventHandler(_type, _doodleId, _className, _elementId)](#ED.Drawing+eventHandler) ⇒ <code>Value</code>
    * [.updateBindings(_doodle)](#ED.Drawing+updateBindings)
    * [.hasDoodleOfClass(_className)](#ED.Drawing+hasDoodleOfClass) ⇒ <code>Bool</code>
    * [.numberOfDoodlesOfClass(_className)](#ED.Drawing+numberOfDoodlesOfClass) ⇒ <code>Int</code>
    * [.firstDoodleOfClass(_className)](#ED.Drawing+firstDoodleOfClass) ⇒ <code>Doodle</code>
    * [.lastDoodleOfClass(_className)](#ED.Drawing+lastDoodleOfClass) ⇒ <code>Doodle</code>
    * [.allDoodlesOfClass(_className)](#ED.Drawing+allDoodlesOfClass) ⇒ <code>Array</code>
    * [.setParameterValueForClass(_parameter, _className, _value)](#ED.Drawing+setParameterValueForClass)
    * [.doodleOfId(Id)](#ED.Drawing+doodleOfId) ⇒ <code>Doodle</code>
    * [.deleteAllDoodles()](#ED.Drawing+deleteAllDoodles)
    * [.deleteDoodlesOfClass(_className)](#ED.Drawing+deleteDoodlesOfClass)
    * [.setParameterForDoodle(_doodle, _parameter, _value)](#ED.Drawing+setParameterForDoodle)
    * [.setParameterForDoodleOfClass(_className, _parameter, _value)](#ED.Drawing+setParameterForDoodleOfClass)
    * [.totalDegreesExtent(_class)](#ED.Drawing+totalDegreesExtent) ⇒ <code>Int</code>
    * [.suppressReports()](#ED.Drawing+suppressReports)
    * [.reportData()](#ED.Drawing+reportData) ⇒ <code>Array</code>
    * [.report()](#ED.Drawing+report) ⇒ <code>String</code>
    * [.diagnosis()](#ED.Drawing+diagnosis) ⇒ <code>Array</code>
    * [.setEye(_eye)](#ED.Drawing+setEye)
    * [.clear()](#ED.Drawing+clear)
    * [.repaint()](#ED.Drawing+repaint)
    * [.innerAngle(_pointA, _pointM, _pointB)](#ED.Drawing+innerAngle) ⇒ <code>Float</code>
    * [.togglePointInLine()](#ED.Drawing+togglePointInLine)
    * [.nextDoodleId()](#ED.Drawing+nextDoodleId) ⇒ <code>Int</code>
    * ["click" (_point)](#ED.Drawing+event_click)

<a name="ED.Drawing+init"></a>

#### drawing.init()
Carries out initialisation of drawing (called after a controller has been instantiated to ensure notification)

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+replaceWithImage"></a>

#### drawing.replaceWithImage()
Replaces the canvas element inline with a PNG image, useful for printing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+replaceWithBGImage"></a>

#### drawing.replaceWithBGImage(class_list, remove_ed_container)
Replaces the Eyedraw canvas inline with a div containing a background image. This can be used to create a static image that
can dynamically scale with the generated container.

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| class_list | <code>String</code> | String of CSS classes to append to the container. |
| remove_ed_container | <code>boolean</code> | true if the Eyedraw container needs to be removed after generating the div container; otherwise false. |

<a name="ED.Drawing+preLoadImagesFrom"></a>

#### drawing.preLoadImagesFrom(Relative)
Preloads image files

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| Relative | <code>String</code> | path to directory where images are stored |

<a name="ED.Drawing+checkAllLoaded"></a>

#### drawing.checkAllLoaded()
Checks all images are loaded then sends a notification

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+registerForNotifications"></a>

#### drawing.registerForNotifications(_object, _methodName, _notificationList)
Registers an object to receive notifications

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _object | <code>Object</code> | The object requesting notification |
| _methodName | <code>String</code> | The method in the receiving object which is called for a notification. Defaults to 'notificationHandler' |
| _notificationList | <code>Array</code> | Array of strings listing the notifications the object is interested in. If empty, receives all. |

<a name="ED.Drawing+unRegisterForNotifications"></a>

#### drawing.unRegisterForNotifications(_object)
Unregisters an object for notifications	***TODO*** Need method of identifying objects for this to work

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _object | <code>object</code> | The object requesting notification |

<a name="ED.Drawing+notify"></a>

#### drawing.notify(_eventName, _object)
Send notifications to all registered objects

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _eventName | <code>String</code> | Name of event |
| _object | <code>Object</code> | An optional object which may accompany an event containing additional information |

<a name="ED.Drawing+loadDoodles"></a>

#### drawing.loadDoodles(_id)
Loads doodles from an HTML element

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _id | <code>string</code> | Id of HTML input element containing JSON data |

<a name="ED.Drawing+load"></a>

#### drawing.load(_doodleSet)
Loads doodles from passed set in JSON format into doodleArray

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodleSet | <code>Set</code> | Set of doodles from server |

<a name="ED.Drawing+save"></a>

#### drawing.save() ⇒ <code>String</code>
Creates string containing drawing data in JSON format with surrounding square brackets

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>String</code> - Serialized data in JSON format with surrounding square brackets  
<a name="ED.Drawing+json"></a>

#### drawing.json() ⇒ <code>String</code>
Creates string containing drawing data in JSON format

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>String</code> - Serialized data in JSON format  
<a name="ED.Drawing+drawAllDoodles"></a>

#### drawing.drawAllDoodles()
Draws all doodles for this drawing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+mouseover"></a>

#### drawing.mouseover(_point)
Responds to mouse out event in canvas, stopping dragging operation

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | coordinates of mouse in canvas plane |

<a name="ED.Drawing+moveToFront"></a>

#### drawing.moveToFront()
Moves selected doodle to front

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+moveToBack"></a>

#### drawing.moveToBack()
Moves selected doodle to back

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+moveNextTo"></a>

#### drawing.moveNextTo(_doodle, _className, _inFront)
Moves a doodle next to the first doodle of the passed class name

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodle | <code>Doodle</code> | The doodle to move |
| _className | <code>String</code> | Classname of doodle to move next to |
| _inFront | <code>Bool</code> | True if doodle placed in front, otherwise behind |

<a name="ED.Drawing+flipVer"></a>

#### drawing.flipVer()
Flips the doodle around a vertical axis

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+flipHor"></a>

#### drawing.flipHor()
Flips the doodle around a horizontal axis

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+deleteDoodle"></a>

#### drawing.deleteDoodle(The)
Deletes a doodle

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| The | <code>Doodle</code> | doodle to be deleted |

<a name="ED.Drawing+deleteSelectedDoodle"></a>

#### drawing.deleteSelectedDoodle()
Deletes currently selected doodle

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+resetEyedraw"></a>

#### drawing.resetEyedraw()
Resets the eyedraw canvas completely including any related form inputs

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+setScaleForDrawingAndDoodles"></a>

#### drawing.setScaleForDrawingAndDoodles(level, eventName)
Set the scale level for drawing and all doodles

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| level | <code>Number</code> | Scale level. |
| eventName | <code>String</code> | Event name to notify. |

<a name="ED.Drawing+setScaleLevel"></a>

#### drawing.setScaleLevel(level)
This should be called only once the drawing is ready.

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| level | <code>Number</code> | [description] |

<a name="ED.Drawing+toggleZoom"></a>

#### drawing.toggleZoom()
Toggles the scale level of the drawing.
We're only supporting two zoom levels: "in" and "out".

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+setSelectedDoodle"></a>

#### drawing.setSelectedDoodle(_element, _property)
Sets a property on currently selected doodle NB currently only supports boolean properties

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _element | <code>Object</code> | An HTML element which called this function |
| _property | <code>String</code> | The name of the property to switch |

<a name="ED.Drawing+deleteDoodleOfId"></a>

#### drawing.deleteDoodleOfId()
Deletes doodle with selected id

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+lock"></a>

#### drawing.lock()
Locks selected doodle

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+unlock"></a>

#### drawing.unlock()
Unlocks all doodles

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+toggleHelp"></a>

#### drawing.toggleHelp()
Toggle doodle help text

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+deselectDoodles"></a>

#### drawing.deselectDoodles()
Deselect any selected doodles

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+selectNextDoodle"></a>

#### drawing.selectNextDoodle(_value)
Use scroll to select next doodle in array (From an idea of Adrian Duke)

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _value | <code>Int</code> | Value of scroll wheel |

<a name="ED.Drawing+setDoodleAsSelected"></a>

#### drawing.setDoodleAsSelected(_doodleId)
Sets a doodle as selected

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodleId | <code>Int</code> | Value of scroll wheel |

<a name="ED.Drawing+selectDoodle"></a>

#### drawing.selectDoodle(doodle)
Mark a doodle as selected

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type |
| --- | --- |
| doodle | [<code>Doodle</code>](#ED.Doodle) | 

<a name="ED.Drawing+isReady"></a>

#### drawing.isReady()
Marks the doodle as 'unmodified' so we can catch an event when it gets modified by the user

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+addDoodle"></a>

#### drawing.addDoodle(_className, _parameterDefaults, _parameterBindings) ⇒ <code>Doodle</code>
Adds a doodle to the array

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Doodle</code> - The newly added doodle  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Class name of doodle |
| _parameterDefaults | <code>Array</code> | Array of key value pairs containing default values or parameters |
| _parameterBindings | <code>Array</code> | Array of key value pairs. Key is element id, value is parameter to bind to |

<a name="ED.Drawing+addBindings"></a>

#### drawing.addBindings(_bindingArray)
Takes array of bindings, and adds them to the corresponding doodles. Adds an event listener to create a doodle if it does not exist

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _bindingArray | <code>Array</code> | Associative array. Key is className, and each value is an array with key: parameter name, value: elementId |

<a name="ED.Drawing+addDeleteValues"></a>

#### drawing.addDeleteValues(_deleteValuesArray)
Takes an array of key value pairs and adds them to the boundElementDeleteValueArray

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _deleteValuesArray | <code>Array</code> | Associative array. Key is elementId, and value the value corresponding to an absent doodle |

<a name="ED.Drawing+eventHandler"></a>

#### drawing.eventHandler(_type, _doodleId, _className, _elementId) ⇒ <code>Value</code>
Called by events attached to HTML elements such as <input>

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Value</code> - The current value of the element  

| Param | Type | Description |
| --- | --- | --- |
| _type | <code>String</code> | Type of event, only onchange is currently implemented |
| _doodleId | <code>Int</code> | The id of the doodle containing the binding |
| _className | <code>String</code> | The class name of the doodle containing the binding (for recreation if deleted) |
| _elementId | <code>String</code> | The id attribute of the element |

<a name="ED.Drawing+updateBindings"></a>

#### drawing.updateBindings(_doodle)
Updates value of bound elements to the selected doodle. Called by methods which change parameter values

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodle | [<code>Doodle</code>](#ED.Doodle) | Optional doodle object to update drawings without a selected doodle |

<a name="ED.Drawing+hasDoodleOfClass"></a>

#### drawing.hasDoodleOfClass(_className) ⇒ <code>Bool</code>
Test if doodle of a class exists in drawing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Bool</code> - True is a doodle of the class exists, otherwise false  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+numberOfDoodlesOfClass"></a>

#### drawing.numberOfDoodlesOfClass(_className) ⇒ <code>Int</code>
Counts number of doodles of passed class

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Int</code> - Number of doodles of the class  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+firstDoodleOfClass"></a>

#### drawing.firstDoodleOfClass(_className) ⇒ <code>Doodle</code>
Returns first doodle of the passed className, or false if does not exist

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Doodle</code> - The first doodle of the passed className  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+lastDoodleOfClass"></a>

#### drawing.lastDoodleOfClass(_className) ⇒ <code>Doodle</code>
Returns last doodle of the passed className, or false if does not exist

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Doodle</code> - The last doodle of the passed className  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+allDoodlesOfClass"></a>

#### drawing.allDoodlesOfClass(_className) ⇒ <code>Array</code>
Returns all doodles of the passed className

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Array</code> - Array of doodles of the passed className  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+setParameterValueForClass"></a>

#### drawing.setParameterValueForClass(_parameter, _className, _value)
Sets a parameter value for all doodles of this class

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _className | <code>String</code> | Classname of doodle |
| _value | <code>String</code> | New value of parameter |

<a name="ED.Drawing+doodleOfId"></a>

#### drawing.doodleOfId(Id) ⇒ <code>Doodle</code>
Returns the doodle with the corresponding id

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Doodle</code> - The doodle with the passed id  

| Param | Type | Description |
| --- | --- | --- |
| Id | <code>Int</code> | Id of doodle |

<a name="ED.Drawing+deleteAllDoodles"></a>

#### drawing.deleteAllDoodles()
Deletes all doodles that are deletable

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+deleteDoodlesOfClass"></a>

#### drawing.deleteDoodlesOfClass(_className)
Deletes doodles of one class from the drawing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+setParameterForDoodle"></a>

#### drawing.setParameterForDoodle(_doodle, _parameter, _value)
Updates a doodle with a new value of a parameter ***TODO** These two methods need updating with new notification system

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodle | <code>Doodle</code> | The doodle to be updated |
| _parameter | <code>String</code> | Name of the parameter |
| _value | <code>Any</code> | New value of the parameter |

<a name="ED.Drawing+setParameterForDoodleOfClass"></a>

#### drawing.setParameterForDoodleOfClass(_className, _parameter, _value)
Updates a doodle of class with a vew value of a parameter. Use if only one member of a class exists

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | The name of the doodle class to be updated |
| _parameter | <code>String</code> | Name of the parameter |
| _value | <code>Any</code> | New value of the parameter |

<a name="ED.Drawing+totalDegreesExtent"></a>

#### drawing.totalDegreesExtent(_class) ⇒ <code>Int</code>
Returns the total extent in degrees covered by doodles of the passed class

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Int</code> - Total extent in degrees, with maximum of 360  

| Param | Type | Description |
| --- | --- | --- |
| _class | <code>String</code> | Class of the doodle to be updated |

<a name="ED.Drawing+suppressReports"></a>

#### drawing.suppressReports()
Suppresses reporting for all doodles currently in drawing.

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+reportData"></a>

#### drawing.reportData() ⇒ <code>Array</code>
Returns a list of report strings to allow more fine grained manipulation of results.

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Array</code> - list of report strings from doodle(s) on drawing  
<a name="ED.Drawing+report"></a>

#### drawing.report() ⇒ <code>String</code>
Returns a string containing a description of the drawing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>String</code> - Description of the drawing  
<a name="ED.Drawing+diagnosis"></a>

#### drawing.diagnosis() ⇒ <code>Array</code>
Returns a SNOMED diagnostic code derived from the drawing, returns empty array if no code

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Array</code> - SnoMed code of doodle with highest position in hierarchy  
<a name="ED.Drawing+setEye"></a>

#### drawing.setEye(_eye)
Changes value of eye

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _eye | <code>String</code> | Eye to change to |

<a name="ED.Drawing+clear"></a>

#### drawing.clear()
Clears canvas and sets context

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+repaint"></a>

#### drawing.repaint()
Clears canvas and draws all doodles

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+innerAngle"></a>

#### drawing.innerAngle(_pointA, _pointM, _pointB) ⇒ <code>Float</code>
Calculates angle between three points (clockwise from _pointA to _pointB in radians)

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Float</code> - Angle between three points in radians (clockwise)  

| Param | Type | Description |
| --- | --- | --- |
| _pointA | <code>Point</code> | First point |
| _pointM | <code>Point</code> | Mid point |
| _pointB | <code>Point</code> | Last point |

<a name="ED.Drawing+togglePointInLine"></a>

#### drawing.togglePointInLine()
Toggles drawing state for drawing points in line

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+nextDoodleId"></a>

#### drawing.nextDoodleId() ⇒ <code>Int</code>
Generates a numeric id guaranteed to be unique for the lifetime of the drawing object
(Index of doodleArray could be repeated if a doodle is deleted before adding another)

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Int</code> - Id of next doodle  
<a name="ED.Drawing+event_click"></a>

#### "click" (_point)
Responds to mouse down event in canvas, cycles through doodles from front to back.
Selected doodle is first selectable doodle to have click within boundary path.
Double clicking on a selected doodle promotes it to drawing mode (if is drawable)

**Kind**: event emitted by [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | Coordinates of mouse in canvas plane |

<a name="ED.Report"></a>

### ED.Report : <code>object</code>
An object of the Report class is used to extract data for the Royal College of Ophthalmologists retinal detachment dataset.
The object analyses an EyeDraw drawing, and sets the value of HTML elements on the page accordingly.

**Kind**: static namespace of [<code>ED</code>](#ED)  

| Param | Description |
| --- | --- |
| Drawing | _drawing The drawing object to be analysed |

**Properties**

| Name | Type | Description |
| --- | --- | --- |
| canvas | <code>Canvas</code> | A canvas element used to edit and display the drawing |
| breaksInAttached | <code>Int</code> | The number of retinal breaks in attached retina |
| breaksInDetached | <code>Int</code> | The number of retinal breaks in detached retina |
| largestBreakType | <code>String</code> | The type of the largest retinal break |
| largestBreakSize | <code>Int</code> | The size in clock hours of the largest retinal break |
| lowestBreakPosition | <code>Int</code> | The lowest position of any break in clock hours |
| pvrType | <code>String</code> | The type of PVR |
| pvrCClockHours | <code>Int</code> | The number of clock hours of posterior PVR type C |
| antPvrClockHours | <code>Int</code> | The number of clock hours of anterior PVR |


* [.Report](#ED.Report) : <code>object</code>
    * [.inDetachment(_angle)](#ED.Report+inDetachment) ⇒ <code>Bool</code>
    * [.extent()](#ED.Report+extent) ⇒ <code>Array</code>
    * [.isMacOff()](#ED.Report+isMacOff) ⇒ <code>Bool</code>

<a name="ED.Report+inDetachment"></a>

#### report.inDetachment(_angle) ⇒ <code>Bool</code>
Accepts a bearing in degrees (0 is at 12 o'clock) and returns true if it is in an area of detachment

**Kind**: instance method of [<code>Report</code>](#ED.Report)  
**Returns**: <code>Bool</code> - True is the bearing intersects with an area of retinal deatchment  

| Param | Type | Description |
| --- | --- | --- |
| _angle | <code>Float</code> | Bearing in degrees |

<a name="ED.Report+extent"></a>

#### report.extent() ⇒ <code>Array</code>
Extent of RRD in clock hours

**Kind**: instance method of [<code>Report</code>](#ED.Report)  
**Returns**: <code>Array</code> - An array of extents (1 to 3 clock hours) for each quadrant  
<a name="ED.Report+isMacOff"></a>

#### report.isMacOff() ⇒ <code>Bool</code>
Returns true if the macular is off

**Kind**: instance method of [<code>Report</code>](#ED.Report)  
**Returns**: <code>Bool</code> - True if the macula is off  
<a name="ED.View"></a>

### ED.View : <code>object</code>
Base view.

**Kind**: static namespace of [<code>ED</code>](#ED)  
<a name="ED"></a>

## ED : <code>object</code>
Namespace for all EyeDraw classes

**Kind**: global namespace  

* [ED](#ED) : <code>object</code>
    * [.getInstance](#ED.getInstance)
    * [.TagCloud](#ED.TagCloud)
    * [.Checker](#ED.Checker) : <code>object</code>
    * [.Controller](#ED.Controller) : <code>object</code>
    * [.Doodle](#ED.Doodle) : <code>object</code>
        * [.parseObjectString(_string, _type)](#ED.Doodle+parseObjectString)
        * [.setHandles()](#ED.Doodle+setHandles)
        * [.setPropertyDefaults()](#ED.Doodle+setPropertyDefaults)
        * [.setParameterDefaults()](#ED.Doodle+setParameterDefaults)
        * [.position()](#ED.Doodle+position)
        * [.willDelete()](#ED.Doodle+willDelete) ⇒ <code>Bool</code>
        * [.move(_x, _y)](#ED.Doodle+move)
        * [.orientation()](#ED.Doodle+orientation) ⇒ <code>Float</code>
        * [.draw(_point)](#ED.Doodle+draw)
        * [.drawHandles(_point)](#ED.Doodle+drawHandles)
        * [.drawBoundary(_point)](#ED.Doodle+drawBoundary)
        * [.drawHighlightExtras()](#ED.Doodle+drawHighlightExtras)
        * [.setDisplayOfParameterControls(_flag)](#ED.Doodle+setDisplayOfParameterControls)
        * [.groupDescription()](#ED.Doodle+groupDescription) ⇒ <code>String</code>
        * [.description()](#ED.Doodle+description) ⇒ <code>String</code>
        * [.groupDescriptionEnd()](#ED.Doodle+groupDescriptionEnd) ⇒ <code>String</code>
        * [.snomedCode()](#ED.Doodle+snomedCode) ⇒ <code>Int</code>
        * [.diagnosticHierarchy()](#ED.Doodle+diagnosticHierarchy) ⇒ <code>Int</code>
        * [.snomedCodes()](#ED.Doodle+snomedCodes) ⇒ <code>Array</code>
        * [.dependentParameterValues(_parameter)](#ED.Doodle+dependentParameterValues) ⇒ <code>Array</code>
        * [.updateDependentParameters(_parameter, _updateBindings)](#ED.Doodle+updateDependentParameters)
        * [.validateParameter(_parameter, _value, _trim)](#ED.Doodle+validateParameter) ⇒ <code>Array</code>
        * [.parameterControlElementId(_parameter)](#ED.Doodle+parameterControlElementId) ⇒ <code>String</code>
        * [.onSelection()](#ED.Doodle+onSelection)
        * [.onDeselection()](#ED.Doodle+onDeselection)
        * [.getControlElements()](#ED.Doodle+getControlElements) ⇒ <code>Array</code>
        * [.addControlBindings()](#ED.Doodle+addControlBindings)
        * [.showControlValidationMsg(_parameter, _valid)](#ED.Doodle+showControlValidationMsg)
        * [.showDoodleControls(controlDiv)](#ED.Doodle+showDoodleControls)
        * [.removeDoodleControls(controlDiv)](#ED.Doodle+removeDoodleControls)
        * [.parameterElement(_parameter)](#ED.Doodle+parameterElement) ⇒ <code>String</code>
        * [.setParameterWithAnimation(_parameter, _value, _updateBindings)](#ED.Doodle+setParameterWithAnimation)
        * [.setSimpleParameter(_parameter, _value)](#ED.Doodle+setSimpleParameter)
        * [.setParameterFromString(_parameter, _value, _updateBindings)](#ED.Doodle+setParameterFromString)
        * [.setOriginWithDisplacements(_first, _next)](#ED.Doodle+setOriginWithDisplacements)
        * [.setOriginWithRotations(_radius, _first, _next)](#ED.Doodle+setOriginWithRotations)
        * [.setRotationWithDisplacements(_first, _next)](#ED.Doodle+setRotationWithDisplacements)
        * [.deselect()](#ED.Doodle+deselect)
        * [.getParameter(_parameter)](#ED.Doodle+getParameter) ⇒ <code>String</code>
        * [.increment(_parameter, _value, _updateBindings)](#ED.Doodle+increment)
        * [.addBinding(_parameter, _fieldParameters)](#ED.Doodle+addBinding)
        * [.removeBinding(_parameter)](#ED.Doodle+removeBinding)
        * [.clockHour(_Offset)](#ED.Doodle+clockHour) ⇒ <code>Int</code>
        * [.quadrant()](#ED.Doodle+quadrant) ⇒ <code>String</code>
        * [.degrees()](#ED.Doodle+degrees) ⇒ <code>Int</code>
        * [.clockHourExtent()](#ED.Doodle+clockHourExtent) ⇒ <code>Int</code>
        * [.degreesExtent()](#ED.Doodle+degreesExtent) ⇒ <code>Int</code>
        * [.locationRelativeToDisc()](#ED.Doodle+locationRelativeToDisc) ⇒ <code>String</code>
        * [.locationRelativeToFovea()](#ED.Doodle+locationRelativeToFovea) ⇒ <code>String</code>
        * [.addSquiggle()](#ED.Doodle+addSquiggle)
        * [.addPointToSquiggle(_point)](#ED.Doodle+addPointToSquiggle)
        * [.completeSquiggle()](#ED.Doodle+completeSquiggle)
        * [.calculateArc()](#ED.Doodle+calculateArc) ⇒
        * [.nearestPointTo(_point)](#ED.Doodle+nearestPointTo) ⇒ <code>ED.Point</code>
        * [.nearestAngleTo(_angle)](#ED.Doodle+nearestAngleTo) ⇒ <code>Float</code>
        * [.nearestArcTo(_arc)](#ED.Doodle+nearestArcTo) ⇒ <code>Float</code>
        * [.json()](#ED.Doodle+json) ⇒ <code>String</code>
        * [.drawSpot(_ctx, _x, _y, _r, _colour)](#ED.Doodle+drawSpot)
        * [.drawCircle(_ctx, _x, _y, _r, _fillColour, _lineWidth, _strokeColour)](#ED.Doodle+drawCircle)
        * [.drawLine(_ctx, _x1, _y1, _x2, _y2, _w, _colour)](#ED.Doodle+drawLine)
        * [.drawLaserSpot(_ctx, _x, _y)](#ED.Doodle+drawLaserSpot)
        * [.drawNFLHaem(_ctx, _x, _y)](#ED.Doodle+drawNFLHaem)
        * [.addEllipseToPath(_ctx, _x, _y, _w, _h)](#ED.Doodle+addEllipseToPath)
        * [.xForY(_r, _y)](#ED.Doodle+xForY) ⇒ <code>Float</code>
        * [.setScaleLevel(_level)](#ED.Doodle+setScaleLevel)
        * [.debug()](#ED.Doodle+debug)
    * [.Drawing](#ED.Drawing) : <code>object</code>
        * [.init()](#ED.Drawing+init)
        * [.replaceWithImage()](#ED.Drawing+replaceWithImage)
        * [.replaceWithBGImage(class_list, remove_ed_container)](#ED.Drawing+replaceWithBGImage)
        * [.preLoadImagesFrom(Relative)](#ED.Drawing+preLoadImagesFrom)
        * [.checkAllLoaded()](#ED.Drawing+checkAllLoaded)
        * [.registerForNotifications(_object, _methodName, _notificationList)](#ED.Drawing+registerForNotifications)
        * [.unRegisterForNotifications(_object)](#ED.Drawing+unRegisterForNotifications)
        * [.notify(_eventName, _object)](#ED.Drawing+notify)
        * [.loadDoodles(_id)](#ED.Drawing+loadDoodles)
        * [.load(_doodleSet)](#ED.Drawing+load)
        * [.save()](#ED.Drawing+save) ⇒ <code>String</code>
        * [.json()](#ED.Drawing+json) ⇒ <code>String</code>
        * [.drawAllDoodles()](#ED.Drawing+drawAllDoodles)
        * [.mouseover(_point)](#ED.Drawing+mouseover)
        * [.moveToFront()](#ED.Drawing+moveToFront)
        * [.moveToBack()](#ED.Drawing+moveToBack)
        * [.moveNextTo(_doodle, _className, _inFront)](#ED.Drawing+moveNextTo)
        * [.flipVer()](#ED.Drawing+flipVer)
        * [.flipHor()](#ED.Drawing+flipHor)
        * [.deleteDoodle(The)](#ED.Drawing+deleteDoodle)
        * [.deleteSelectedDoodle()](#ED.Drawing+deleteSelectedDoodle)
        * [.resetEyedraw()](#ED.Drawing+resetEyedraw)
        * [.setScaleForDrawingAndDoodles(level, eventName)](#ED.Drawing+setScaleForDrawingAndDoodles)
        * [.setScaleLevel(level)](#ED.Drawing+setScaleLevel)
        * [.toggleZoom()](#ED.Drawing+toggleZoom)
        * [.setSelectedDoodle(_element, _property)](#ED.Drawing+setSelectedDoodle)
        * [.deleteDoodleOfId()](#ED.Drawing+deleteDoodleOfId)
        * [.lock()](#ED.Drawing+lock)
        * [.unlock()](#ED.Drawing+unlock)
        * [.toggleHelp()](#ED.Drawing+toggleHelp)
        * [.deselectDoodles()](#ED.Drawing+deselectDoodles)
        * [.selectNextDoodle(_value)](#ED.Drawing+selectNextDoodle)
        * [.setDoodleAsSelected(_doodleId)](#ED.Drawing+setDoodleAsSelected)
        * [.selectDoodle(doodle)](#ED.Drawing+selectDoodle)
        * [.isReady()](#ED.Drawing+isReady)
        * [.addDoodle(_className, _parameterDefaults, _parameterBindings)](#ED.Drawing+addDoodle) ⇒ <code>Doodle</code>
        * [.addBindings(_bindingArray)](#ED.Drawing+addBindings)
        * [.addDeleteValues(_deleteValuesArray)](#ED.Drawing+addDeleteValues)
        * [.eventHandler(_type, _doodleId, _className, _elementId)](#ED.Drawing+eventHandler) ⇒ <code>Value</code>
        * [.updateBindings(_doodle)](#ED.Drawing+updateBindings)
        * [.hasDoodleOfClass(_className)](#ED.Drawing+hasDoodleOfClass) ⇒ <code>Bool</code>
        * [.numberOfDoodlesOfClass(_className)](#ED.Drawing+numberOfDoodlesOfClass) ⇒ <code>Int</code>
        * [.firstDoodleOfClass(_className)](#ED.Drawing+firstDoodleOfClass) ⇒ <code>Doodle</code>
        * [.lastDoodleOfClass(_className)](#ED.Drawing+lastDoodleOfClass) ⇒ <code>Doodle</code>
        * [.allDoodlesOfClass(_className)](#ED.Drawing+allDoodlesOfClass) ⇒ <code>Array</code>
        * [.setParameterValueForClass(_parameter, _className, _value)](#ED.Drawing+setParameterValueForClass)
        * [.doodleOfId(Id)](#ED.Drawing+doodleOfId) ⇒ <code>Doodle</code>
        * [.deleteAllDoodles()](#ED.Drawing+deleteAllDoodles)
        * [.deleteDoodlesOfClass(_className)](#ED.Drawing+deleteDoodlesOfClass)
        * [.setParameterForDoodle(_doodle, _parameter, _value)](#ED.Drawing+setParameterForDoodle)
        * [.setParameterForDoodleOfClass(_className, _parameter, _value)](#ED.Drawing+setParameterForDoodleOfClass)
        * [.totalDegreesExtent(_class)](#ED.Drawing+totalDegreesExtent) ⇒ <code>Int</code>
        * [.suppressReports()](#ED.Drawing+suppressReports)
        * [.reportData()](#ED.Drawing+reportData) ⇒ <code>Array</code>
        * [.report()](#ED.Drawing+report) ⇒ <code>String</code>
        * [.diagnosis()](#ED.Drawing+diagnosis) ⇒ <code>Array</code>
        * [.setEye(_eye)](#ED.Drawing+setEye)
        * [.clear()](#ED.Drawing+clear)
        * [.repaint()](#ED.Drawing+repaint)
        * [.innerAngle(_pointA, _pointM, _pointB)](#ED.Drawing+innerAngle) ⇒ <code>Float</code>
        * [.togglePointInLine()](#ED.Drawing+togglePointInLine)
        * [.nextDoodleId()](#ED.Drawing+nextDoodleId) ⇒ <code>Int</code>
        * ["click" (_point)](#ED.Drawing+event_click)
    * [.Report](#ED.Report) : <code>object</code>
        * [.inDetachment(_angle)](#ED.Report+inDetachment) ⇒ <code>Bool</code>
        * [.extent()](#ED.Report+extent) ⇒ <code>Array</code>
        * [.isMacOff()](#ED.Report+isMacOff) ⇒ <code>Bool</code>
    * [.View](#ED.View) : <code>object</code>

<a name="ED.getInstance"></a>

### ED.getInstance
Get eyedraw instance by drawingName.

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.TagCloud"></a>

### ED.TagCloud
**Kind**: static property of [<code>ED</code>](#ED)  
**Properties**

| Name | Description |
| --- | --- |
| Tag[ |  |
| Drawing |  |
| isEditable | Boolean |

<a name="ED.Checker"></a>

### ED.Checker : <code>object</code>
ED.Checker is used to track when eyedraws are "ready" and execute callbacks
when ready. An eyedraw is ready when all doodles have been loaded.

**Kind**: static namespace of [<code>ED</code>](#ED)  
<a name="ED.Controller"></a>

### ED.Controller : <code>object</code>
Namespace for EyeDraw Controller

**Kind**: static namespace of [<code>ED</code>](#ED)  
<a name="ED.Doodle"></a>

### ED.Doodle : <code>object</code>
Doodles are components of drawings which have built in knowledge of what they represent, and how to behave when manipulated;
Doodles are drawn in the 'doodle plane' consisting of 1001 pixel square grid with central origin (ie -500 to 500) and
are rendered in a canvas element using a combination of the affine transform of the host drawing, and the doodle's own transform.

**Kind**: static namespace of [<code>ED</code>](#ED)  

| Param | Type |
| --- | --- |
| _drawing | <code>Drawing</code> | 
| _parameterJSON | <code>Object</code> | 
| _order | <code>Int</code> | 
| linkedDoodleParameters | <code>Object</code> | 

**Properties**

| Name | Type | Description |
| --- | --- | --- |
| drawing | <code>Drawing</code> | Drawing to which this doodle belongs |
| originX | <code>Int</code> | X coordinate of origin in doodle plane |
| originY | <code>Int</code> | Y coordinate of origin in doodle plane |
| radius | <code>Float</code> | of doodle from origin (used for some rotatable doodles that are fixed at origin) |
| apexX | <code>Int</code> | X coordinate of apex in doodle plane |
| apexY | <code>Int</code> | Y coordinate of apex in doodle plane |
| scaleX | <code>Float</code> | Scale of doodle along X axis |
| scaleY | <code>Float</code> | Scale of doodle along Y axis |
| arc | <code>Float</code> | Angle of arc for doodles that extend in a circular fashion |
| rotation | <code>Float</code> | Angle of rotation from 12 o'clock |
| order | <code>Int</code> | Order in which doodle is drawn (0 first ie backmost layer) |
| squiggleArray | <code>Array</code> | Array containing squiggles (freehand drawings) |
| transform | <code>AffineTransform</code> | Affine transform which handles the doodle's position, scale and rotation |
| inverseTransform | <code>AffineTransform</code> | The inverse of transform |
| isLocked | <code>Bool</code> | True if doodle is locked (temporarily unselectable) |
| isSelectable | <code>Bool</code> | True if doodle is non-selectable |
| isShowHighlight | <code>Bool</code> | True if doodle shows a highlight when selected |
| willStaySelected | <code>Bool</code> | True if selection persists on mouseup |
| isDeletable | <code>Bool</code> | True if doodle can be deleted |
| isSaveable | <code>Bool</code> | Flag indicating whether doodle will be included in saved JSON string |
| isOrientated | <code>Bool</code> | True if doodle should always point to the centre (default = false) |
| isScaleable | <code>Bool</code> | True if doodle can be scaled. If false, doodle increases its arc angle |
| isSqueezable | <code>Bool</code> | True if scaleX and scaleY can be independently modifed (ie no fixed aspect ratio) |
| isMoveable | <code>Bool</code> | True if doodle can be moved. When combined with isOrientated allows automatic rotation. |
| isRotatable | <code>Bool</code> | True if doodle can be rotated |
| isDrawable | <code>Bool</code> | True if doodle accepts freehand drawings |
| isUnique | <code>Bool</code> | True if only one doodle of this class allowed in a drawing |
| isArcSymmetrical | <code>Bool</code> | True if changing arc does not change rotation |
| addAtBack | <code>Bool</code> | True if new doodles are added to the back of the drawing (ie first in array) |
| isPointInLine | <code>Bool</code> | True if centre of all doodles with this property should be connected by a line segment |
| snapToGrid | <code>Bool</code> | True if doodle should snap to a grid in doodle plane |
| snapToQuadrant | <code>Bool</code> | True if doodle should snap to a specific position in quadrant (defined in subclass) |
| snapToPoints | <code>Bool</code> | True if doodle should snap to one of a set of specific points |
| snapToAngles | <code>Bool</code> | True if doodle should snap to one of a set of specific rotation values |
| pointsArray | <code>Array</code> | Array of points to snap to |
| anglesArray | <code>Array</code> | Array of angles to snap to |
| willReport | <code>Bool</code> | True if doodle responds to a report request (can be used to suppress reports when not needed) |
| willSync | <code>Bool</code> | Flag used to indicate whether doodle will synchronise with another doodle |
| radius | <code>Float</code> | Distance from centre of doodle space, calculated for doodles with isRotable true |
| isSelected | <code>Bool</code> | True if doodle is currently selected |
| isBeingDragged | <code>Bool</code> | Flag indicating doodle is being dragged |
| draggingHandleIndex | <code>Int</code> | index of handle being dragged |
| draggingHandleRing | <code>Range</code> | Inner or outer ring of dragging handle |
| isClicked | <code>Bool</code> | Hit test flag |
| drawFunctionMode | <code>Enum</code> | Mode for boundary path |
| isFilled | <code>Bool</code> | True if boundary path is filled as well as stroked |
| showsToolTip | <code>Bool</code> | Shows a tooltip if true |
| frameCounter | <code>Int</code> | Keeps track of how many animation frames have been drawn |
| handleArray | <code>Array</code> | Array containing handles to be rendered |
| leftExtremity | <code>Point</code> | Point at left most extremity of doodle (used to calculate arc) |
| rightExtremity | <code>Point</code> | Point at right most extremity of doodle (used to calculate arc) |
| gridSpacing | <code>Int</code> | Separation of grid elements |
| gridDisplacementX | <code>Int</code> | Displacement of grid matrix from origin along x axis |
| gridDisplacementY | <code>Int</code> | Displacement of grid matrix from origin along y axis |
| version | <code>Float</code> | Version of doodle |


* [.Doodle](#ED.Doodle) : <code>object</code>
    * [.parseObjectString(_string, _type)](#ED.Doodle+parseObjectString)
    * [.setHandles()](#ED.Doodle+setHandles)
    * [.setPropertyDefaults()](#ED.Doodle+setPropertyDefaults)
    * [.setParameterDefaults()](#ED.Doodle+setParameterDefaults)
    * [.position()](#ED.Doodle+position)
    * [.willDelete()](#ED.Doodle+willDelete) ⇒ <code>Bool</code>
    * [.move(_x, _y)](#ED.Doodle+move)
    * [.orientation()](#ED.Doodle+orientation) ⇒ <code>Float</code>
    * [.draw(_point)](#ED.Doodle+draw)
    * [.drawHandles(_point)](#ED.Doodle+drawHandles)
    * [.drawBoundary(_point)](#ED.Doodle+drawBoundary)
    * [.drawHighlightExtras()](#ED.Doodle+drawHighlightExtras)
    * [.setDisplayOfParameterControls(_flag)](#ED.Doodle+setDisplayOfParameterControls)
    * [.groupDescription()](#ED.Doodle+groupDescription) ⇒ <code>String</code>
    * [.description()](#ED.Doodle+description) ⇒ <code>String</code>
    * [.groupDescriptionEnd()](#ED.Doodle+groupDescriptionEnd) ⇒ <code>String</code>
    * [.snomedCode()](#ED.Doodle+snomedCode) ⇒ <code>Int</code>
    * [.diagnosticHierarchy()](#ED.Doodle+diagnosticHierarchy) ⇒ <code>Int</code>
    * [.snomedCodes()](#ED.Doodle+snomedCodes) ⇒ <code>Array</code>
    * [.dependentParameterValues(_parameter)](#ED.Doodle+dependentParameterValues) ⇒ <code>Array</code>
    * [.updateDependentParameters(_parameter, _updateBindings)](#ED.Doodle+updateDependentParameters)
    * [.validateParameter(_parameter, _value, _trim)](#ED.Doodle+validateParameter) ⇒ <code>Array</code>
    * [.parameterControlElementId(_parameter)](#ED.Doodle+parameterControlElementId) ⇒ <code>String</code>
    * [.onSelection()](#ED.Doodle+onSelection)
    * [.onDeselection()](#ED.Doodle+onDeselection)
    * [.getControlElements()](#ED.Doodle+getControlElements) ⇒ <code>Array</code>
    * [.addControlBindings()](#ED.Doodle+addControlBindings)
    * [.showControlValidationMsg(_parameter, _valid)](#ED.Doodle+showControlValidationMsg)
    * [.showDoodleControls(controlDiv)](#ED.Doodle+showDoodleControls)
    * [.removeDoodleControls(controlDiv)](#ED.Doodle+removeDoodleControls)
    * [.parameterElement(_parameter)](#ED.Doodle+parameterElement) ⇒ <code>String</code>
    * [.setParameterWithAnimation(_parameter, _value, _updateBindings)](#ED.Doodle+setParameterWithAnimation)
    * [.setSimpleParameter(_parameter, _value)](#ED.Doodle+setSimpleParameter)
    * [.setParameterFromString(_parameter, _value, _updateBindings)](#ED.Doodle+setParameterFromString)
    * [.setOriginWithDisplacements(_first, _next)](#ED.Doodle+setOriginWithDisplacements)
    * [.setOriginWithRotations(_radius, _first, _next)](#ED.Doodle+setOriginWithRotations)
    * [.setRotationWithDisplacements(_first, _next)](#ED.Doodle+setRotationWithDisplacements)
    * [.deselect()](#ED.Doodle+deselect)
    * [.getParameter(_parameter)](#ED.Doodle+getParameter) ⇒ <code>String</code>
    * [.increment(_parameter, _value, _updateBindings)](#ED.Doodle+increment)
    * [.addBinding(_parameter, _fieldParameters)](#ED.Doodle+addBinding)
    * [.removeBinding(_parameter)](#ED.Doodle+removeBinding)
    * [.clockHour(_Offset)](#ED.Doodle+clockHour) ⇒ <code>Int</code>
    * [.quadrant()](#ED.Doodle+quadrant) ⇒ <code>String</code>
    * [.degrees()](#ED.Doodle+degrees) ⇒ <code>Int</code>
    * [.clockHourExtent()](#ED.Doodle+clockHourExtent) ⇒ <code>Int</code>
    * [.degreesExtent()](#ED.Doodle+degreesExtent) ⇒ <code>Int</code>
    * [.locationRelativeToDisc()](#ED.Doodle+locationRelativeToDisc) ⇒ <code>String</code>
    * [.locationRelativeToFovea()](#ED.Doodle+locationRelativeToFovea) ⇒ <code>String</code>
    * [.addSquiggle()](#ED.Doodle+addSquiggle)
    * [.addPointToSquiggle(_point)](#ED.Doodle+addPointToSquiggle)
    * [.completeSquiggle()](#ED.Doodle+completeSquiggle)
    * [.calculateArc()](#ED.Doodle+calculateArc) ⇒
    * [.nearestPointTo(_point)](#ED.Doodle+nearestPointTo) ⇒ <code>ED.Point</code>
    * [.nearestAngleTo(_angle)](#ED.Doodle+nearestAngleTo) ⇒ <code>Float</code>
    * [.nearestArcTo(_arc)](#ED.Doodle+nearestArcTo) ⇒ <code>Float</code>
    * [.json()](#ED.Doodle+json) ⇒ <code>String</code>
    * [.drawSpot(_ctx, _x, _y, _r, _colour)](#ED.Doodle+drawSpot)
    * [.drawCircle(_ctx, _x, _y, _r, _fillColour, _lineWidth, _strokeColour)](#ED.Doodle+drawCircle)
    * [.drawLine(_ctx, _x1, _y1, _x2, _y2, _w, _colour)](#ED.Doodle+drawLine)
    * [.drawLaserSpot(_ctx, _x, _y)](#ED.Doodle+drawLaserSpot)
    * [.drawNFLHaem(_ctx, _x, _y)](#ED.Doodle+drawNFLHaem)
    * [.addEllipseToPath(_ctx, _x, _y, _w, _h)](#ED.Doodle+addEllipseToPath)
    * [.xForY(_r, _y)](#ED.Doodle+xForY) ⇒ <code>Float</code>
    * [.setScaleLevel(_level)](#ED.Doodle+setScaleLevel)
    * [.debug()](#ED.Doodle+debug)

<a name="ED.Doodle+parseObjectString"></a>

#### doodle.parseObjectString(_string, _type)
Parses JSON string to reconstitute parameters which are entries in this.parameterObjectTypeArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _string | <code>String</code> | String containing object from JSON string |
| _type | <code>String</code> | Type of object |

<a name="ED.Doodle+setHandles"></a>

#### doodle.setHandles()
Sets default handle attributes (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+setPropertyDefaults"></a>

#### doodle.setPropertyDefaults()
Sets default properties (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+setParameterDefaults"></a>

#### doodle.setParameterDefaults()
Sets default parameters (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+position"></a>

#### doodle.position()
Sets position in array relative to other relevant doodles (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+willDelete"></a>

#### doodle.willDelete() ⇒ <code>Bool</code>
Called on attempt to delete doodle, and returns permission (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Bool</code> - True if OK to delete  
<a name="ED.Doodle+move"></a>

#### doodle.move(_x, _y)
Moves doodle and adjusts rotation as appropriate

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _x | <code>Float</code> | Distance to move along x axis in doodle plane |
| _y | <code>Float</code> | Distance to move along y axis in doodle plane |

<a name="ED.Doodle+orientation"></a>

#### doodle.orientation() ⇒ <code>Float</code>
Calculates orientation based on x and y coordinates of doodle

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Float</code> - Orientation in radians  
<a name="ED.Doodle+draw"></a>

#### doodle.draw(_point)
Draws doodle or performs a hit test if a Point parameter is passed

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | Optional point in canvas plane, passed if performing hit test |

<a name="ED.Doodle+drawHandles"></a>

#### doodle.drawHandles(_point)
Draws selection handles and sets dragging mode which is determined by which handle and part of handle is selected
Function either performs a hit test or draws the handles depending on whether a valid Point object is passed

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | Optional point in canvas plane, passed if performing hit test |

<a name="ED.Doodle+drawBoundary"></a>

#### doodle.drawBoundary(_point)
Draws the boundary path or performs a hit test if a Point parameter is passed

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | Optional point in canvas plane, passed if performing hit test |

<a name="ED.Doodle+drawHighlightExtras"></a>

#### doodle.drawHighlightExtras()
Draws extra items if the doodle is highlighted

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+setDisplayOfParameterControls"></a>

#### doodle.setDisplayOfParameterControls(_flag)
Shows doodle parameter controls. Doodle must set display:true in parameterValidationArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _flag | <code>Bool</code> | Flag determining whether display is shown or not shown |

<a name="ED.Doodle+groupDescription"></a>

#### doodle.groupDescription() ⇒ <code>String</code>
Returns a String which, if not empty, determines the root descriptions of multiple instances of the doodle

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Group description  
<a name="ED.Doodle+description"></a>

#### doodle.description() ⇒ <code>String</code>
Returns a string containing a text description of the doodle (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Description of doodle  
<a name="ED.Doodle+groupDescriptionEnd"></a>

#### doodle.groupDescriptionEnd() ⇒ <code>String</code>
Returns a String which, if not empty, determines the suffix following a group description

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Group description end  
<a name="ED.Doodle+snomedCode"></a>

#### doodle.snomedCode() ⇒ <code>Int</code>
Returns the SnoMed code of the doodle (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - SnoMed code of entity representated by doodle  
<a name="ED.Doodle+diagnosticHierarchy"></a>

#### doodle.diagnosticHierarchy() ⇒ <code>Int</code>
Returns a number indicating position in a hierarchy of diagnoses from 0 to 9 (highest) (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Position in diagnostic hierarchy  
<a name="ED.Doodle+snomedCodes"></a>

#### doodle.snomedCodes() ⇒ <code>Array</code>
Should be overridden for doodles that can provide multiple SNOMEDs - each should be paired with with a
diagnostic hierarchy value for appropriate ordering.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+dependentParameterValues"></a>

#### doodle.dependentParameterValues(_parameter) ⇒ <code>Array</code>
Calculates values of dependent parameters. This function embodies the relationship between simple and derived parameters
The returned parameters are animated if their 'animate' property is set to true

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Array</code> - Associative array of values of dependent parameters  
**Value**: <code>Undefined</code> _value Value of parameter to calculate  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter that has changed |

<a name="ED.Doodle+updateDependentParameters"></a>

#### doodle.updateDependentParameters(_parameter, _updateBindings)
Updates dependent parameters

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter for which dependent parameters will be updated |
| _updateBindings | <code>Boolean</code> | Update the doodle form control bindings? |

<a name="ED.Doodle+validateParameter"></a>

#### doodle.validateParameter(_parameter, _value, _trim) ⇒ <code>Array</code>
Validates the value of a parameter, and returns it in appropriate format
If value is invalid, returns a constrained value or the original value
Called by event handlers of HTML elements

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Array</code> - Array containing a bool indicating validity, and the correctly formatted value of the parameter  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| _parameter | <code>String</code> |  | Name of the parameter |
| _value | <code>Undefined</code> |  | Value of the parameter to validate |
| _trim | <code>Boolean</code> | <code>true</code> | Trim the value prior to validation |

<a name="ED.Doodle+parameterControlElementId"></a>

#### doodle.parameterControlElementId(_parameter) ⇒ <code>String</code>
Generates a unique id for a control element bound to a parameter ***TODO*** improve this

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - ID for a control element  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of the parameter |

<a name="ED.Doodle+onSelection"></a>

#### doodle.onSelection()
Runs when doodle is selected by the user

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+onDeselection"></a>

#### doodle.onDeselection()
Runs when doodle is deselected by the user

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+getControlElements"></a>

#### doodle.getControlElements() ⇒ <code>Array</code>
Creates an array of control elements

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Array</code> - The array of elements.  
<a name="ED.Doodle+addControlBindings"></a>

#### doodle.addControlBindings()
Add bindings to the control elements.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+showControlValidationMsg"></a>

#### doodle.showControlValidationMsg(_parameter, _valid)
Show a validation msg for a param that has a bound field control, only if the
associated form elements exist.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Parameter name |
| _valid | <code>Boolean</code> | Is the parameter value valid? |

<a name="ED.Doodle+showDoodleControls"></a>

#### doodle.showDoodleControls(controlDiv)
Generate and append the control elements to the DOM.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| controlDiv | <code>HTMLElement</code> | The container element. |

<a name="ED.Doodle+removeDoodleControls"></a>

#### doodle.removeDoodleControls(controlDiv)
Remove controls elements.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| controlDiv | <code>HTMLElement</code> | The container element. |

<a name="ED.Doodle+parameterElement"></a>

#### doodle.parameterElement(_parameter) ⇒ <code>String</code>
Creates an element for parameter in the doodle control bar

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - _id ID for a control element  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of the parameter |

<a name="ED.Doodle+setParameterWithAnimation"></a>

#### doodle.setParameterWithAnimation(_parameter, _value, _updateBindings)
Attempts to animate a change in value of a parameter

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _value | <code>String</code> | New value of parameter |
| _updateBindings | <code>Boolean</code> | Update the doodle form control bindings? We don't want to update the bindings if the new param values originated from the bound controls. |

<a name="ED.Doodle+setSimpleParameter"></a>

#### doodle.setSimpleParameter(_parameter, _value)
Set the value of a doodle's parameter directly, and triggers a notification

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _value | <code>Undefined</code> | New value of parameter |

<a name="ED.Doodle+setParameterFromString"></a>

#### doodle.setParameterFromString(_parameter, _value, _updateBindings)
Set the value of a doodle's parameter from a string format following validation

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _value | <code>String</code> | New value of parameter |
| _updateBindings | <code>Boolean</code> | Update form element bindings? |

<a name="ED.Doodle+setOriginWithDisplacements"></a>

#### doodle.setOriginWithDisplacements(_first, _next)
Set the value of a doodle's origin to avoid overlapping other doodles

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _first | <code>String</code> | Displacement of first doodle |
| _next | <code>String</code> | Displacement of subsequent doodles |

<a name="ED.Doodle+setOriginWithRotations"></a>

#### doodle.setOriginWithRotations(_radius, _first, _next)
Set the value of a doodle's origin as if rotating

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _radius | <code>Int</code> | The radius of rotation |
| _first | <code>Int</code> | Rotation in degrees of first doodle anticlockwise right eye, clockwise left eye |
| _next | <code>Int</code> | Additional rotation of subsequent doodles |

<a name="ED.Doodle+setRotationWithDisplacements"></a>

#### doodle.setRotationWithDisplacements(_first, _next)
Set the value of a doodle's rotation to avoid overlapping other doodles

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _first | <code>int</code> | Rotation in degrees of first doodle anticlockwise right eye, clockwise left eye |
| _next | <code>int</code> | Additional rotation of subsequent doodles |

<a name="ED.Doodle+deselect"></a>

#### doodle.deselect()
Deselects doodle

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+getParameter"></a>

#### doodle.getParameter(_parameter) ⇒ <code>String</code>
Returns parameter values in validated string format

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Value of parameter  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |

<a name="ED.Doodle+increment"></a>

#### doodle.increment(_parameter, _value, _updateBindings)
Uses a timeout to call itself and produce the animation

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _value | <code>String</code> | New value of parameter |
| _updateBindings | <code>Boolean</code> | Update the doodle form control bindings? |

<a name="ED.Doodle+addBinding"></a>

#### doodle.addBinding(_parameter, _fieldParameters)
Adds a binding to the doodle. Only derived parameters can be bound

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter to be bound |
| _fieldParameters | <code>String</code> | Details of bound HTML element |

<a name="ED.Doodle+removeBinding"></a>

#### doodle.removeBinding(_parameter)
Removes a binding from a doodle

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter whosse binding is to be removed |

<a name="ED.Doodle+clockHour"></a>

#### doodle.clockHour(_Offset) ⇒ <code>Int</code>
Returns the roation converted to clock hours

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Clock hour from 1 to 12  

| Param | Type | Description |
| --- | --- | --- |
| _Offset | <code>Int</code> | Optional integer offset (1 to 11) |

<a name="ED.Doodle+quadrant"></a>

#### doodle.quadrant() ⇒ <code>String</code>
Returns the quadrant of a doodle based on origin coordinates

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Description of quadrant  
<a name="ED.Doodle+degrees"></a>

#### doodle.degrees() ⇒ <code>Int</code>
Returns the rotation converted to degrees

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Degrees from 0 to 360  
<a name="ED.Doodle+clockHourExtent"></a>

#### doodle.clockHourExtent() ⇒ <code>Int</code>
Returns the extent converted to clock hours

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Clock hour from 1 to 12  
<a name="ED.Doodle+degreesExtent"></a>

#### doodle.degreesExtent() ⇒ <code>Int</code>
Returns the extent converted to degrees

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Extent 0 to 360 degrees  
<a name="ED.Doodle+locationRelativeToDisc"></a>

#### doodle.locationRelativeToDisc() ⇒ <code>String</code>
Returns the location relative to the disc

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Text description of location  
<a name="ED.Doodle+locationRelativeToFovea"></a>

#### doodle.locationRelativeToFovea() ⇒ <code>String</code>
Returns the location relative to the fovea

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Text description of location  
<a name="ED.Doodle+addSquiggle"></a>

#### doodle.addSquiggle()
Adds a new squiggle to the doodle's squiggle array

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+addPointToSquiggle"></a>

#### doodle.addPointToSquiggle(_point)
Adds a point to the active squiggle (the last in the squiggle array)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | The point in the doodle plane to be added |

<a name="ED.Doodle+completeSquiggle"></a>

#### doodle.completeSquiggle()
Complete the active squiggle (last in the array)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+calculateArc"></a>

#### doodle.calculateArc() ⇒
Calculates arc for doodles without a natural arc value

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: Arc value in radians  
<a name="ED.Doodle+nearestPointTo"></a>

#### doodle.nearestPointTo(_point) ⇒ <code>ED.Point</code>
Finds the nearest point in the doodle pointsArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>ED.Point</code> - The nearest point  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>ED.Point</code> | The point to test |

<a name="ED.Doodle+nearestAngleTo"></a>

#### doodle.nearestAngleTo(_angle) ⇒ <code>Float</code>
Finds the nearest angle in the doodle anglesArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Float</code> - The nearest angle  

| Param | Type | Description |
| --- | --- | --- |
| _angle | <code>Float</code> | The angle to test |

<a name="ED.Doodle+nearestArcTo"></a>

#### doodle.nearestArcTo(_arc) ⇒ <code>Float</code>
Finds the nearest arc in the doodle arcArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Float</code> - The nearest angle  

| Param | Type | Description |
| --- | --- | --- |
| _arc | <code>Float</code> | The angle to test |

<a name="ED.Doodle+json"></a>

#### doodle.json() ⇒ <code>String</code>
Returns a doodle in JSON format

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - A JSON encoded string representing the variable properties of the doodle  
<a name="ED.Doodle+drawSpot"></a>

#### doodle.drawSpot(_ctx, _x, _y, _r, _colour)
Draws a circular spot with given parameters

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |
| _r | <code>Float</code> | Radius |
| _colour | <code>String</code> | String containing colour |

<a name="ED.Doodle+drawCircle"></a>

#### doodle.drawCircle(_ctx, _x, _y, _r, _fillColour, _lineWidth, _strokeColour)
Draws a circle with given parameters

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |
| _r | <code>Float</code> | Radius |
| _fillColour | <code>String</code> | String containing fill colour |
| _lineWidth | <code>Int</code> | Line width in pixels |
| _strokeColour | <code>String</code> | String containing stroke colour |

<a name="ED.Doodle+drawLine"></a>

#### doodle.drawLine(_ctx, _x1, _y1, _x2, _y2, _w, _colour)
Draws a line with given parameters

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x1 | <code>Float</code> | X-coordinate of origin |
| _y1 | <code>Float</code> | Y-coordinate of origin |
| _x2 | <code>Float</code> | X-coordinate of origin |
| _y2 | <code>Float</code> | Y-coordinate of origin |
| _w | <code>Float</code> | Width of line |
| _colour | <code>String</code> | String containing colour |

<a name="ED.Doodle+drawLaserSpot"></a>

#### doodle.drawLaserSpot(_ctx, _x, _y)
Draws a laser spot

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |

<a name="ED.Doodle+drawNFLHaem"></a>

#### doodle.drawNFLHaem(_ctx, _x, _y)
Draws a haemorrhage orientated to be parallel to nerve fibre layer

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |

<a name="ED.Doodle+addEllipseToPath"></a>

#### doodle.addEllipseToPath(_ctx, _x, _y, _w, _h)
Adds an ellipse to a path

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |
| _w | <code>Float</code> | Width |
| _h | <code>Float</code> | Height |

<a name="ED.Doodle+xForY"></a>

#### doodle.xForY(_r, _y) ⇒ <code>Float</code>
Returns the x coordinate of a point given its y and the radius

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Float</code> - x coordinate of point  

| Param | Type | Description |
| --- | --- | --- |
| _r | <code>Float</code> | Radius to point |
| _y | <code>Float</code> | y coordinate of point |

<a name="ED.Doodle+setScaleLevel"></a>

#### doodle.setScaleLevel(_level)
Set the scale level.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _level | <code>Number</code> | The scaling level. |

<a name="ED.Doodle+debug"></a>

#### doodle.debug()
Outputs doodle information to the console

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Drawing"></a>

### ED.Drawing : <code>object</code>
A Drawing consists of one canvas element displaying one or more doodles;
Doodles are drawn in the 'doodle plane' consisting of a (nominal) 1001 pixel square grid -500 to 500) with central origin, and negative Y upwards
Affine transforms are used to convert points in the doodle plane to the canvas plane, the plane of the canvas element;
Each doodle contains additional transforms to handle individual position, rotation, and scale.

**Kind**: static namespace of [<code>ED</code>](#ED)  

| Param | Type | Description |
| --- | --- | --- |
| _canvas | <code>Canvas</code> | Canvas element |
| _eye | <code>Eye</code> | Right or left eye |
| _idSuffix | <code>String</code> | String suffix to identify HTML elements related to this drawing |
| _isEditable | <code>Bool</code> | Flag indicating whether canvas is editable or not |
| _options | <code>Array</code> | Associative array of optional parameters |

**Properties**

| Name | Type | Description |
| --- | --- | --- |
| canvas | <code>Canvas</code> | A canvas element used to edit and display the drawing |
| eye | <code>Eye</code> | Right or left eye (some doodles display differently according to side) |
| isEditable | <code>Bool</code> | Flag indicating whether canvas is editable or not |
| context | <code>Context</code> | The 2d context of the canvas element |
| doodleArray | <code>Array</code> | Array of doodles in the drawing |
| transform | <code>AffineTransform</code> | Transform converts doodle plane -> canvas plane |
| inverseTransform | <code>AffineTransform</code> | Inverse transform converts canvas plane -> doodle plane |
| selectedDoodle | <code>Doodle</code> | The currently selected doodle, null if no selection |
| mouseIsDown | <code>Bool</code> | Flag indicating whether mouse is down in canvas |
| mode | <code>Mode</code> | The current mouse dragging mode |
| lastMousePosition | <code>Point</code> | Last position of mouse in canvas coordinates |
| image | <code>Image</code> | Optional background image |
| doubleClickMilliSeconds | <code>Int</code> | Duration of double click |
| newPointOnClick | <code>Bool</code> | Flag indicating whether a mouse click will create a new PointInLine doodle |
| completeLine | <code>Bool</code> | Flag indicating whether to draw an additional line to the first PointInLine doodle |
| scale | <code>Float</code> | Scaling of transformation from canvas to doodle planes, preserving aspect ratio and maximising doodle plnae |
| globalScaleFactor | <code>Float</code> | Factor used to scale all added doodles to this drawing, defaults to 1 |
| scrollValue | <code>Int</code> | Current value of scrollFactor |
| lastDoodleId | <code>Int</code> | id of last doodle to be added |
| isActive | <code>Bool</code> | Flag indicating that the mouse is interacting with the drawing |
| isNew | <code>Bool</code> | Flag indicating that the drawing is new (false after doodles loaded from an input string) |
| isReady | <code>Bool</code> | Flag indicating that the drawing has finished loading (set by widget controller) |
| showDoodleControls | <code>Bool</code> | Flag indicating whether doodles should display controls when selected |
| scaleOn | <code>Float</code> | Options for setting scale to either width or height |


* [.Drawing](#ED.Drawing) : <code>object</code>
    * [.init()](#ED.Drawing+init)
    * [.replaceWithImage()](#ED.Drawing+replaceWithImage)
    * [.replaceWithBGImage(class_list, remove_ed_container)](#ED.Drawing+replaceWithBGImage)
    * [.preLoadImagesFrom(Relative)](#ED.Drawing+preLoadImagesFrom)
    * [.checkAllLoaded()](#ED.Drawing+checkAllLoaded)
    * [.registerForNotifications(_object, _methodName, _notificationList)](#ED.Drawing+registerForNotifications)
    * [.unRegisterForNotifications(_object)](#ED.Drawing+unRegisterForNotifications)
    * [.notify(_eventName, _object)](#ED.Drawing+notify)
    * [.loadDoodles(_id)](#ED.Drawing+loadDoodles)
    * [.load(_doodleSet)](#ED.Drawing+load)
    * [.save()](#ED.Drawing+save) ⇒ <code>String</code>
    * [.json()](#ED.Drawing+json) ⇒ <code>String</code>
    * [.drawAllDoodles()](#ED.Drawing+drawAllDoodles)
    * [.mouseover(_point)](#ED.Drawing+mouseover)
    * [.moveToFront()](#ED.Drawing+moveToFront)
    * [.moveToBack()](#ED.Drawing+moveToBack)
    * [.moveNextTo(_doodle, _className, _inFront)](#ED.Drawing+moveNextTo)
    * [.flipVer()](#ED.Drawing+flipVer)
    * [.flipHor()](#ED.Drawing+flipHor)
    * [.deleteDoodle(The)](#ED.Drawing+deleteDoodle)
    * [.deleteSelectedDoodle()](#ED.Drawing+deleteSelectedDoodle)
    * [.resetEyedraw()](#ED.Drawing+resetEyedraw)
    * [.setScaleForDrawingAndDoodles(level, eventName)](#ED.Drawing+setScaleForDrawingAndDoodles)
    * [.setScaleLevel(level)](#ED.Drawing+setScaleLevel)
    * [.toggleZoom()](#ED.Drawing+toggleZoom)
    * [.setSelectedDoodle(_element, _property)](#ED.Drawing+setSelectedDoodle)
    * [.deleteDoodleOfId()](#ED.Drawing+deleteDoodleOfId)
    * [.lock()](#ED.Drawing+lock)
    * [.unlock()](#ED.Drawing+unlock)
    * [.toggleHelp()](#ED.Drawing+toggleHelp)
    * [.deselectDoodles()](#ED.Drawing+deselectDoodles)
    * [.selectNextDoodle(_value)](#ED.Drawing+selectNextDoodle)
    * [.setDoodleAsSelected(_doodleId)](#ED.Drawing+setDoodleAsSelected)
    * [.selectDoodle(doodle)](#ED.Drawing+selectDoodle)
    * [.isReady()](#ED.Drawing+isReady)
    * [.addDoodle(_className, _parameterDefaults, _parameterBindings)](#ED.Drawing+addDoodle) ⇒ <code>Doodle</code>
    * [.addBindings(_bindingArray)](#ED.Drawing+addBindings)
    * [.addDeleteValues(_deleteValuesArray)](#ED.Drawing+addDeleteValues)
    * [.eventHandler(_type, _doodleId, _className, _elementId)](#ED.Drawing+eventHandler) ⇒ <code>Value</code>
    * [.updateBindings(_doodle)](#ED.Drawing+updateBindings)
    * [.hasDoodleOfClass(_className)](#ED.Drawing+hasDoodleOfClass) ⇒ <code>Bool</code>
    * [.numberOfDoodlesOfClass(_className)](#ED.Drawing+numberOfDoodlesOfClass) ⇒ <code>Int</code>
    * [.firstDoodleOfClass(_className)](#ED.Drawing+firstDoodleOfClass) ⇒ <code>Doodle</code>
    * [.lastDoodleOfClass(_className)](#ED.Drawing+lastDoodleOfClass) ⇒ <code>Doodle</code>
    * [.allDoodlesOfClass(_className)](#ED.Drawing+allDoodlesOfClass) ⇒ <code>Array</code>
    * [.setParameterValueForClass(_parameter, _className, _value)](#ED.Drawing+setParameterValueForClass)
    * [.doodleOfId(Id)](#ED.Drawing+doodleOfId) ⇒ <code>Doodle</code>
    * [.deleteAllDoodles()](#ED.Drawing+deleteAllDoodles)
    * [.deleteDoodlesOfClass(_className)](#ED.Drawing+deleteDoodlesOfClass)
    * [.setParameterForDoodle(_doodle, _parameter, _value)](#ED.Drawing+setParameterForDoodle)
    * [.setParameterForDoodleOfClass(_className, _parameter, _value)](#ED.Drawing+setParameterForDoodleOfClass)
    * [.totalDegreesExtent(_class)](#ED.Drawing+totalDegreesExtent) ⇒ <code>Int</code>
    * [.suppressReports()](#ED.Drawing+suppressReports)
    * [.reportData()](#ED.Drawing+reportData) ⇒ <code>Array</code>
    * [.report()](#ED.Drawing+report) ⇒ <code>String</code>
    * [.diagnosis()](#ED.Drawing+diagnosis) ⇒ <code>Array</code>
    * [.setEye(_eye)](#ED.Drawing+setEye)
    * [.clear()](#ED.Drawing+clear)
    * [.repaint()](#ED.Drawing+repaint)
    * [.innerAngle(_pointA, _pointM, _pointB)](#ED.Drawing+innerAngle) ⇒ <code>Float</code>
    * [.togglePointInLine()](#ED.Drawing+togglePointInLine)
    * [.nextDoodleId()](#ED.Drawing+nextDoodleId) ⇒ <code>Int</code>
    * ["click" (_point)](#ED.Drawing+event_click)

<a name="ED.Drawing+init"></a>

#### drawing.init()
Carries out initialisation of drawing (called after a controller has been instantiated to ensure notification)

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+replaceWithImage"></a>

#### drawing.replaceWithImage()
Replaces the canvas element inline with a PNG image, useful for printing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+replaceWithBGImage"></a>

#### drawing.replaceWithBGImage(class_list, remove_ed_container)
Replaces the Eyedraw canvas inline with a div containing a background image. This can be used to create a static image that
can dynamically scale with the generated container.

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| class_list | <code>String</code> | String of CSS classes to append to the container. |
| remove_ed_container | <code>boolean</code> | true if the Eyedraw container needs to be removed after generating the div container; otherwise false. |

<a name="ED.Drawing+preLoadImagesFrom"></a>

#### drawing.preLoadImagesFrom(Relative)
Preloads image files

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| Relative | <code>String</code> | path to directory where images are stored |

<a name="ED.Drawing+checkAllLoaded"></a>

#### drawing.checkAllLoaded()
Checks all images are loaded then sends a notification

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+registerForNotifications"></a>

#### drawing.registerForNotifications(_object, _methodName, _notificationList)
Registers an object to receive notifications

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _object | <code>Object</code> | The object requesting notification |
| _methodName | <code>String</code> | The method in the receiving object which is called for a notification. Defaults to 'notificationHandler' |
| _notificationList | <code>Array</code> | Array of strings listing the notifications the object is interested in. If empty, receives all. |

<a name="ED.Drawing+unRegisterForNotifications"></a>

#### drawing.unRegisterForNotifications(_object)
Unregisters an object for notifications	***TODO*** Need method of identifying objects for this to work

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _object | <code>object</code> | The object requesting notification |

<a name="ED.Drawing+notify"></a>

#### drawing.notify(_eventName, _object)
Send notifications to all registered objects

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _eventName | <code>String</code> | Name of event |
| _object | <code>Object</code> | An optional object which may accompany an event containing additional information |

<a name="ED.Drawing+loadDoodles"></a>

#### drawing.loadDoodles(_id)
Loads doodles from an HTML element

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _id | <code>string</code> | Id of HTML input element containing JSON data |

<a name="ED.Drawing+load"></a>

#### drawing.load(_doodleSet)
Loads doodles from passed set in JSON format into doodleArray

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodleSet | <code>Set</code> | Set of doodles from server |

<a name="ED.Drawing+save"></a>

#### drawing.save() ⇒ <code>String</code>
Creates string containing drawing data in JSON format with surrounding square brackets

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>String</code> - Serialized data in JSON format with surrounding square brackets  
<a name="ED.Drawing+json"></a>

#### drawing.json() ⇒ <code>String</code>
Creates string containing drawing data in JSON format

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>String</code> - Serialized data in JSON format  
<a name="ED.Drawing+drawAllDoodles"></a>

#### drawing.drawAllDoodles()
Draws all doodles for this drawing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+mouseover"></a>

#### drawing.mouseover(_point)
Responds to mouse out event in canvas, stopping dragging operation

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | coordinates of mouse in canvas plane |

<a name="ED.Drawing+moveToFront"></a>

#### drawing.moveToFront()
Moves selected doodle to front

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+moveToBack"></a>

#### drawing.moveToBack()
Moves selected doodle to back

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+moveNextTo"></a>

#### drawing.moveNextTo(_doodle, _className, _inFront)
Moves a doodle next to the first doodle of the passed class name

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodle | <code>Doodle</code> | The doodle to move |
| _className | <code>String</code> | Classname of doodle to move next to |
| _inFront | <code>Bool</code> | True if doodle placed in front, otherwise behind |

<a name="ED.Drawing+flipVer"></a>

#### drawing.flipVer()
Flips the doodle around a vertical axis

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+flipHor"></a>

#### drawing.flipHor()
Flips the doodle around a horizontal axis

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+deleteDoodle"></a>

#### drawing.deleteDoodle(The)
Deletes a doodle

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| The | <code>Doodle</code> | doodle to be deleted |

<a name="ED.Drawing+deleteSelectedDoodle"></a>

#### drawing.deleteSelectedDoodle()
Deletes currently selected doodle

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+resetEyedraw"></a>

#### drawing.resetEyedraw()
Resets the eyedraw canvas completely including any related form inputs

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+setScaleForDrawingAndDoodles"></a>

#### drawing.setScaleForDrawingAndDoodles(level, eventName)
Set the scale level for drawing and all doodles

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| level | <code>Number</code> | Scale level. |
| eventName | <code>String</code> | Event name to notify. |

<a name="ED.Drawing+setScaleLevel"></a>

#### drawing.setScaleLevel(level)
This should be called only once the drawing is ready.

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| level | <code>Number</code> | [description] |

<a name="ED.Drawing+toggleZoom"></a>

#### drawing.toggleZoom()
Toggles the scale level of the drawing.
We're only supporting two zoom levels: "in" and "out".

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+setSelectedDoodle"></a>

#### drawing.setSelectedDoodle(_element, _property)
Sets a property on currently selected doodle NB currently only supports boolean properties

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _element | <code>Object</code> | An HTML element which called this function |
| _property | <code>String</code> | The name of the property to switch |

<a name="ED.Drawing+deleteDoodleOfId"></a>

#### drawing.deleteDoodleOfId()
Deletes doodle with selected id

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+lock"></a>

#### drawing.lock()
Locks selected doodle

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+unlock"></a>

#### drawing.unlock()
Unlocks all doodles

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+toggleHelp"></a>

#### drawing.toggleHelp()
Toggle doodle help text

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+deselectDoodles"></a>

#### drawing.deselectDoodles()
Deselect any selected doodles

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+selectNextDoodle"></a>

#### drawing.selectNextDoodle(_value)
Use scroll to select next doodle in array (From an idea of Adrian Duke)

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _value | <code>Int</code> | Value of scroll wheel |

<a name="ED.Drawing+setDoodleAsSelected"></a>

#### drawing.setDoodleAsSelected(_doodleId)
Sets a doodle as selected

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodleId | <code>Int</code> | Value of scroll wheel |

<a name="ED.Drawing+selectDoodle"></a>

#### drawing.selectDoodle(doodle)
Mark a doodle as selected

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type |
| --- | --- |
| doodle | [<code>Doodle</code>](#ED.Doodle) | 

<a name="ED.Drawing+isReady"></a>

#### drawing.isReady()
Marks the doodle as 'unmodified' so we can catch an event when it gets modified by the user

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+addDoodle"></a>

#### drawing.addDoodle(_className, _parameterDefaults, _parameterBindings) ⇒ <code>Doodle</code>
Adds a doodle to the array

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Doodle</code> - The newly added doodle  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Class name of doodle |
| _parameterDefaults | <code>Array</code> | Array of key value pairs containing default values or parameters |
| _parameterBindings | <code>Array</code> | Array of key value pairs. Key is element id, value is parameter to bind to |

<a name="ED.Drawing+addBindings"></a>

#### drawing.addBindings(_bindingArray)
Takes array of bindings, and adds them to the corresponding doodles. Adds an event listener to create a doodle if it does not exist

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _bindingArray | <code>Array</code> | Associative array. Key is className, and each value is an array with key: parameter name, value: elementId |

<a name="ED.Drawing+addDeleteValues"></a>

#### drawing.addDeleteValues(_deleteValuesArray)
Takes an array of key value pairs and adds them to the boundElementDeleteValueArray

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _deleteValuesArray | <code>Array</code> | Associative array. Key is elementId, and value the value corresponding to an absent doodle |

<a name="ED.Drawing+eventHandler"></a>

#### drawing.eventHandler(_type, _doodleId, _className, _elementId) ⇒ <code>Value</code>
Called by events attached to HTML elements such as <input>

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Value</code> - The current value of the element  

| Param | Type | Description |
| --- | --- | --- |
| _type | <code>String</code> | Type of event, only onchange is currently implemented |
| _doodleId | <code>Int</code> | The id of the doodle containing the binding |
| _className | <code>String</code> | The class name of the doodle containing the binding (for recreation if deleted) |
| _elementId | <code>String</code> | The id attribute of the element |

<a name="ED.Drawing+updateBindings"></a>

#### drawing.updateBindings(_doodle)
Updates value of bound elements to the selected doodle. Called by methods which change parameter values

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodle | [<code>Doodle</code>](#ED.Doodle) | Optional doodle object to update drawings without a selected doodle |

<a name="ED.Drawing+hasDoodleOfClass"></a>

#### drawing.hasDoodleOfClass(_className) ⇒ <code>Bool</code>
Test if doodle of a class exists in drawing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Bool</code> - True is a doodle of the class exists, otherwise false  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+numberOfDoodlesOfClass"></a>

#### drawing.numberOfDoodlesOfClass(_className) ⇒ <code>Int</code>
Counts number of doodles of passed class

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Int</code> - Number of doodles of the class  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+firstDoodleOfClass"></a>

#### drawing.firstDoodleOfClass(_className) ⇒ <code>Doodle</code>
Returns first doodle of the passed className, or false if does not exist

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Doodle</code> - The first doodle of the passed className  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+lastDoodleOfClass"></a>

#### drawing.lastDoodleOfClass(_className) ⇒ <code>Doodle</code>
Returns last doodle of the passed className, or false if does not exist

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Doodle</code> - The last doodle of the passed className  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+allDoodlesOfClass"></a>

#### drawing.allDoodlesOfClass(_className) ⇒ <code>Array</code>
Returns all doodles of the passed className

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Array</code> - Array of doodles of the passed className  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+setParameterValueForClass"></a>

#### drawing.setParameterValueForClass(_parameter, _className, _value)
Sets a parameter value for all doodles of this class

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _className | <code>String</code> | Classname of doodle |
| _value | <code>String</code> | New value of parameter |

<a name="ED.Drawing+doodleOfId"></a>

#### drawing.doodleOfId(Id) ⇒ <code>Doodle</code>
Returns the doodle with the corresponding id

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Doodle</code> - The doodle with the passed id  

| Param | Type | Description |
| --- | --- | --- |
| Id | <code>Int</code> | Id of doodle |

<a name="ED.Drawing+deleteAllDoodles"></a>

#### drawing.deleteAllDoodles()
Deletes all doodles that are deletable

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+deleteDoodlesOfClass"></a>

#### drawing.deleteDoodlesOfClass(_className)
Deletes doodles of one class from the drawing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+setParameterForDoodle"></a>

#### drawing.setParameterForDoodle(_doodle, _parameter, _value)
Updates a doodle with a new value of a parameter ***TODO** These two methods need updating with new notification system

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodle | <code>Doodle</code> | The doodle to be updated |
| _parameter | <code>String</code> | Name of the parameter |
| _value | <code>Any</code> | New value of the parameter |

<a name="ED.Drawing+setParameterForDoodleOfClass"></a>

#### drawing.setParameterForDoodleOfClass(_className, _parameter, _value)
Updates a doodle of class with a vew value of a parameter. Use if only one member of a class exists

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | The name of the doodle class to be updated |
| _parameter | <code>String</code> | Name of the parameter |
| _value | <code>Any</code> | New value of the parameter |

<a name="ED.Drawing+totalDegreesExtent"></a>

#### drawing.totalDegreesExtent(_class) ⇒ <code>Int</code>
Returns the total extent in degrees covered by doodles of the passed class

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Int</code> - Total extent in degrees, with maximum of 360  

| Param | Type | Description |
| --- | --- | --- |
| _class | <code>String</code> | Class of the doodle to be updated |

<a name="ED.Drawing+suppressReports"></a>

#### drawing.suppressReports()
Suppresses reporting for all doodles currently in drawing.

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+reportData"></a>

#### drawing.reportData() ⇒ <code>Array</code>
Returns a list of report strings to allow more fine grained manipulation of results.

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Array</code> - list of report strings from doodle(s) on drawing  
<a name="ED.Drawing+report"></a>

#### drawing.report() ⇒ <code>String</code>
Returns a string containing a description of the drawing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>String</code> - Description of the drawing  
<a name="ED.Drawing+diagnosis"></a>

#### drawing.diagnosis() ⇒ <code>Array</code>
Returns a SNOMED diagnostic code derived from the drawing, returns empty array if no code

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Array</code> - SnoMed code of doodle with highest position in hierarchy  
<a name="ED.Drawing+setEye"></a>

#### drawing.setEye(_eye)
Changes value of eye

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _eye | <code>String</code> | Eye to change to |

<a name="ED.Drawing+clear"></a>

#### drawing.clear()
Clears canvas and sets context

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+repaint"></a>

#### drawing.repaint()
Clears canvas and draws all doodles

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+innerAngle"></a>

#### drawing.innerAngle(_pointA, _pointM, _pointB) ⇒ <code>Float</code>
Calculates angle between three points (clockwise from _pointA to _pointB in radians)

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Float</code> - Angle between three points in radians (clockwise)  

| Param | Type | Description |
| --- | --- | --- |
| _pointA | <code>Point</code> | First point |
| _pointM | <code>Point</code> | Mid point |
| _pointB | <code>Point</code> | Last point |

<a name="ED.Drawing+togglePointInLine"></a>

#### drawing.togglePointInLine()
Toggles drawing state for drawing points in line

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+nextDoodleId"></a>

#### drawing.nextDoodleId() ⇒ <code>Int</code>
Generates a numeric id guaranteed to be unique for the lifetime of the drawing object
(Index of doodleArray could be repeated if a doodle is deleted before adding another)

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Int</code> - Id of next doodle  
<a name="ED.Drawing+event_click"></a>

#### "click" (_point)
Responds to mouse down event in canvas, cycles through doodles from front to back.
Selected doodle is first selectable doodle to have click within boundary path.
Double clicking on a selected doodle promotes it to drawing mode (if is drawable)

**Kind**: event emitted by [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | Coordinates of mouse in canvas plane |

<a name="ED.Report"></a>

### ED.Report : <code>object</code>
An object of the Report class is used to extract data for the Royal College of Ophthalmologists retinal detachment dataset.
The object analyses an EyeDraw drawing, and sets the value of HTML elements on the page accordingly.

**Kind**: static namespace of [<code>ED</code>](#ED)  

| Param | Description |
| --- | --- |
| Drawing | _drawing The drawing object to be analysed |

**Properties**

| Name | Type | Description |
| --- | --- | --- |
| canvas | <code>Canvas</code> | A canvas element used to edit and display the drawing |
| breaksInAttached | <code>Int</code> | The number of retinal breaks in attached retina |
| breaksInDetached | <code>Int</code> | The number of retinal breaks in detached retina |
| largestBreakType | <code>String</code> | The type of the largest retinal break |
| largestBreakSize | <code>Int</code> | The size in clock hours of the largest retinal break |
| lowestBreakPosition | <code>Int</code> | The lowest position of any break in clock hours |
| pvrType | <code>String</code> | The type of PVR |
| pvrCClockHours | <code>Int</code> | The number of clock hours of posterior PVR type C |
| antPvrClockHours | <code>Int</code> | The number of clock hours of anterior PVR |


* [.Report](#ED.Report) : <code>object</code>
    * [.inDetachment(_angle)](#ED.Report+inDetachment) ⇒ <code>Bool</code>
    * [.extent()](#ED.Report+extent) ⇒ <code>Array</code>
    * [.isMacOff()](#ED.Report+isMacOff) ⇒ <code>Bool</code>

<a name="ED.Report+inDetachment"></a>

#### report.inDetachment(_angle) ⇒ <code>Bool</code>
Accepts a bearing in degrees (0 is at 12 o'clock) and returns true if it is in an area of detachment

**Kind**: instance method of [<code>Report</code>](#ED.Report)  
**Returns**: <code>Bool</code> - True is the bearing intersects with an area of retinal deatchment  

| Param | Type | Description |
| --- | --- | --- |
| _angle | <code>Float</code> | Bearing in degrees |

<a name="ED.Report+extent"></a>

#### report.extent() ⇒ <code>Array</code>
Extent of RRD in clock hours

**Kind**: instance method of [<code>Report</code>](#ED.Report)  
**Returns**: <code>Array</code> - An array of extents (1 to 3 clock hours) for each quadrant  
<a name="ED.Report+isMacOff"></a>

#### report.isMacOff() ⇒ <code>Bool</code>
Returns true if the macular is off

**Kind**: instance method of [<code>Report</code>](#ED.Report)  
**Returns**: <code>Bool</code> - True if the macula is off  
<a name="ED.View"></a>

### ED.View : <code>object</code>
Base view.

**Kind**: static namespace of [<code>ED</code>](#ED)  
<a name="ED"></a>

## ED : <code>object</code>
Namespace for all EyeDraw classes

**Kind**: global namespace  

* [ED](#ED) : <code>object</code>
    * [.getInstance](#ED.getInstance)
    * [.TagCloud](#ED.TagCloud)
    * [.Checker](#ED.Checker) : <code>object</code>
    * [.Controller](#ED.Controller) : <code>object</code>
    * [.Doodle](#ED.Doodle) : <code>object</code>
        * [.parseObjectString(_string, _type)](#ED.Doodle+parseObjectString)
        * [.setHandles()](#ED.Doodle+setHandles)
        * [.setPropertyDefaults()](#ED.Doodle+setPropertyDefaults)
        * [.setParameterDefaults()](#ED.Doodle+setParameterDefaults)
        * [.position()](#ED.Doodle+position)
        * [.willDelete()](#ED.Doodle+willDelete) ⇒ <code>Bool</code>
        * [.move(_x, _y)](#ED.Doodle+move)
        * [.orientation()](#ED.Doodle+orientation) ⇒ <code>Float</code>
        * [.draw(_point)](#ED.Doodle+draw)
        * [.drawHandles(_point)](#ED.Doodle+drawHandles)
        * [.drawBoundary(_point)](#ED.Doodle+drawBoundary)
        * [.drawHighlightExtras()](#ED.Doodle+drawHighlightExtras)
        * [.setDisplayOfParameterControls(_flag)](#ED.Doodle+setDisplayOfParameterControls)
        * [.groupDescription()](#ED.Doodle+groupDescription) ⇒ <code>String</code>
        * [.description()](#ED.Doodle+description) ⇒ <code>String</code>
        * [.groupDescriptionEnd()](#ED.Doodle+groupDescriptionEnd) ⇒ <code>String</code>
        * [.snomedCode()](#ED.Doodle+snomedCode) ⇒ <code>Int</code>
        * [.diagnosticHierarchy()](#ED.Doodle+diagnosticHierarchy) ⇒ <code>Int</code>
        * [.snomedCodes()](#ED.Doodle+snomedCodes) ⇒ <code>Array</code>
        * [.dependentParameterValues(_parameter)](#ED.Doodle+dependentParameterValues) ⇒ <code>Array</code>
        * [.updateDependentParameters(_parameter, _updateBindings)](#ED.Doodle+updateDependentParameters)
        * [.validateParameter(_parameter, _value, _trim)](#ED.Doodle+validateParameter) ⇒ <code>Array</code>
        * [.parameterControlElementId(_parameter)](#ED.Doodle+parameterControlElementId) ⇒ <code>String</code>
        * [.onSelection()](#ED.Doodle+onSelection)
        * [.onDeselection()](#ED.Doodle+onDeselection)
        * [.getControlElements()](#ED.Doodle+getControlElements) ⇒ <code>Array</code>
        * [.addControlBindings()](#ED.Doodle+addControlBindings)
        * [.showControlValidationMsg(_parameter, _valid)](#ED.Doodle+showControlValidationMsg)
        * [.showDoodleControls(controlDiv)](#ED.Doodle+showDoodleControls)
        * [.removeDoodleControls(controlDiv)](#ED.Doodle+removeDoodleControls)
        * [.parameterElement(_parameter)](#ED.Doodle+parameterElement) ⇒ <code>String</code>
        * [.setParameterWithAnimation(_parameter, _value, _updateBindings)](#ED.Doodle+setParameterWithAnimation)
        * [.setSimpleParameter(_parameter, _value)](#ED.Doodle+setSimpleParameter)
        * [.setParameterFromString(_parameter, _value, _updateBindings)](#ED.Doodle+setParameterFromString)
        * [.setOriginWithDisplacements(_first, _next)](#ED.Doodle+setOriginWithDisplacements)
        * [.setOriginWithRotations(_radius, _first, _next)](#ED.Doodle+setOriginWithRotations)
        * [.setRotationWithDisplacements(_first, _next)](#ED.Doodle+setRotationWithDisplacements)
        * [.deselect()](#ED.Doodle+deselect)
        * [.getParameter(_parameter)](#ED.Doodle+getParameter) ⇒ <code>String</code>
        * [.increment(_parameter, _value, _updateBindings)](#ED.Doodle+increment)
        * [.addBinding(_parameter, _fieldParameters)](#ED.Doodle+addBinding)
        * [.removeBinding(_parameter)](#ED.Doodle+removeBinding)
        * [.clockHour(_Offset)](#ED.Doodle+clockHour) ⇒ <code>Int</code>
        * [.quadrant()](#ED.Doodle+quadrant) ⇒ <code>String</code>
        * [.degrees()](#ED.Doodle+degrees) ⇒ <code>Int</code>
        * [.clockHourExtent()](#ED.Doodle+clockHourExtent) ⇒ <code>Int</code>
        * [.degreesExtent()](#ED.Doodle+degreesExtent) ⇒ <code>Int</code>
        * [.locationRelativeToDisc()](#ED.Doodle+locationRelativeToDisc) ⇒ <code>String</code>
        * [.locationRelativeToFovea()](#ED.Doodle+locationRelativeToFovea) ⇒ <code>String</code>
        * [.addSquiggle()](#ED.Doodle+addSquiggle)
        * [.addPointToSquiggle(_point)](#ED.Doodle+addPointToSquiggle)
        * [.completeSquiggle()](#ED.Doodle+completeSquiggle)
        * [.calculateArc()](#ED.Doodle+calculateArc) ⇒
        * [.nearestPointTo(_point)](#ED.Doodle+nearestPointTo) ⇒ <code>ED.Point</code>
        * [.nearestAngleTo(_angle)](#ED.Doodle+nearestAngleTo) ⇒ <code>Float</code>
        * [.nearestArcTo(_arc)](#ED.Doodle+nearestArcTo) ⇒ <code>Float</code>
        * [.json()](#ED.Doodle+json) ⇒ <code>String</code>
        * [.drawSpot(_ctx, _x, _y, _r, _colour)](#ED.Doodle+drawSpot)
        * [.drawCircle(_ctx, _x, _y, _r, _fillColour, _lineWidth, _strokeColour)](#ED.Doodle+drawCircle)
        * [.drawLine(_ctx, _x1, _y1, _x2, _y2, _w, _colour)](#ED.Doodle+drawLine)
        * [.drawLaserSpot(_ctx, _x, _y)](#ED.Doodle+drawLaserSpot)
        * [.drawNFLHaem(_ctx, _x, _y)](#ED.Doodle+drawNFLHaem)
        * [.addEllipseToPath(_ctx, _x, _y, _w, _h)](#ED.Doodle+addEllipseToPath)
        * [.xForY(_r, _y)](#ED.Doodle+xForY) ⇒ <code>Float</code>
        * [.setScaleLevel(_level)](#ED.Doodle+setScaleLevel)
        * [.debug()](#ED.Doodle+debug)
    * [.Drawing](#ED.Drawing) : <code>object</code>
        * [.init()](#ED.Drawing+init)
        * [.replaceWithImage()](#ED.Drawing+replaceWithImage)
        * [.replaceWithBGImage(class_list, remove_ed_container)](#ED.Drawing+replaceWithBGImage)
        * [.preLoadImagesFrom(Relative)](#ED.Drawing+preLoadImagesFrom)
        * [.checkAllLoaded()](#ED.Drawing+checkAllLoaded)
        * [.registerForNotifications(_object, _methodName, _notificationList)](#ED.Drawing+registerForNotifications)
        * [.unRegisterForNotifications(_object)](#ED.Drawing+unRegisterForNotifications)
        * [.notify(_eventName, _object)](#ED.Drawing+notify)
        * [.loadDoodles(_id)](#ED.Drawing+loadDoodles)
        * [.load(_doodleSet)](#ED.Drawing+load)
        * [.save()](#ED.Drawing+save) ⇒ <code>String</code>
        * [.json()](#ED.Drawing+json) ⇒ <code>String</code>
        * [.drawAllDoodles()](#ED.Drawing+drawAllDoodles)
        * [.mouseover(_point)](#ED.Drawing+mouseover)
        * [.moveToFront()](#ED.Drawing+moveToFront)
        * [.moveToBack()](#ED.Drawing+moveToBack)
        * [.moveNextTo(_doodle, _className, _inFront)](#ED.Drawing+moveNextTo)
        * [.flipVer()](#ED.Drawing+flipVer)
        * [.flipHor()](#ED.Drawing+flipHor)
        * [.deleteDoodle(The)](#ED.Drawing+deleteDoodle)
        * [.deleteSelectedDoodle()](#ED.Drawing+deleteSelectedDoodle)
        * [.resetEyedraw()](#ED.Drawing+resetEyedraw)
        * [.setScaleForDrawingAndDoodles(level, eventName)](#ED.Drawing+setScaleForDrawingAndDoodles)
        * [.setScaleLevel(level)](#ED.Drawing+setScaleLevel)
        * [.toggleZoom()](#ED.Drawing+toggleZoom)
        * [.setSelectedDoodle(_element, _property)](#ED.Drawing+setSelectedDoodle)
        * [.deleteDoodleOfId()](#ED.Drawing+deleteDoodleOfId)
        * [.lock()](#ED.Drawing+lock)
        * [.unlock()](#ED.Drawing+unlock)
        * [.toggleHelp()](#ED.Drawing+toggleHelp)
        * [.deselectDoodles()](#ED.Drawing+deselectDoodles)
        * [.selectNextDoodle(_value)](#ED.Drawing+selectNextDoodle)
        * [.setDoodleAsSelected(_doodleId)](#ED.Drawing+setDoodleAsSelected)
        * [.selectDoodle(doodle)](#ED.Drawing+selectDoodle)
        * [.isReady()](#ED.Drawing+isReady)
        * [.addDoodle(_className, _parameterDefaults, _parameterBindings)](#ED.Drawing+addDoodle) ⇒ <code>Doodle</code>
        * [.addBindings(_bindingArray)](#ED.Drawing+addBindings)
        * [.addDeleteValues(_deleteValuesArray)](#ED.Drawing+addDeleteValues)
        * [.eventHandler(_type, _doodleId, _className, _elementId)](#ED.Drawing+eventHandler) ⇒ <code>Value</code>
        * [.updateBindings(_doodle)](#ED.Drawing+updateBindings)
        * [.hasDoodleOfClass(_className)](#ED.Drawing+hasDoodleOfClass) ⇒ <code>Bool</code>
        * [.numberOfDoodlesOfClass(_className)](#ED.Drawing+numberOfDoodlesOfClass) ⇒ <code>Int</code>
        * [.firstDoodleOfClass(_className)](#ED.Drawing+firstDoodleOfClass) ⇒ <code>Doodle</code>
        * [.lastDoodleOfClass(_className)](#ED.Drawing+lastDoodleOfClass) ⇒ <code>Doodle</code>
        * [.allDoodlesOfClass(_className)](#ED.Drawing+allDoodlesOfClass) ⇒ <code>Array</code>
        * [.setParameterValueForClass(_parameter, _className, _value)](#ED.Drawing+setParameterValueForClass)
        * [.doodleOfId(Id)](#ED.Drawing+doodleOfId) ⇒ <code>Doodle</code>
        * [.deleteAllDoodles()](#ED.Drawing+deleteAllDoodles)
        * [.deleteDoodlesOfClass(_className)](#ED.Drawing+deleteDoodlesOfClass)
        * [.setParameterForDoodle(_doodle, _parameter, _value)](#ED.Drawing+setParameterForDoodle)
        * [.setParameterForDoodleOfClass(_className, _parameter, _value)](#ED.Drawing+setParameterForDoodleOfClass)
        * [.totalDegreesExtent(_class)](#ED.Drawing+totalDegreesExtent) ⇒ <code>Int</code>
        * [.suppressReports()](#ED.Drawing+suppressReports)
        * [.reportData()](#ED.Drawing+reportData) ⇒ <code>Array</code>
        * [.report()](#ED.Drawing+report) ⇒ <code>String</code>
        * [.diagnosis()](#ED.Drawing+diagnosis) ⇒ <code>Array</code>
        * [.setEye(_eye)](#ED.Drawing+setEye)
        * [.clear()](#ED.Drawing+clear)
        * [.repaint()](#ED.Drawing+repaint)
        * [.innerAngle(_pointA, _pointM, _pointB)](#ED.Drawing+innerAngle) ⇒ <code>Float</code>
        * [.togglePointInLine()](#ED.Drawing+togglePointInLine)
        * [.nextDoodleId()](#ED.Drawing+nextDoodleId) ⇒ <code>Int</code>
        * ["click" (_point)](#ED.Drawing+event_click)
    * [.Report](#ED.Report) : <code>object</code>
        * [.inDetachment(_angle)](#ED.Report+inDetachment) ⇒ <code>Bool</code>
        * [.extent()](#ED.Report+extent) ⇒ <code>Array</code>
        * [.isMacOff()](#ED.Report+isMacOff) ⇒ <code>Bool</code>
    * [.View](#ED.View) : <code>object</code>

<a name="ED.getInstance"></a>

### ED.getInstance
Get eyedraw instance by drawingName.

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.TagCloud"></a>

### ED.TagCloud
**Kind**: static property of [<code>ED</code>](#ED)  
**Properties**

| Name | Description |
| --- | --- |
| Tag[ |  |
| Drawing |  |
| isEditable | Boolean |

<a name="ED.Checker"></a>

### ED.Checker : <code>object</code>
ED.Checker is used to track when eyedraws are "ready" and execute callbacks
when ready. An eyedraw is ready when all doodles have been loaded.

**Kind**: static namespace of [<code>ED</code>](#ED)  
<a name="ED.Controller"></a>

### ED.Controller : <code>object</code>
Namespace for EyeDraw Controller

**Kind**: static namespace of [<code>ED</code>](#ED)  
<a name="ED.Doodle"></a>

### ED.Doodle : <code>object</code>
Doodles are components of drawings which have built in knowledge of what they represent, and how to behave when manipulated;
Doodles are drawn in the 'doodle plane' consisting of 1001 pixel square grid with central origin (ie -500 to 500) and
are rendered in a canvas element using a combination of the affine transform of the host drawing, and the doodle's own transform.

**Kind**: static namespace of [<code>ED</code>](#ED)  

| Param | Type |
| --- | --- |
| _drawing | <code>Drawing</code> | 
| _parameterJSON | <code>Object</code> | 
| _order | <code>Int</code> | 
| linkedDoodleParameters | <code>Object</code> | 

**Properties**

| Name | Type | Description |
| --- | --- | --- |
| drawing | <code>Drawing</code> | Drawing to which this doodle belongs |
| originX | <code>Int</code> | X coordinate of origin in doodle plane |
| originY | <code>Int</code> | Y coordinate of origin in doodle plane |
| radius | <code>Float</code> | of doodle from origin (used for some rotatable doodles that are fixed at origin) |
| apexX | <code>Int</code> | X coordinate of apex in doodle plane |
| apexY | <code>Int</code> | Y coordinate of apex in doodle plane |
| scaleX | <code>Float</code> | Scale of doodle along X axis |
| scaleY | <code>Float</code> | Scale of doodle along Y axis |
| arc | <code>Float</code> | Angle of arc for doodles that extend in a circular fashion |
| rotation | <code>Float</code> | Angle of rotation from 12 o'clock |
| order | <code>Int</code> | Order in which doodle is drawn (0 first ie backmost layer) |
| squiggleArray | <code>Array</code> | Array containing squiggles (freehand drawings) |
| transform | <code>AffineTransform</code> | Affine transform which handles the doodle's position, scale and rotation |
| inverseTransform | <code>AffineTransform</code> | The inverse of transform |
| isLocked | <code>Bool</code> | True if doodle is locked (temporarily unselectable) |
| isSelectable | <code>Bool</code> | True if doodle is non-selectable |
| isShowHighlight | <code>Bool</code> | True if doodle shows a highlight when selected |
| willStaySelected | <code>Bool</code> | True if selection persists on mouseup |
| isDeletable | <code>Bool</code> | True if doodle can be deleted |
| isSaveable | <code>Bool</code> | Flag indicating whether doodle will be included in saved JSON string |
| isOrientated | <code>Bool</code> | True if doodle should always point to the centre (default = false) |
| isScaleable | <code>Bool</code> | True if doodle can be scaled. If false, doodle increases its arc angle |
| isSqueezable | <code>Bool</code> | True if scaleX and scaleY can be independently modifed (ie no fixed aspect ratio) |
| isMoveable | <code>Bool</code> | True if doodle can be moved. When combined with isOrientated allows automatic rotation. |
| isRotatable | <code>Bool</code> | True if doodle can be rotated |
| isDrawable | <code>Bool</code> | True if doodle accepts freehand drawings |
| isUnique | <code>Bool</code> | True if only one doodle of this class allowed in a drawing |
| isArcSymmetrical | <code>Bool</code> | True if changing arc does not change rotation |
| addAtBack | <code>Bool</code> | True if new doodles are added to the back of the drawing (ie first in array) |
| isPointInLine | <code>Bool</code> | True if centre of all doodles with this property should be connected by a line segment |
| snapToGrid | <code>Bool</code> | True if doodle should snap to a grid in doodle plane |
| snapToQuadrant | <code>Bool</code> | True if doodle should snap to a specific position in quadrant (defined in subclass) |
| snapToPoints | <code>Bool</code> | True if doodle should snap to one of a set of specific points |
| snapToAngles | <code>Bool</code> | True if doodle should snap to one of a set of specific rotation values |
| pointsArray | <code>Array</code> | Array of points to snap to |
| anglesArray | <code>Array</code> | Array of angles to snap to |
| willReport | <code>Bool</code> | True if doodle responds to a report request (can be used to suppress reports when not needed) |
| willSync | <code>Bool</code> | Flag used to indicate whether doodle will synchronise with another doodle |
| radius | <code>Float</code> | Distance from centre of doodle space, calculated for doodles with isRotable true |
| isSelected | <code>Bool</code> | True if doodle is currently selected |
| isBeingDragged | <code>Bool</code> | Flag indicating doodle is being dragged |
| draggingHandleIndex | <code>Int</code> | index of handle being dragged |
| draggingHandleRing | <code>Range</code> | Inner or outer ring of dragging handle |
| isClicked | <code>Bool</code> | Hit test flag |
| drawFunctionMode | <code>Enum</code> | Mode for boundary path |
| isFilled | <code>Bool</code> | True if boundary path is filled as well as stroked |
| showsToolTip | <code>Bool</code> | Shows a tooltip if true |
| frameCounter | <code>Int</code> | Keeps track of how many animation frames have been drawn |
| handleArray | <code>Array</code> | Array containing handles to be rendered |
| leftExtremity | <code>Point</code> | Point at left most extremity of doodle (used to calculate arc) |
| rightExtremity | <code>Point</code> | Point at right most extremity of doodle (used to calculate arc) |
| gridSpacing | <code>Int</code> | Separation of grid elements |
| gridDisplacementX | <code>Int</code> | Displacement of grid matrix from origin along x axis |
| gridDisplacementY | <code>Int</code> | Displacement of grid matrix from origin along y axis |
| version | <code>Float</code> | Version of doodle |


* [.Doodle](#ED.Doodle) : <code>object</code>
    * [.parseObjectString(_string, _type)](#ED.Doodle+parseObjectString)
    * [.setHandles()](#ED.Doodle+setHandles)
    * [.setPropertyDefaults()](#ED.Doodle+setPropertyDefaults)
    * [.setParameterDefaults()](#ED.Doodle+setParameterDefaults)
    * [.position()](#ED.Doodle+position)
    * [.willDelete()](#ED.Doodle+willDelete) ⇒ <code>Bool</code>
    * [.move(_x, _y)](#ED.Doodle+move)
    * [.orientation()](#ED.Doodle+orientation) ⇒ <code>Float</code>
    * [.draw(_point)](#ED.Doodle+draw)
    * [.drawHandles(_point)](#ED.Doodle+drawHandles)
    * [.drawBoundary(_point)](#ED.Doodle+drawBoundary)
    * [.drawHighlightExtras()](#ED.Doodle+drawHighlightExtras)
    * [.setDisplayOfParameterControls(_flag)](#ED.Doodle+setDisplayOfParameterControls)
    * [.groupDescription()](#ED.Doodle+groupDescription) ⇒ <code>String</code>
    * [.description()](#ED.Doodle+description) ⇒ <code>String</code>
    * [.groupDescriptionEnd()](#ED.Doodle+groupDescriptionEnd) ⇒ <code>String</code>
    * [.snomedCode()](#ED.Doodle+snomedCode) ⇒ <code>Int</code>
    * [.diagnosticHierarchy()](#ED.Doodle+diagnosticHierarchy) ⇒ <code>Int</code>
    * [.snomedCodes()](#ED.Doodle+snomedCodes) ⇒ <code>Array</code>
    * [.dependentParameterValues(_parameter)](#ED.Doodle+dependentParameterValues) ⇒ <code>Array</code>
    * [.updateDependentParameters(_parameter, _updateBindings)](#ED.Doodle+updateDependentParameters)
    * [.validateParameter(_parameter, _value, _trim)](#ED.Doodle+validateParameter) ⇒ <code>Array</code>
    * [.parameterControlElementId(_parameter)](#ED.Doodle+parameterControlElementId) ⇒ <code>String</code>
    * [.onSelection()](#ED.Doodle+onSelection)
    * [.onDeselection()](#ED.Doodle+onDeselection)
    * [.getControlElements()](#ED.Doodle+getControlElements) ⇒ <code>Array</code>
    * [.addControlBindings()](#ED.Doodle+addControlBindings)
    * [.showControlValidationMsg(_parameter, _valid)](#ED.Doodle+showControlValidationMsg)
    * [.showDoodleControls(controlDiv)](#ED.Doodle+showDoodleControls)
    * [.removeDoodleControls(controlDiv)](#ED.Doodle+removeDoodleControls)
    * [.parameterElement(_parameter)](#ED.Doodle+parameterElement) ⇒ <code>String</code>
    * [.setParameterWithAnimation(_parameter, _value, _updateBindings)](#ED.Doodle+setParameterWithAnimation)
    * [.setSimpleParameter(_parameter, _value)](#ED.Doodle+setSimpleParameter)
    * [.setParameterFromString(_parameter, _value, _updateBindings)](#ED.Doodle+setParameterFromString)
    * [.setOriginWithDisplacements(_first, _next)](#ED.Doodle+setOriginWithDisplacements)
    * [.setOriginWithRotations(_radius, _first, _next)](#ED.Doodle+setOriginWithRotations)
    * [.setRotationWithDisplacements(_first, _next)](#ED.Doodle+setRotationWithDisplacements)
    * [.deselect()](#ED.Doodle+deselect)
    * [.getParameter(_parameter)](#ED.Doodle+getParameter) ⇒ <code>String</code>
    * [.increment(_parameter, _value, _updateBindings)](#ED.Doodle+increment)
    * [.addBinding(_parameter, _fieldParameters)](#ED.Doodle+addBinding)
    * [.removeBinding(_parameter)](#ED.Doodle+removeBinding)
    * [.clockHour(_Offset)](#ED.Doodle+clockHour) ⇒ <code>Int</code>
    * [.quadrant()](#ED.Doodle+quadrant) ⇒ <code>String</code>
    * [.degrees()](#ED.Doodle+degrees) ⇒ <code>Int</code>
    * [.clockHourExtent()](#ED.Doodle+clockHourExtent) ⇒ <code>Int</code>
    * [.degreesExtent()](#ED.Doodle+degreesExtent) ⇒ <code>Int</code>
    * [.locationRelativeToDisc()](#ED.Doodle+locationRelativeToDisc) ⇒ <code>String</code>
    * [.locationRelativeToFovea()](#ED.Doodle+locationRelativeToFovea) ⇒ <code>String</code>
    * [.addSquiggle()](#ED.Doodle+addSquiggle)
    * [.addPointToSquiggle(_point)](#ED.Doodle+addPointToSquiggle)
    * [.completeSquiggle()](#ED.Doodle+completeSquiggle)
    * [.calculateArc()](#ED.Doodle+calculateArc) ⇒
    * [.nearestPointTo(_point)](#ED.Doodle+nearestPointTo) ⇒ <code>ED.Point</code>
    * [.nearestAngleTo(_angle)](#ED.Doodle+nearestAngleTo) ⇒ <code>Float</code>
    * [.nearestArcTo(_arc)](#ED.Doodle+nearestArcTo) ⇒ <code>Float</code>
    * [.json()](#ED.Doodle+json) ⇒ <code>String</code>
    * [.drawSpot(_ctx, _x, _y, _r, _colour)](#ED.Doodle+drawSpot)
    * [.drawCircle(_ctx, _x, _y, _r, _fillColour, _lineWidth, _strokeColour)](#ED.Doodle+drawCircle)
    * [.drawLine(_ctx, _x1, _y1, _x2, _y2, _w, _colour)](#ED.Doodle+drawLine)
    * [.drawLaserSpot(_ctx, _x, _y)](#ED.Doodle+drawLaserSpot)
    * [.drawNFLHaem(_ctx, _x, _y)](#ED.Doodle+drawNFLHaem)
    * [.addEllipseToPath(_ctx, _x, _y, _w, _h)](#ED.Doodle+addEllipseToPath)
    * [.xForY(_r, _y)](#ED.Doodle+xForY) ⇒ <code>Float</code>
    * [.setScaleLevel(_level)](#ED.Doodle+setScaleLevel)
    * [.debug()](#ED.Doodle+debug)

<a name="ED.Doodle+parseObjectString"></a>

#### doodle.parseObjectString(_string, _type)
Parses JSON string to reconstitute parameters which are entries in this.parameterObjectTypeArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _string | <code>String</code> | String containing object from JSON string |
| _type | <code>String</code> | Type of object |

<a name="ED.Doodle+setHandles"></a>

#### doodle.setHandles()
Sets default handle attributes (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+setPropertyDefaults"></a>

#### doodle.setPropertyDefaults()
Sets default properties (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+setParameterDefaults"></a>

#### doodle.setParameterDefaults()
Sets default parameters (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+position"></a>

#### doodle.position()
Sets position in array relative to other relevant doodles (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+willDelete"></a>

#### doodle.willDelete() ⇒ <code>Bool</code>
Called on attempt to delete doodle, and returns permission (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Bool</code> - True if OK to delete  
<a name="ED.Doodle+move"></a>

#### doodle.move(_x, _y)
Moves doodle and adjusts rotation as appropriate

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _x | <code>Float</code> | Distance to move along x axis in doodle plane |
| _y | <code>Float</code> | Distance to move along y axis in doodle plane |

<a name="ED.Doodle+orientation"></a>

#### doodle.orientation() ⇒ <code>Float</code>
Calculates orientation based on x and y coordinates of doodle

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Float</code> - Orientation in radians  
<a name="ED.Doodle+draw"></a>

#### doodle.draw(_point)
Draws doodle or performs a hit test if a Point parameter is passed

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | Optional point in canvas plane, passed if performing hit test |

<a name="ED.Doodle+drawHandles"></a>

#### doodle.drawHandles(_point)
Draws selection handles and sets dragging mode which is determined by which handle and part of handle is selected
Function either performs a hit test or draws the handles depending on whether a valid Point object is passed

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | Optional point in canvas plane, passed if performing hit test |

<a name="ED.Doodle+drawBoundary"></a>

#### doodle.drawBoundary(_point)
Draws the boundary path or performs a hit test if a Point parameter is passed

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | Optional point in canvas plane, passed if performing hit test |

<a name="ED.Doodle+drawHighlightExtras"></a>

#### doodle.drawHighlightExtras()
Draws extra items if the doodle is highlighted

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+setDisplayOfParameterControls"></a>

#### doodle.setDisplayOfParameterControls(_flag)
Shows doodle parameter controls. Doodle must set display:true in parameterValidationArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _flag | <code>Bool</code> | Flag determining whether display is shown or not shown |

<a name="ED.Doodle+groupDescription"></a>

#### doodle.groupDescription() ⇒ <code>String</code>
Returns a String which, if not empty, determines the root descriptions of multiple instances of the doodle

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Group description  
<a name="ED.Doodle+description"></a>

#### doodle.description() ⇒ <code>String</code>
Returns a string containing a text description of the doodle (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Description of doodle  
<a name="ED.Doodle+groupDescriptionEnd"></a>

#### doodle.groupDescriptionEnd() ⇒ <code>String</code>
Returns a String which, if not empty, determines the suffix following a group description

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Group description end  
<a name="ED.Doodle+snomedCode"></a>

#### doodle.snomedCode() ⇒ <code>Int</code>
Returns the SnoMed code of the doodle (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - SnoMed code of entity representated by doodle  
<a name="ED.Doodle+diagnosticHierarchy"></a>

#### doodle.diagnosticHierarchy() ⇒ <code>Int</code>
Returns a number indicating position in a hierarchy of diagnoses from 0 to 9 (highest) (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Position in diagnostic hierarchy  
<a name="ED.Doodle+snomedCodes"></a>

#### doodle.snomedCodes() ⇒ <code>Array</code>
Should be overridden for doodles that can provide multiple SNOMEDs - each should be paired with with a
diagnostic hierarchy value for appropriate ordering.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+dependentParameterValues"></a>

#### doodle.dependentParameterValues(_parameter) ⇒ <code>Array</code>
Calculates values of dependent parameters. This function embodies the relationship between simple and derived parameters
The returned parameters are animated if their 'animate' property is set to true

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Array</code> - Associative array of values of dependent parameters  
**Value**: <code>Undefined</code> _value Value of parameter to calculate  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter that has changed |

<a name="ED.Doodle+updateDependentParameters"></a>

#### doodle.updateDependentParameters(_parameter, _updateBindings)
Updates dependent parameters

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter for which dependent parameters will be updated |
| _updateBindings | <code>Boolean</code> | Update the doodle form control bindings? |

<a name="ED.Doodle+validateParameter"></a>

#### doodle.validateParameter(_parameter, _value, _trim) ⇒ <code>Array</code>
Validates the value of a parameter, and returns it in appropriate format
If value is invalid, returns a constrained value or the original value
Called by event handlers of HTML elements

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Array</code> - Array containing a bool indicating validity, and the correctly formatted value of the parameter  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| _parameter | <code>String</code> |  | Name of the parameter |
| _value | <code>Undefined</code> |  | Value of the parameter to validate |
| _trim | <code>Boolean</code> | <code>true</code> | Trim the value prior to validation |

<a name="ED.Doodle+parameterControlElementId"></a>

#### doodle.parameterControlElementId(_parameter) ⇒ <code>String</code>
Generates a unique id for a control element bound to a parameter ***TODO*** improve this

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - ID for a control element  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of the parameter |

<a name="ED.Doodle+onSelection"></a>

#### doodle.onSelection()
Runs when doodle is selected by the user

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+onDeselection"></a>

#### doodle.onDeselection()
Runs when doodle is deselected by the user

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+getControlElements"></a>

#### doodle.getControlElements() ⇒ <code>Array</code>
Creates an array of control elements

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Array</code> - The array of elements.  
<a name="ED.Doodle+addControlBindings"></a>

#### doodle.addControlBindings()
Add bindings to the control elements.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+showControlValidationMsg"></a>

#### doodle.showControlValidationMsg(_parameter, _valid)
Show a validation msg for a param that has a bound field control, only if the
associated form elements exist.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Parameter name |
| _valid | <code>Boolean</code> | Is the parameter value valid? |

<a name="ED.Doodle+showDoodleControls"></a>

#### doodle.showDoodleControls(controlDiv)
Generate and append the control elements to the DOM.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| controlDiv | <code>HTMLElement</code> | The container element. |

<a name="ED.Doodle+removeDoodleControls"></a>

#### doodle.removeDoodleControls(controlDiv)
Remove controls elements.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| controlDiv | <code>HTMLElement</code> | The container element. |

<a name="ED.Doodle+parameterElement"></a>

#### doodle.parameterElement(_parameter) ⇒ <code>String</code>
Creates an element for parameter in the doodle control bar

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - _id ID for a control element  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of the parameter |

<a name="ED.Doodle+setParameterWithAnimation"></a>

#### doodle.setParameterWithAnimation(_parameter, _value, _updateBindings)
Attempts to animate a change in value of a parameter

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _value | <code>String</code> | New value of parameter |
| _updateBindings | <code>Boolean</code> | Update the doodle form control bindings? We don't want to update the bindings if the new param values originated from the bound controls. |

<a name="ED.Doodle+setSimpleParameter"></a>

#### doodle.setSimpleParameter(_parameter, _value)
Set the value of a doodle's parameter directly, and triggers a notification

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _value | <code>Undefined</code> | New value of parameter |

<a name="ED.Doodle+setParameterFromString"></a>

#### doodle.setParameterFromString(_parameter, _value, _updateBindings)
Set the value of a doodle's parameter from a string format following validation

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _value | <code>String</code> | New value of parameter |
| _updateBindings | <code>Boolean</code> | Update form element bindings? |

<a name="ED.Doodle+setOriginWithDisplacements"></a>

#### doodle.setOriginWithDisplacements(_first, _next)
Set the value of a doodle's origin to avoid overlapping other doodles

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _first | <code>String</code> | Displacement of first doodle |
| _next | <code>String</code> | Displacement of subsequent doodles |

<a name="ED.Doodle+setOriginWithRotations"></a>

#### doodle.setOriginWithRotations(_radius, _first, _next)
Set the value of a doodle's origin as if rotating

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _radius | <code>Int</code> | The radius of rotation |
| _first | <code>Int</code> | Rotation in degrees of first doodle anticlockwise right eye, clockwise left eye |
| _next | <code>Int</code> | Additional rotation of subsequent doodles |

<a name="ED.Doodle+setRotationWithDisplacements"></a>

#### doodle.setRotationWithDisplacements(_first, _next)
Set the value of a doodle's rotation to avoid overlapping other doodles

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _first | <code>int</code> | Rotation in degrees of first doodle anticlockwise right eye, clockwise left eye |
| _next | <code>int</code> | Additional rotation of subsequent doodles |

<a name="ED.Doodle+deselect"></a>

#### doodle.deselect()
Deselects doodle

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+getParameter"></a>

#### doodle.getParameter(_parameter) ⇒ <code>String</code>
Returns parameter values in validated string format

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Value of parameter  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |

<a name="ED.Doodle+increment"></a>

#### doodle.increment(_parameter, _value, _updateBindings)
Uses a timeout to call itself and produce the animation

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _value | <code>String</code> | New value of parameter |
| _updateBindings | <code>Boolean</code> | Update the doodle form control bindings? |

<a name="ED.Doodle+addBinding"></a>

#### doodle.addBinding(_parameter, _fieldParameters)
Adds a binding to the doodle. Only derived parameters can be bound

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter to be bound |
| _fieldParameters | <code>String</code> | Details of bound HTML element |

<a name="ED.Doodle+removeBinding"></a>

#### doodle.removeBinding(_parameter)
Removes a binding from a doodle

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter whosse binding is to be removed |

<a name="ED.Doodle+clockHour"></a>

#### doodle.clockHour(_Offset) ⇒ <code>Int</code>
Returns the roation converted to clock hours

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Clock hour from 1 to 12  

| Param | Type | Description |
| --- | --- | --- |
| _Offset | <code>Int</code> | Optional integer offset (1 to 11) |

<a name="ED.Doodle+quadrant"></a>

#### doodle.quadrant() ⇒ <code>String</code>
Returns the quadrant of a doodle based on origin coordinates

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Description of quadrant  
<a name="ED.Doodle+degrees"></a>

#### doodle.degrees() ⇒ <code>Int</code>
Returns the rotation converted to degrees

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Degrees from 0 to 360  
<a name="ED.Doodle+clockHourExtent"></a>

#### doodle.clockHourExtent() ⇒ <code>Int</code>
Returns the extent converted to clock hours

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Clock hour from 1 to 12  
<a name="ED.Doodle+degreesExtent"></a>

#### doodle.degreesExtent() ⇒ <code>Int</code>
Returns the extent converted to degrees

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Extent 0 to 360 degrees  
<a name="ED.Doodle+locationRelativeToDisc"></a>

#### doodle.locationRelativeToDisc() ⇒ <code>String</code>
Returns the location relative to the disc

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Text description of location  
<a name="ED.Doodle+locationRelativeToFovea"></a>

#### doodle.locationRelativeToFovea() ⇒ <code>String</code>
Returns the location relative to the fovea

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Text description of location  
<a name="ED.Doodle+addSquiggle"></a>

#### doodle.addSquiggle()
Adds a new squiggle to the doodle's squiggle array

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+addPointToSquiggle"></a>

#### doodle.addPointToSquiggle(_point)
Adds a point to the active squiggle (the last in the squiggle array)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | The point in the doodle plane to be added |

<a name="ED.Doodle+completeSquiggle"></a>

#### doodle.completeSquiggle()
Complete the active squiggle (last in the array)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+calculateArc"></a>

#### doodle.calculateArc() ⇒
Calculates arc for doodles without a natural arc value

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: Arc value in radians  
<a name="ED.Doodle+nearestPointTo"></a>

#### doodle.nearestPointTo(_point) ⇒ <code>ED.Point</code>
Finds the nearest point in the doodle pointsArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>ED.Point</code> - The nearest point  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>ED.Point</code> | The point to test |

<a name="ED.Doodle+nearestAngleTo"></a>

#### doodle.nearestAngleTo(_angle) ⇒ <code>Float</code>
Finds the nearest angle in the doodle anglesArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Float</code> - The nearest angle  

| Param | Type | Description |
| --- | --- | --- |
| _angle | <code>Float</code> | The angle to test |

<a name="ED.Doodle+nearestArcTo"></a>

#### doodle.nearestArcTo(_arc) ⇒ <code>Float</code>
Finds the nearest arc in the doodle arcArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Float</code> - The nearest angle  

| Param | Type | Description |
| --- | --- | --- |
| _arc | <code>Float</code> | The angle to test |

<a name="ED.Doodle+json"></a>

#### doodle.json() ⇒ <code>String</code>
Returns a doodle in JSON format

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - A JSON encoded string representing the variable properties of the doodle  
<a name="ED.Doodle+drawSpot"></a>

#### doodle.drawSpot(_ctx, _x, _y, _r, _colour)
Draws a circular spot with given parameters

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |
| _r | <code>Float</code> | Radius |
| _colour | <code>String</code> | String containing colour |

<a name="ED.Doodle+drawCircle"></a>

#### doodle.drawCircle(_ctx, _x, _y, _r, _fillColour, _lineWidth, _strokeColour)
Draws a circle with given parameters

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |
| _r | <code>Float</code> | Radius |
| _fillColour | <code>String</code> | String containing fill colour |
| _lineWidth | <code>Int</code> | Line width in pixels |
| _strokeColour | <code>String</code> | String containing stroke colour |

<a name="ED.Doodle+drawLine"></a>

#### doodle.drawLine(_ctx, _x1, _y1, _x2, _y2, _w, _colour)
Draws a line with given parameters

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x1 | <code>Float</code> | X-coordinate of origin |
| _y1 | <code>Float</code> | Y-coordinate of origin |
| _x2 | <code>Float</code> | X-coordinate of origin |
| _y2 | <code>Float</code> | Y-coordinate of origin |
| _w | <code>Float</code> | Width of line |
| _colour | <code>String</code> | String containing colour |

<a name="ED.Doodle+drawLaserSpot"></a>

#### doodle.drawLaserSpot(_ctx, _x, _y)
Draws a laser spot

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |

<a name="ED.Doodle+drawNFLHaem"></a>

#### doodle.drawNFLHaem(_ctx, _x, _y)
Draws a haemorrhage orientated to be parallel to nerve fibre layer

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |

<a name="ED.Doodle+addEllipseToPath"></a>

#### doodle.addEllipseToPath(_ctx, _x, _y, _w, _h)
Adds an ellipse to a path

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |
| _w | <code>Float</code> | Width |
| _h | <code>Float</code> | Height |

<a name="ED.Doodle+xForY"></a>

#### doodle.xForY(_r, _y) ⇒ <code>Float</code>
Returns the x coordinate of a point given its y and the radius

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Float</code> - x coordinate of point  

| Param | Type | Description |
| --- | --- | --- |
| _r | <code>Float</code> | Radius to point |
| _y | <code>Float</code> | y coordinate of point |

<a name="ED.Doodle+setScaleLevel"></a>

#### doodle.setScaleLevel(_level)
Set the scale level.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _level | <code>Number</code> | The scaling level. |

<a name="ED.Doodle+debug"></a>

#### doodle.debug()
Outputs doodle information to the console

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Drawing"></a>

### ED.Drawing : <code>object</code>
A Drawing consists of one canvas element displaying one or more doodles;
Doodles are drawn in the 'doodle plane' consisting of a (nominal) 1001 pixel square grid -500 to 500) with central origin, and negative Y upwards
Affine transforms are used to convert points in the doodle plane to the canvas plane, the plane of the canvas element;
Each doodle contains additional transforms to handle individual position, rotation, and scale.

**Kind**: static namespace of [<code>ED</code>](#ED)  

| Param | Type | Description |
| --- | --- | --- |
| _canvas | <code>Canvas</code> | Canvas element |
| _eye | <code>Eye</code> | Right or left eye |
| _idSuffix | <code>String</code> | String suffix to identify HTML elements related to this drawing |
| _isEditable | <code>Bool</code> | Flag indicating whether canvas is editable or not |
| _options | <code>Array</code> | Associative array of optional parameters |

**Properties**

| Name | Type | Description |
| --- | --- | --- |
| canvas | <code>Canvas</code> | A canvas element used to edit and display the drawing |
| eye | <code>Eye</code> | Right or left eye (some doodles display differently according to side) |
| isEditable | <code>Bool</code> | Flag indicating whether canvas is editable or not |
| context | <code>Context</code> | The 2d context of the canvas element |
| doodleArray | <code>Array</code> | Array of doodles in the drawing |
| transform | <code>AffineTransform</code> | Transform converts doodle plane -> canvas plane |
| inverseTransform | <code>AffineTransform</code> | Inverse transform converts canvas plane -> doodle plane |
| selectedDoodle | <code>Doodle</code> | The currently selected doodle, null if no selection |
| mouseIsDown | <code>Bool</code> | Flag indicating whether mouse is down in canvas |
| mode | <code>Mode</code> | The current mouse dragging mode |
| lastMousePosition | <code>Point</code> | Last position of mouse in canvas coordinates |
| image | <code>Image</code> | Optional background image |
| doubleClickMilliSeconds | <code>Int</code> | Duration of double click |
| newPointOnClick | <code>Bool</code> | Flag indicating whether a mouse click will create a new PointInLine doodle |
| completeLine | <code>Bool</code> | Flag indicating whether to draw an additional line to the first PointInLine doodle |
| scale | <code>Float</code> | Scaling of transformation from canvas to doodle planes, preserving aspect ratio and maximising doodle plnae |
| globalScaleFactor | <code>Float</code> | Factor used to scale all added doodles to this drawing, defaults to 1 |
| scrollValue | <code>Int</code> | Current value of scrollFactor |
| lastDoodleId | <code>Int</code> | id of last doodle to be added |
| isActive | <code>Bool</code> | Flag indicating that the mouse is interacting with the drawing |
| isNew | <code>Bool</code> | Flag indicating that the drawing is new (false after doodles loaded from an input string) |
| isReady | <code>Bool</code> | Flag indicating that the drawing has finished loading (set by widget controller) |
| showDoodleControls | <code>Bool</code> | Flag indicating whether doodles should display controls when selected |
| scaleOn | <code>Float</code> | Options for setting scale to either width or height |


* [.Drawing](#ED.Drawing) : <code>object</code>
    * [.init()](#ED.Drawing+init)
    * [.replaceWithImage()](#ED.Drawing+replaceWithImage)
    * [.replaceWithBGImage(class_list, remove_ed_container)](#ED.Drawing+replaceWithBGImage)
    * [.preLoadImagesFrom(Relative)](#ED.Drawing+preLoadImagesFrom)
    * [.checkAllLoaded()](#ED.Drawing+checkAllLoaded)
    * [.registerForNotifications(_object, _methodName, _notificationList)](#ED.Drawing+registerForNotifications)
    * [.unRegisterForNotifications(_object)](#ED.Drawing+unRegisterForNotifications)
    * [.notify(_eventName, _object)](#ED.Drawing+notify)
    * [.loadDoodles(_id)](#ED.Drawing+loadDoodles)
    * [.load(_doodleSet)](#ED.Drawing+load)
    * [.save()](#ED.Drawing+save) ⇒ <code>String</code>
    * [.json()](#ED.Drawing+json) ⇒ <code>String</code>
    * [.drawAllDoodles()](#ED.Drawing+drawAllDoodles)
    * [.mouseover(_point)](#ED.Drawing+mouseover)
    * [.moveToFront()](#ED.Drawing+moveToFront)
    * [.moveToBack()](#ED.Drawing+moveToBack)
    * [.moveNextTo(_doodle, _className, _inFront)](#ED.Drawing+moveNextTo)
    * [.flipVer()](#ED.Drawing+flipVer)
    * [.flipHor()](#ED.Drawing+flipHor)
    * [.deleteDoodle(The)](#ED.Drawing+deleteDoodle)
    * [.deleteSelectedDoodle()](#ED.Drawing+deleteSelectedDoodle)
    * [.resetEyedraw()](#ED.Drawing+resetEyedraw)
    * [.setScaleForDrawingAndDoodles(level, eventName)](#ED.Drawing+setScaleForDrawingAndDoodles)
    * [.setScaleLevel(level)](#ED.Drawing+setScaleLevel)
    * [.toggleZoom()](#ED.Drawing+toggleZoom)
    * [.setSelectedDoodle(_element, _property)](#ED.Drawing+setSelectedDoodle)
    * [.deleteDoodleOfId()](#ED.Drawing+deleteDoodleOfId)
    * [.lock()](#ED.Drawing+lock)
    * [.unlock()](#ED.Drawing+unlock)
    * [.toggleHelp()](#ED.Drawing+toggleHelp)
    * [.deselectDoodles()](#ED.Drawing+deselectDoodles)
    * [.selectNextDoodle(_value)](#ED.Drawing+selectNextDoodle)
    * [.setDoodleAsSelected(_doodleId)](#ED.Drawing+setDoodleAsSelected)
    * [.selectDoodle(doodle)](#ED.Drawing+selectDoodle)
    * [.isReady()](#ED.Drawing+isReady)
    * [.addDoodle(_className, _parameterDefaults, _parameterBindings)](#ED.Drawing+addDoodle) ⇒ <code>Doodle</code>
    * [.addBindings(_bindingArray)](#ED.Drawing+addBindings)
    * [.addDeleteValues(_deleteValuesArray)](#ED.Drawing+addDeleteValues)
    * [.eventHandler(_type, _doodleId, _className, _elementId)](#ED.Drawing+eventHandler) ⇒ <code>Value</code>
    * [.updateBindings(_doodle)](#ED.Drawing+updateBindings)
    * [.hasDoodleOfClass(_className)](#ED.Drawing+hasDoodleOfClass) ⇒ <code>Bool</code>
    * [.numberOfDoodlesOfClass(_className)](#ED.Drawing+numberOfDoodlesOfClass) ⇒ <code>Int</code>
    * [.firstDoodleOfClass(_className)](#ED.Drawing+firstDoodleOfClass) ⇒ <code>Doodle</code>
    * [.lastDoodleOfClass(_className)](#ED.Drawing+lastDoodleOfClass) ⇒ <code>Doodle</code>
    * [.allDoodlesOfClass(_className)](#ED.Drawing+allDoodlesOfClass) ⇒ <code>Array</code>
    * [.setParameterValueForClass(_parameter, _className, _value)](#ED.Drawing+setParameterValueForClass)
    * [.doodleOfId(Id)](#ED.Drawing+doodleOfId) ⇒ <code>Doodle</code>
    * [.deleteAllDoodles()](#ED.Drawing+deleteAllDoodles)
    * [.deleteDoodlesOfClass(_className)](#ED.Drawing+deleteDoodlesOfClass)
    * [.setParameterForDoodle(_doodle, _parameter, _value)](#ED.Drawing+setParameterForDoodle)
    * [.setParameterForDoodleOfClass(_className, _parameter, _value)](#ED.Drawing+setParameterForDoodleOfClass)
    * [.totalDegreesExtent(_class)](#ED.Drawing+totalDegreesExtent) ⇒ <code>Int</code>
    * [.suppressReports()](#ED.Drawing+suppressReports)
    * [.reportData()](#ED.Drawing+reportData) ⇒ <code>Array</code>
    * [.report()](#ED.Drawing+report) ⇒ <code>String</code>
    * [.diagnosis()](#ED.Drawing+diagnosis) ⇒ <code>Array</code>
    * [.setEye(_eye)](#ED.Drawing+setEye)
    * [.clear()](#ED.Drawing+clear)
    * [.repaint()](#ED.Drawing+repaint)
    * [.innerAngle(_pointA, _pointM, _pointB)](#ED.Drawing+innerAngle) ⇒ <code>Float</code>
    * [.togglePointInLine()](#ED.Drawing+togglePointInLine)
    * [.nextDoodleId()](#ED.Drawing+nextDoodleId) ⇒ <code>Int</code>
    * ["click" (_point)](#ED.Drawing+event_click)

<a name="ED.Drawing+init"></a>

#### drawing.init()
Carries out initialisation of drawing (called after a controller has been instantiated to ensure notification)

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+replaceWithImage"></a>

#### drawing.replaceWithImage()
Replaces the canvas element inline with a PNG image, useful for printing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+replaceWithBGImage"></a>

#### drawing.replaceWithBGImage(class_list, remove_ed_container)
Replaces the Eyedraw canvas inline with a div containing a background image. This can be used to create a static image that
can dynamically scale with the generated container.

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| class_list | <code>String</code> | String of CSS classes to append to the container. |
| remove_ed_container | <code>boolean</code> | true if the Eyedraw container needs to be removed after generating the div container; otherwise false. |

<a name="ED.Drawing+preLoadImagesFrom"></a>

#### drawing.preLoadImagesFrom(Relative)
Preloads image files

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| Relative | <code>String</code> | path to directory where images are stored |

<a name="ED.Drawing+checkAllLoaded"></a>

#### drawing.checkAllLoaded()
Checks all images are loaded then sends a notification

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+registerForNotifications"></a>

#### drawing.registerForNotifications(_object, _methodName, _notificationList)
Registers an object to receive notifications

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _object | <code>Object</code> | The object requesting notification |
| _methodName | <code>String</code> | The method in the receiving object which is called for a notification. Defaults to 'notificationHandler' |
| _notificationList | <code>Array</code> | Array of strings listing the notifications the object is interested in. If empty, receives all. |

<a name="ED.Drawing+unRegisterForNotifications"></a>

#### drawing.unRegisterForNotifications(_object)
Unregisters an object for notifications	***TODO*** Need method of identifying objects for this to work

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _object | <code>object</code> | The object requesting notification |

<a name="ED.Drawing+notify"></a>

#### drawing.notify(_eventName, _object)
Send notifications to all registered objects

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _eventName | <code>String</code> | Name of event |
| _object | <code>Object</code> | An optional object which may accompany an event containing additional information |

<a name="ED.Drawing+loadDoodles"></a>

#### drawing.loadDoodles(_id)
Loads doodles from an HTML element

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _id | <code>string</code> | Id of HTML input element containing JSON data |

<a name="ED.Drawing+load"></a>

#### drawing.load(_doodleSet)
Loads doodles from passed set in JSON format into doodleArray

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodleSet | <code>Set</code> | Set of doodles from server |

<a name="ED.Drawing+save"></a>

#### drawing.save() ⇒ <code>String</code>
Creates string containing drawing data in JSON format with surrounding square brackets

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>String</code> - Serialized data in JSON format with surrounding square brackets  
<a name="ED.Drawing+json"></a>

#### drawing.json() ⇒ <code>String</code>
Creates string containing drawing data in JSON format

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>String</code> - Serialized data in JSON format  
<a name="ED.Drawing+drawAllDoodles"></a>

#### drawing.drawAllDoodles()
Draws all doodles for this drawing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+mouseover"></a>

#### drawing.mouseover(_point)
Responds to mouse out event in canvas, stopping dragging operation

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | coordinates of mouse in canvas plane |

<a name="ED.Drawing+moveToFront"></a>

#### drawing.moveToFront()
Moves selected doodle to front

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+moveToBack"></a>

#### drawing.moveToBack()
Moves selected doodle to back

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+moveNextTo"></a>

#### drawing.moveNextTo(_doodle, _className, _inFront)
Moves a doodle next to the first doodle of the passed class name

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodle | <code>Doodle</code> | The doodle to move |
| _className | <code>String</code> | Classname of doodle to move next to |
| _inFront | <code>Bool</code> | True if doodle placed in front, otherwise behind |

<a name="ED.Drawing+flipVer"></a>

#### drawing.flipVer()
Flips the doodle around a vertical axis

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+flipHor"></a>

#### drawing.flipHor()
Flips the doodle around a horizontal axis

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+deleteDoodle"></a>

#### drawing.deleteDoodle(The)
Deletes a doodle

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| The | <code>Doodle</code> | doodle to be deleted |

<a name="ED.Drawing+deleteSelectedDoodle"></a>

#### drawing.deleteSelectedDoodle()
Deletes currently selected doodle

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+resetEyedraw"></a>

#### drawing.resetEyedraw()
Resets the eyedraw canvas completely including any related form inputs

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+setScaleForDrawingAndDoodles"></a>

#### drawing.setScaleForDrawingAndDoodles(level, eventName)
Set the scale level for drawing and all doodles

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| level | <code>Number</code> | Scale level. |
| eventName | <code>String</code> | Event name to notify. |

<a name="ED.Drawing+setScaleLevel"></a>

#### drawing.setScaleLevel(level)
This should be called only once the drawing is ready.

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| level | <code>Number</code> | [description] |

<a name="ED.Drawing+toggleZoom"></a>

#### drawing.toggleZoom()
Toggles the scale level of the drawing.
We're only supporting two zoom levels: "in" and "out".

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+setSelectedDoodle"></a>

#### drawing.setSelectedDoodle(_element, _property)
Sets a property on currently selected doodle NB currently only supports boolean properties

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _element | <code>Object</code> | An HTML element which called this function |
| _property | <code>String</code> | The name of the property to switch |

<a name="ED.Drawing+deleteDoodleOfId"></a>

#### drawing.deleteDoodleOfId()
Deletes doodle with selected id

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+lock"></a>

#### drawing.lock()
Locks selected doodle

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+unlock"></a>

#### drawing.unlock()
Unlocks all doodles

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+toggleHelp"></a>

#### drawing.toggleHelp()
Toggle doodle help text

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+deselectDoodles"></a>

#### drawing.deselectDoodles()
Deselect any selected doodles

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+selectNextDoodle"></a>

#### drawing.selectNextDoodle(_value)
Use scroll to select next doodle in array (From an idea of Adrian Duke)

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _value | <code>Int</code> | Value of scroll wheel |

<a name="ED.Drawing+setDoodleAsSelected"></a>

#### drawing.setDoodleAsSelected(_doodleId)
Sets a doodle as selected

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodleId | <code>Int</code> | Value of scroll wheel |

<a name="ED.Drawing+selectDoodle"></a>

#### drawing.selectDoodle(doodle)
Mark a doodle as selected

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type |
| --- | --- |
| doodle | [<code>Doodle</code>](#ED.Doodle) | 

<a name="ED.Drawing+isReady"></a>

#### drawing.isReady()
Marks the doodle as 'unmodified' so we can catch an event when it gets modified by the user

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+addDoodle"></a>

#### drawing.addDoodle(_className, _parameterDefaults, _parameterBindings) ⇒ <code>Doodle</code>
Adds a doodle to the array

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Doodle</code> - The newly added doodle  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Class name of doodle |
| _parameterDefaults | <code>Array</code> | Array of key value pairs containing default values or parameters |
| _parameterBindings | <code>Array</code> | Array of key value pairs. Key is element id, value is parameter to bind to |

<a name="ED.Drawing+addBindings"></a>

#### drawing.addBindings(_bindingArray)
Takes array of bindings, and adds them to the corresponding doodles. Adds an event listener to create a doodle if it does not exist

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _bindingArray | <code>Array</code> | Associative array. Key is className, and each value is an array with key: parameter name, value: elementId |

<a name="ED.Drawing+addDeleteValues"></a>

#### drawing.addDeleteValues(_deleteValuesArray)
Takes an array of key value pairs and adds them to the boundElementDeleteValueArray

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _deleteValuesArray | <code>Array</code> | Associative array. Key is elementId, and value the value corresponding to an absent doodle |

<a name="ED.Drawing+eventHandler"></a>

#### drawing.eventHandler(_type, _doodleId, _className, _elementId) ⇒ <code>Value</code>
Called by events attached to HTML elements such as <input>

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Value</code> - The current value of the element  

| Param | Type | Description |
| --- | --- | --- |
| _type | <code>String</code> | Type of event, only onchange is currently implemented |
| _doodleId | <code>Int</code> | The id of the doodle containing the binding |
| _className | <code>String</code> | The class name of the doodle containing the binding (for recreation if deleted) |
| _elementId | <code>String</code> | The id attribute of the element |

<a name="ED.Drawing+updateBindings"></a>

#### drawing.updateBindings(_doodle)
Updates value of bound elements to the selected doodle. Called by methods which change parameter values

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodle | [<code>Doodle</code>](#ED.Doodle) | Optional doodle object to update drawings without a selected doodle |

<a name="ED.Drawing+hasDoodleOfClass"></a>

#### drawing.hasDoodleOfClass(_className) ⇒ <code>Bool</code>
Test if doodle of a class exists in drawing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Bool</code> - True is a doodle of the class exists, otherwise false  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+numberOfDoodlesOfClass"></a>

#### drawing.numberOfDoodlesOfClass(_className) ⇒ <code>Int</code>
Counts number of doodles of passed class

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Int</code> - Number of doodles of the class  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+firstDoodleOfClass"></a>

#### drawing.firstDoodleOfClass(_className) ⇒ <code>Doodle</code>
Returns first doodle of the passed className, or false if does not exist

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Doodle</code> - The first doodle of the passed className  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+lastDoodleOfClass"></a>

#### drawing.lastDoodleOfClass(_className) ⇒ <code>Doodle</code>
Returns last doodle of the passed className, or false if does not exist

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Doodle</code> - The last doodle of the passed className  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+allDoodlesOfClass"></a>

#### drawing.allDoodlesOfClass(_className) ⇒ <code>Array</code>
Returns all doodles of the passed className

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Array</code> - Array of doodles of the passed className  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+setParameterValueForClass"></a>

#### drawing.setParameterValueForClass(_parameter, _className, _value)
Sets a parameter value for all doodles of this class

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _className | <code>String</code> | Classname of doodle |
| _value | <code>String</code> | New value of parameter |

<a name="ED.Drawing+doodleOfId"></a>

#### drawing.doodleOfId(Id) ⇒ <code>Doodle</code>
Returns the doodle with the corresponding id

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Doodle</code> - The doodle with the passed id  

| Param | Type | Description |
| --- | --- | --- |
| Id | <code>Int</code> | Id of doodle |

<a name="ED.Drawing+deleteAllDoodles"></a>

#### drawing.deleteAllDoodles()
Deletes all doodles that are deletable

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+deleteDoodlesOfClass"></a>

#### drawing.deleteDoodlesOfClass(_className)
Deletes doodles of one class from the drawing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+setParameterForDoodle"></a>

#### drawing.setParameterForDoodle(_doodle, _parameter, _value)
Updates a doodle with a new value of a parameter ***TODO** These two methods need updating with new notification system

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodle | <code>Doodle</code> | The doodle to be updated |
| _parameter | <code>String</code> | Name of the parameter |
| _value | <code>Any</code> | New value of the parameter |

<a name="ED.Drawing+setParameterForDoodleOfClass"></a>

#### drawing.setParameterForDoodleOfClass(_className, _parameter, _value)
Updates a doodle of class with a vew value of a parameter. Use if only one member of a class exists

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | The name of the doodle class to be updated |
| _parameter | <code>String</code> | Name of the parameter |
| _value | <code>Any</code> | New value of the parameter |

<a name="ED.Drawing+totalDegreesExtent"></a>

#### drawing.totalDegreesExtent(_class) ⇒ <code>Int</code>
Returns the total extent in degrees covered by doodles of the passed class

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Int</code> - Total extent in degrees, with maximum of 360  

| Param | Type | Description |
| --- | --- | --- |
| _class | <code>String</code> | Class of the doodle to be updated |

<a name="ED.Drawing+suppressReports"></a>

#### drawing.suppressReports()
Suppresses reporting for all doodles currently in drawing.

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+reportData"></a>

#### drawing.reportData() ⇒ <code>Array</code>
Returns a list of report strings to allow more fine grained manipulation of results.

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Array</code> - list of report strings from doodle(s) on drawing  
<a name="ED.Drawing+report"></a>

#### drawing.report() ⇒ <code>String</code>
Returns a string containing a description of the drawing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>String</code> - Description of the drawing  
<a name="ED.Drawing+diagnosis"></a>

#### drawing.diagnosis() ⇒ <code>Array</code>
Returns a SNOMED diagnostic code derived from the drawing, returns empty array if no code

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Array</code> - SnoMed code of doodle with highest position in hierarchy  
<a name="ED.Drawing+setEye"></a>

#### drawing.setEye(_eye)
Changes value of eye

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _eye | <code>String</code> | Eye to change to |

<a name="ED.Drawing+clear"></a>

#### drawing.clear()
Clears canvas and sets context

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+repaint"></a>

#### drawing.repaint()
Clears canvas and draws all doodles

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+innerAngle"></a>

#### drawing.innerAngle(_pointA, _pointM, _pointB) ⇒ <code>Float</code>
Calculates angle between three points (clockwise from _pointA to _pointB in radians)

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Float</code> - Angle between three points in radians (clockwise)  

| Param | Type | Description |
| --- | --- | --- |
| _pointA | <code>Point</code> | First point |
| _pointM | <code>Point</code> | Mid point |
| _pointB | <code>Point</code> | Last point |

<a name="ED.Drawing+togglePointInLine"></a>

#### drawing.togglePointInLine()
Toggles drawing state for drawing points in line

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+nextDoodleId"></a>

#### drawing.nextDoodleId() ⇒ <code>Int</code>
Generates a numeric id guaranteed to be unique for the lifetime of the drawing object
(Index of doodleArray could be repeated if a doodle is deleted before adding another)

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Int</code> - Id of next doodle  
<a name="ED.Drawing+event_click"></a>

#### "click" (_point)
Responds to mouse down event in canvas, cycles through doodles from front to back.
Selected doodle is first selectable doodle to have click within boundary path.
Double clicking on a selected doodle promotes it to drawing mode (if is drawable)

**Kind**: event emitted by [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | Coordinates of mouse in canvas plane |

<a name="ED.Report"></a>

### ED.Report : <code>object</code>
An object of the Report class is used to extract data for the Royal College of Ophthalmologists retinal detachment dataset.
The object analyses an EyeDraw drawing, and sets the value of HTML elements on the page accordingly.

**Kind**: static namespace of [<code>ED</code>](#ED)  

| Param | Description |
| --- | --- |
| Drawing | _drawing The drawing object to be analysed |

**Properties**

| Name | Type | Description |
| --- | --- | --- |
| canvas | <code>Canvas</code> | A canvas element used to edit and display the drawing |
| breaksInAttached | <code>Int</code> | The number of retinal breaks in attached retina |
| breaksInDetached | <code>Int</code> | The number of retinal breaks in detached retina |
| largestBreakType | <code>String</code> | The type of the largest retinal break |
| largestBreakSize | <code>Int</code> | The size in clock hours of the largest retinal break |
| lowestBreakPosition | <code>Int</code> | The lowest position of any break in clock hours |
| pvrType | <code>String</code> | The type of PVR |
| pvrCClockHours | <code>Int</code> | The number of clock hours of posterior PVR type C |
| antPvrClockHours | <code>Int</code> | The number of clock hours of anterior PVR |


* [.Report](#ED.Report) : <code>object</code>
    * [.inDetachment(_angle)](#ED.Report+inDetachment) ⇒ <code>Bool</code>
    * [.extent()](#ED.Report+extent) ⇒ <code>Array</code>
    * [.isMacOff()](#ED.Report+isMacOff) ⇒ <code>Bool</code>

<a name="ED.Report+inDetachment"></a>

#### report.inDetachment(_angle) ⇒ <code>Bool</code>
Accepts a bearing in degrees (0 is at 12 o'clock) and returns true if it is in an area of detachment

**Kind**: instance method of [<code>Report</code>](#ED.Report)  
**Returns**: <code>Bool</code> - True is the bearing intersects with an area of retinal deatchment  

| Param | Type | Description |
| --- | --- | --- |
| _angle | <code>Float</code> | Bearing in degrees |

<a name="ED.Report+extent"></a>

#### report.extent() ⇒ <code>Array</code>
Extent of RRD in clock hours

**Kind**: instance method of [<code>Report</code>](#ED.Report)  
**Returns**: <code>Array</code> - An array of extents (1 to 3 clock hours) for each quadrant  
<a name="ED.Report+isMacOff"></a>

#### report.isMacOff() ⇒ <code>Bool</code>
Returns true if the macular is off

**Kind**: instance method of [<code>Report</code>](#ED.Report)  
**Returns**: <code>Bool</code> - True if the macula is off  
<a name="ED.View"></a>

### ED.View : <code>object</code>
Base view.

**Kind**: static namespace of [<code>ED</code>](#ED)  
<a name="ED"></a>

## ED : <code>object</code>
Namespace for all EyeDraw classes

**Kind**: global namespace  

* [ED](#ED) : <code>object</code>
    * [.getInstance](#ED.getInstance)
    * [.TagCloud](#ED.TagCloud)
    * [.Checker](#ED.Checker) : <code>object</code>
    * [.Controller](#ED.Controller) : <code>object</code>
    * [.Doodle](#ED.Doodle) : <code>object</code>
        * [.parseObjectString(_string, _type)](#ED.Doodle+parseObjectString)
        * [.setHandles()](#ED.Doodle+setHandles)
        * [.setPropertyDefaults()](#ED.Doodle+setPropertyDefaults)
        * [.setParameterDefaults()](#ED.Doodle+setParameterDefaults)
        * [.position()](#ED.Doodle+position)
        * [.willDelete()](#ED.Doodle+willDelete) ⇒ <code>Bool</code>
        * [.move(_x, _y)](#ED.Doodle+move)
        * [.orientation()](#ED.Doodle+orientation) ⇒ <code>Float</code>
        * [.draw(_point)](#ED.Doodle+draw)
        * [.drawHandles(_point)](#ED.Doodle+drawHandles)
        * [.drawBoundary(_point)](#ED.Doodle+drawBoundary)
        * [.drawHighlightExtras()](#ED.Doodle+drawHighlightExtras)
        * [.setDisplayOfParameterControls(_flag)](#ED.Doodle+setDisplayOfParameterControls)
        * [.groupDescription()](#ED.Doodle+groupDescription) ⇒ <code>String</code>
        * [.description()](#ED.Doodle+description) ⇒ <code>String</code>
        * [.groupDescriptionEnd()](#ED.Doodle+groupDescriptionEnd) ⇒ <code>String</code>
        * [.snomedCode()](#ED.Doodle+snomedCode) ⇒ <code>Int</code>
        * [.diagnosticHierarchy()](#ED.Doodle+diagnosticHierarchy) ⇒ <code>Int</code>
        * [.snomedCodes()](#ED.Doodle+snomedCodes) ⇒ <code>Array</code>
        * [.dependentParameterValues(_parameter)](#ED.Doodle+dependentParameterValues) ⇒ <code>Array</code>
        * [.updateDependentParameters(_parameter, _updateBindings)](#ED.Doodle+updateDependentParameters)
        * [.validateParameter(_parameter, _value, _trim)](#ED.Doodle+validateParameter) ⇒ <code>Array</code>
        * [.parameterControlElementId(_parameter)](#ED.Doodle+parameterControlElementId) ⇒ <code>String</code>
        * [.onSelection()](#ED.Doodle+onSelection)
        * [.onDeselection()](#ED.Doodle+onDeselection)
        * [.getControlElements()](#ED.Doodle+getControlElements) ⇒ <code>Array</code>
        * [.addControlBindings()](#ED.Doodle+addControlBindings)
        * [.showControlValidationMsg(_parameter, _valid)](#ED.Doodle+showControlValidationMsg)
        * [.showDoodleControls(controlDiv)](#ED.Doodle+showDoodleControls)
        * [.removeDoodleControls(controlDiv)](#ED.Doodle+removeDoodleControls)
        * [.parameterElement(_parameter)](#ED.Doodle+parameterElement) ⇒ <code>String</code>
        * [.setParameterWithAnimation(_parameter, _value, _updateBindings)](#ED.Doodle+setParameterWithAnimation)
        * [.setSimpleParameter(_parameter, _value)](#ED.Doodle+setSimpleParameter)
        * [.setParameterFromString(_parameter, _value, _updateBindings)](#ED.Doodle+setParameterFromString)
        * [.setOriginWithDisplacements(_first, _next)](#ED.Doodle+setOriginWithDisplacements)
        * [.setOriginWithRotations(_radius, _first, _next)](#ED.Doodle+setOriginWithRotations)
        * [.setRotationWithDisplacements(_first, _next)](#ED.Doodle+setRotationWithDisplacements)
        * [.deselect()](#ED.Doodle+deselect)
        * [.getParameter(_parameter)](#ED.Doodle+getParameter) ⇒ <code>String</code>
        * [.increment(_parameter, _value, _updateBindings)](#ED.Doodle+increment)
        * [.addBinding(_parameter, _fieldParameters)](#ED.Doodle+addBinding)
        * [.removeBinding(_parameter)](#ED.Doodle+removeBinding)
        * [.clockHour(_Offset)](#ED.Doodle+clockHour) ⇒ <code>Int</code>
        * [.quadrant()](#ED.Doodle+quadrant) ⇒ <code>String</code>
        * [.degrees()](#ED.Doodle+degrees) ⇒ <code>Int</code>
        * [.clockHourExtent()](#ED.Doodle+clockHourExtent) ⇒ <code>Int</code>
        * [.degreesExtent()](#ED.Doodle+degreesExtent) ⇒ <code>Int</code>
        * [.locationRelativeToDisc()](#ED.Doodle+locationRelativeToDisc) ⇒ <code>String</code>
        * [.locationRelativeToFovea()](#ED.Doodle+locationRelativeToFovea) ⇒ <code>String</code>
        * [.addSquiggle()](#ED.Doodle+addSquiggle)
        * [.addPointToSquiggle(_point)](#ED.Doodle+addPointToSquiggle)
        * [.completeSquiggle()](#ED.Doodle+completeSquiggle)
        * [.calculateArc()](#ED.Doodle+calculateArc) ⇒
        * [.nearestPointTo(_point)](#ED.Doodle+nearestPointTo) ⇒ <code>ED.Point</code>
        * [.nearestAngleTo(_angle)](#ED.Doodle+nearestAngleTo) ⇒ <code>Float</code>
        * [.nearestArcTo(_arc)](#ED.Doodle+nearestArcTo) ⇒ <code>Float</code>
        * [.json()](#ED.Doodle+json) ⇒ <code>String</code>
        * [.drawSpot(_ctx, _x, _y, _r, _colour)](#ED.Doodle+drawSpot)
        * [.drawCircle(_ctx, _x, _y, _r, _fillColour, _lineWidth, _strokeColour)](#ED.Doodle+drawCircle)
        * [.drawLine(_ctx, _x1, _y1, _x2, _y2, _w, _colour)](#ED.Doodle+drawLine)
        * [.drawLaserSpot(_ctx, _x, _y)](#ED.Doodle+drawLaserSpot)
        * [.drawNFLHaem(_ctx, _x, _y)](#ED.Doodle+drawNFLHaem)
        * [.addEllipseToPath(_ctx, _x, _y, _w, _h)](#ED.Doodle+addEllipseToPath)
        * [.xForY(_r, _y)](#ED.Doodle+xForY) ⇒ <code>Float</code>
        * [.setScaleLevel(_level)](#ED.Doodle+setScaleLevel)
        * [.debug()](#ED.Doodle+debug)
    * [.Drawing](#ED.Drawing) : <code>object</code>
        * [.init()](#ED.Drawing+init)
        * [.replaceWithImage()](#ED.Drawing+replaceWithImage)
        * [.replaceWithBGImage(class_list, remove_ed_container)](#ED.Drawing+replaceWithBGImage)
        * [.preLoadImagesFrom(Relative)](#ED.Drawing+preLoadImagesFrom)
        * [.checkAllLoaded()](#ED.Drawing+checkAllLoaded)
        * [.registerForNotifications(_object, _methodName, _notificationList)](#ED.Drawing+registerForNotifications)
        * [.unRegisterForNotifications(_object)](#ED.Drawing+unRegisterForNotifications)
        * [.notify(_eventName, _object)](#ED.Drawing+notify)
        * [.loadDoodles(_id)](#ED.Drawing+loadDoodles)
        * [.load(_doodleSet)](#ED.Drawing+load)
        * [.save()](#ED.Drawing+save) ⇒ <code>String</code>
        * [.json()](#ED.Drawing+json) ⇒ <code>String</code>
        * [.drawAllDoodles()](#ED.Drawing+drawAllDoodles)
        * [.mouseover(_point)](#ED.Drawing+mouseover)
        * [.moveToFront()](#ED.Drawing+moveToFront)
        * [.moveToBack()](#ED.Drawing+moveToBack)
        * [.moveNextTo(_doodle, _className, _inFront)](#ED.Drawing+moveNextTo)
        * [.flipVer()](#ED.Drawing+flipVer)
        * [.flipHor()](#ED.Drawing+flipHor)
        * [.deleteDoodle(The)](#ED.Drawing+deleteDoodle)
        * [.deleteSelectedDoodle()](#ED.Drawing+deleteSelectedDoodle)
        * [.resetEyedraw()](#ED.Drawing+resetEyedraw)
        * [.setScaleForDrawingAndDoodles(level, eventName)](#ED.Drawing+setScaleForDrawingAndDoodles)
        * [.setScaleLevel(level)](#ED.Drawing+setScaleLevel)
        * [.toggleZoom()](#ED.Drawing+toggleZoom)
        * [.setSelectedDoodle(_element, _property)](#ED.Drawing+setSelectedDoodle)
        * [.deleteDoodleOfId()](#ED.Drawing+deleteDoodleOfId)
        * [.lock()](#ED.Drawing+lock)
        * [.unlock()](#ED.Drawing+unlock)
        * [.toggleHelp()](#ED.Drawing+toggleHelp)
        * [.deselectDoodles()](#ED.Drawing+deselectDoodles)
        * [.selectNextDoodle(_value)](#ED.Drawing+selectNextDoodle)
        * [.setDoodleAsSelected(_doodleId)](#ED.Drawing+setDoodleAsSelected)
        * [.selectDoodle(doodle)](#ED.Drawing+selectDoodle)
        * [.isReady()](#ED.Drawing+isReady)
        * [.addDoodle(_className, _parameterDefaults, _parameterBindings)](#ED.Drawing+addDoodle) ⇒ <code>Doodle</code>
        * [.addBindings(_bindingArray)](#ED.Drawing+addBindings)
        * [.addDeleteValues(_deleteValuesArray)](#ED.Drawing+addDeleteValues)
        * [.eventHandler(_type, _doodleId, _className, _elementId)](#ED.Drawing+eventHandler) ⇒ <code>Value</code>
        * [.updateBindings(_doodle)](#ED.Drawing+updateBindings)
        * [.hasDoodleOfClass(_className)](#ED.Drawing+hasDoodleOfClass) ⇒ <code>Bool</code>
        * [.numberOfDoodlesOfClass(_className)](#ED.Drawing+numberOfDoodlesOfClass) ⇒ <code>Int</code>
        * [.firstDoodleOfClass(_className)](#ED.Drawing+firstDoodleOfClass) ⇒ <code>Doodle</code>
        * [.lastDoodleOfClass(_className)](#ED.Drawing+lastDoodleOfClass) ⇒ <code>Doodle</code>
        * [.allDoodlesOfClass(_className)](#ED.Drawing+allDoodlesOfClass) ⇒ <code>Array</code>
        * [.setParameterValueForClass(_parameter, _className, _value)](#ED.Drawing+setParameterValueForClass)
        * [.doodleOfId(Id)](#ED.Drawing+doodleOfId) ⇒ <code>Doodle</code>
        * [.deleteAllDoodles()](#ED.Drawing+deleteAllDoodles)
        * [.deleteDoodlesOfClass(_className)](#ED.Drawing+deleteDoodlesOfClass)
        * [.setParameterForDoodle(_doodle, _parameter, _value)](#ED.Drawing+setParameterForDoodle)
        * [.setParameterForDoodleOfClass(_className, _parameter, _value)](#ED.Drawing+setParameterForDoodleOfClass)
        * [.totalDegreesExtent(_class)](#ED.Drawing+totalDegreesExtent) ⇒ <code>Int</code>
        * [.suppressReports()](#ED.Drawing+suppressReports)
        * [.reportData()](#ED.Drawing+reportData) ⇒ <code>Array</code>
        * [.report()](#ED.Drawing+report) ⇒ <code>String</code>
        * [.diagnosis()](#ED.Drawing+diagnosis) ⇒ <code>Array</code>
        * [.setEye(_eye)](#ED.Drawing+setEye)
        * [.clear()](#ED.Drawing+clear)
        * [.repaint()](#ED.Drawing+repaint)
        * [.innerAngle(_pointA, _pointM, _pointB)](#ED.Drawing+innerAngle) ⇒ <code>Float</code>
        * [.togglePointInLine()](#ED.Drawing+togglePointInLine)
        * [.nextDoodleId()](#ED.Drawing+nextDoodleId) ⇒ <code>Int</code>
        * ["click" (_point)](#ED.Drawing+event_click)
    * [.Report](#ED.Report) : <code>object</code>
        * [.inDetachment(_angle)](#ED.Report+inDetachment) ⇒ <code>Bool</code>
        * [.extent()](#ED.Report+extent) ⇒ <code>Array</code>
        * [.isMacOff()](#ED.Report+isMacOff) ⇒ <code>Bool</code>
    * [.View](#ED.View) : <code>object</code>

<a name="ED.getInstance"></a>

### ED.getInstance
Get eyedraw instance by drawingName.

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.TagCloud"></a>

### ED.TagCloud
**Kind**: static property of [<code>ED</code>](#ED)  
**Properties**

| Name | Description |
| --- | --- |
| Tag[ |  |
| Drawing |  |
| isEditable | Boolean |

<a name="ED.Checker"></a>

### ED.Checker : <code>object</code>
ED.Checker is used to track when eyedraws are "ready" and execute callbacks
when ready. An eyedraw is ready when all doodles have been loaded.

**Kind**: static namespace of [<code>ED</code>](#ED)  
<a name="ED.Controller"></a>

### ED.Controller : <code>object</code>
Namespace for EyeDraw Controller

**Kind**: static namespace of [<code>ED</code>](#ED)  
<a name="ED.Doodle"></a>

### ED.Doodle : <code>object</code>
Doodles are components of drawings which have built in knowledge of what they represent, and how to behave when manipulated;
Doodles are drawn in the 'doodle plane' consisting of 1001 pixel square grid with central origin (ie -500 to 500) and
are rendered in a canvas element using a combination of the affine transform of the host drawing, and the doodle's own transform.

**Kind**: static namespace of [<code>ED</code>](#ED)  

| Param | Type |
| --- | --- |
| _drawing | <code>Drawing</code> | 
| _parameterJSON | <code>Object</code> | 
| _order | <code>Int</code> | 
| linkedDoodleParameters | <code>Object</code> | 

**Properties**

| Name | Type | Description |
| --- | --- | --- |
| drawing | <code>Drawing</code> | Drawing to which this doodle belongs |
| originX | <code>Int</code> | X coordinate of origin in doodle plane |
| originY | <code>Int</code> | Y coordinate of origin in doodle plane |
| radius | <code>Float</code> | of doodle from origin (used for some rotatable doodles that are fixed at origin) |
| apexX | <code>Int</code> | X coordinate of apex in doodle plane |
| apexY | <code>Int</code> | Y coordinate of apex in doodle plane |
| scaleX | <code>Float</code> | Scale of doodle along X axis |
| scaleY | <code>Float</code> | Scale of doodle along Y axis |
| arc | <code>Float</code> | Angle of arc for doodles that extend in a circular fashion |
| rotation | <code>Float</code> | Angle of rotation from 12 o'clock |
| order | <code>Int</code> | Order in which doodle is drawn (0 first ie backmost layer) |
| squiggleArray | <code>Array</code> | Array containing squiggles (freehand drawings) |
| transform | <code>AffineTransform</code> | Affine transform which handles the doodle's position, scale and rotation |
| inverseTransform | <code>AffineTransform</code> | The inverse of transform |
| isLocked | <code>Bool</code> | True if doodle is locked (temporarily unselectable) |
| isSelectable | <code>Bool</code> | True if doodle is non-selectable |
| isShowHighlight | <code>Bool</code> | True if doodle shows a highlight when selected |
| willStaySelected | <code>Bool</code> | True if selection persists on mouseup |
| isDeletable | <code>Bool</code> | True if doodle can be deleted |
| isSaveable | <code>Bool</code> | Flag indicating whether doodle will be included in saved JSON string |
| isOrientated | <code>Bool</code> | True if doodle should always point to the centre (default = false) |
| isScaleable | <code>Bool</code> | True if doodle can be scaled. If false, doodle increases its arc angle |
| isSqueezable | <code>Bool</code> | True if scaleX and scaleY can be independently modifed (ie no fixed aspect ratio) |
| isMoveable | <code>Bool</code> | True if doodle can be moved. When combined with isOrientated allows automatic rotation. |
| isRotatable | <code>Bool</code> | True if doodle can be rotated |
| isDrawable | <code>Bool</code> | True if doodle accepts freehand drawings |
| isUnique | <code>Bool</code> | True if only one doodle of this class allowed in a drawing |
| isArcSymmetrical | <code>Bool</code> | True if changing arc does not change rotation |
| addAtBack | <code>Bool</code> | True if new doodles are added to the back of the drawing (ie first in array) |
| isPointInLine | <code>Bool</code> | True if centre of all doodles with this property should be connected by a line segment |
| snapToGrid | <code>Bool</code> | True if doodle should snap to a grid in doodle plane |
| snapToQuadrant | <code>Bool</code> | True if doodle should snap to a specific position in quadrant (defined in subclass) |
| snapToPoints | <code>Bool</code> | True if doodle should snap to one of a set of specific points |
| snapToAngles | <code>Bool</code> | True if doodle should snap to one of a set of specific rotation values |
| pointsArray | <code>Array</code> | Array of points to snap to |
| anglesArray | <code>Array</code> | Array of angles to snap to |
| willReport | <code>Bool</code> | True if doodle responds to a report request (can be used to suppress reports when not needed) |
| willSync | <code>Bool</code> | Flag used to indicate whether doodle will synchronise with another doodle |
| radius | <code>Float</code> | Distance from centre of doodle space, calculated for doodles with isRotable true |
| isSelected | <code>Bool</code> | True if doodle is currently selected |
| isBeingDragged | <code>Bool</code> | Flag indicating doodle is being dragged |
| draggingHandleIndex | <code>Int</code> | index of handle being dragged |
| draggingHandleRing | <code>Range</code> | Inner or outer ring of dragging handle |
| isClicked | <code>Bool</code> | Hit test flag |
| drawFunctionMode | <code>Enum</code> | Mode for boundary path |
| isFilled | <code>Bool</code> | True if boundary path is filled as well as stroked |
| showsToolTip | <code>Bool</code> | Shows a tooltip if true |
| frameCounter | <code>Int</code> | Keeps track of how many animation frames have been drawn |
| handleArray | <code>Array</code> | Array containing handles to be rendered |
| leftExtremity | <code>Point</code> | Point at left most extremity of doodle (used to calculate arc) |
| rightExtremity | <code>Point</code> | Point at right most extremity of doodle (used to calculate arc) |
| gridSpacing | <code>Int</code> | Separation of grid elements |
| gridDisplacementX | <code>Int</code> | Displacement of grid matrix from origin along x axis |
| gridDisplacementY | <code>Int</code> | Displacement of grid matrix from origin along y axis |
| version | <code>Float</code> | Version of doodle |


* [.Doodle](#ED.Doodle) : <code>object</code>
    * [.parseObjectString(_string, _type)](#ED.Doodle+parseObjectString)
    * [.setHandles()](#ED.Doodle+setHandles)
    * [.setPropertyDefaults()](#ED.Doodle+setPropertyDefaults)
    * [.setParameterDefaults()](#ED.Doodle+setParameterDefaults)
    * [.position()](#ED.Doodle+position)
    * [.willDelete()](#ED.Doodle+willDelete) ⇒ <code>Bool</code>
    * [.move(_x, _y)](#ED.Doodle+move)
    * [.orientation()](#ED.Doodle+orientation) ⇒ <code>Float</code>
    * [.draw(_point)](#ED.Doodle+draw)
    * [.drawHandles(_point)](#ED.Doodle+drawHandles)
    * [.drawBoundary(_point)](#ED.Doodle+drawBoundary)
    * [.drawHighlightExtras()](#ED.Doodle+drawHighlightExtras)
    * [.setDisplayOfParameterControls(_flag)](#ED.Doodle+setDisplayOfParameterControls)
    * [.groupDescription()](#ED.Doodle+groupDescription) ⇒ <code>String</code>
    * [.description()](#ED.Doodle+description) ⇒ <code>String</code>
    * [.groupDescriptionEnd()](#ED.Doodle+groupDescriptionEnd) ⇒ <code>String</code>
    * [.snomedCode()](#ED.Doodle+snomedCode) ⇒ <code>Int</code>
    * [.diagnosticHierarchy()](#ED.Doodle+diagnosticHierarchy) ⇒ <code>Int</code>
    * [.snomedCodes()](#ED.Doodle+snomedCodes) ⇒ <code>Array</code>
    * [.dependentParameterValues(_parameter)](#ED.Doodle+dependentParameterValues) ⇒ <code>Array</code>
    * [.updateDependentParameters(_parameter, _updateBindings)](#ED.Doodle+updateDependentParameters)
    * [.validateParameter(_parameter, _value, _trim)](#ED.Doodle+validateParameter) ⇒ <code>Array</code>
    * [.parameterControlElementId(_parameter)](#ED.Doodle+parameterControlElementId) ⇒ <code>String</code>
    * [.onSelection()](#ED.Doodle+onSelection)
    * [.onDeselection()](#ED.Doodle+onDeselection)
    * [.getControlElements()](#ED.Doodle+getControlElements) ⇒ <code>Array</code>
    * [.addControlBindings()](#ED.Doodle+addControlBindings)
    * [.showControlValidationMsg(_parameter, _valid)](#ED.Doodle+showControlValidationMsg)
    * [.showDoodleControls(controlDiv)](#ED.Doodle+showDoodleControls)
    * [.removeDoodleControls(controlDiv)](#ED.Doodle+removeDoodleControls)
    * [.parameterElement(_parameter)](#ED.Doodle+parameterElement) ⇒ <code>String</code>
    * [.setParameterWithAnimation(_parameter, _value, _updateBindings)](#ED.Doodle+setParameterWithAnimation)
    * [.setSimpleParameter(_parameter, _value)](#ED.Doodle+setSimpleParameter)
    * [.setParameterFromString(_parameter, _value, _updateBindings)](#ED.Doodle+setParameterFromString)
    * [.setOriginWithDisplacements(_first, _next)](#ED.Doodle+setOriginWithDisplacements)
    * [.setOriginWithRotations(_radius, _first, _next)](#ED.Doodle+setOriginWithRotations)
    * [.setRotationWithDisplacements(_first, _next)](#ED.Doodle+setRotationWithDisplacements)
    * [.deselect()](#ED.Doodle+deselect)
    * [.getParameter(_parameter)](#ED.Doodle+getParameter) ⇒ <code>String</code>
    * [.increment(_parameter, _value, _updateBindings)](#ED.Doodle+increment)
    * [.addBinding(_parameter, _fieldParameters)](#ED.Doodle+addBinding)
    * [.removeBinding(_parameter)](#ED.Doodle+removeBinding)
    * [.clockHour(_Offset)](#ED.Doodle+clockHour) ⇒ <code>Int</code>
    * [.quadrant()](#ED.Doodle+quadrant) ⇒ <code>String</code>
    * [.degrees()](#ED.Doodle+degrees) ⇒ <code>Int</code>
    * [.clockHourExtent()](#ED.Doodle+clockHourExtent) ⇒ <code>Int</code>
    * [.degreesExtent()](#ED.Doodle+degreesExtent) ⇒ <code>Int</code>
    * [.locationRelativeToDisc()](#ED.Doodle+locationRelativeToDisc) ⇒ <code>String</code>
    * [.locationRelativeToFovea()](#ED.Doodle+locationRelativeToFovea) ⇒ <code>String</code>
    * [.addSquiggle()](#ED.Doodle+addSquiggle)
    * [.addPointToSquiggle(_point)](#ED.Doodle+addPointToSquiggle)
    * [.completeSquiggle()](#ED.Doodle+completeSquiggle)
    * [.calculateArc()](#ED.Doodle+calculateArc) ⇒
    * [.nearestPointTo(_point)](#ED.Doodle+nearestPointTo) ⇒ <code>ED.Point</code>
    * [.nearestAngleTo(_angle)](#ED.Doodle+nearestAngleTo) ⇒ <code>Float</code>
    * [.nearestArcTo(_arc)](#ED.Doodle+nearestArcTo) ⇒ <code>Float</code>
    * [.json()](#ED.Doodle+json) ⇒ <code>String</code>
    * [.drawSpot(_ctx, _x, _y, _r, _colour)](#ED.Doodle+drawSpot)
    * [.drawCircle(_ctx, _x, _y, _r, _fillColour, _lineWidth, _strokeColour)](#ED.Doodle+drawCircle)
    * [.drawLine(_ctx, _x1, _y1, _x2, _y2, _w, _colour)](#ED.Doodle+drawLine)
    * [.drawLaserSpot(_ctx, _x, _y)](#ED.Doodle+drawLaserSpot)
    * [.drawNFLHaem(_ctx, _x, _y)](#ED.Doodle+drawNFLHaem)
    * [.addEllipseToPath(_ctx, _x, _y, _w, _h)](#ED.Doodle+addEllipseToPath)
    * [.xForY(_r, _y)](#ED.Doodle+xForY) ⇒ <code>Float</code>
    * [.setScaleLevel(_level)](#ED.Doodle+setScaleLevel)
    * [.debug()](#ED.Doodle+debug)

<a name="ED.Doodle+parseObjectString"></a>

#### doodle.parseObjectString(_string, _type)
Parses JSON string to reconstitute parameters which are entries in this.parameterObjectTypeArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _string | <code>String</code> | String containing object from JSON string |
| _type | <code>String</code> | Type of object |

<a name="ED.Doodle+setHandles"></a>

#### doodle.setHandles()
Sets default handle attributes (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+setPropertyDefaults"></a>

#### doodle.setPropertyDefaults()
Sets default properties (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+setParameterDefaults"></a>

#### doodle.setParameterDefaults()
Sets default parameters (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+position"></a>

#### doodle.position()
Sets position in array relative to other relevant doodles (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+willDelete"></a>

#### doodle.willDelete() ⇒ <code>Bool</code>
Called on attempt to delete doodle, and returns permission (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Bool</code> - True if OK to delete  
<a name="ED.Doodle+move"></a>

#### doodle.move(_x, _y)
Moves doodle and adjusts rotation as appropriate

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _x | <code>Float</code> | Distance to move along x axis in doodle plane |
| _y | <code>Float</code> | Distance to move along y axis in doodle plane |

<a name="ED.Doodle+orientation"></a>

#### doodle.orientation() ⇒ <code>Float</code>
Calculates orientation based on x and y coordinates of doodle

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Float</code> - Orientation in radians  
<a name="ED.Doodle+draw"></a>

#### doodle.draw(_point)
Draws doodle or performs a hit test if a Point parameter is passed

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | Optional point in canvas plane, passed if performing hit test |

<a name="ED.Doodle+drawHandles"></a>

#### doodle.drawHandles(_point)
Draws selection handles and sets dragging mode which is determined by which handle and part of handle is selected
Function either performs a hit test or draws the handles depending on whether a valid Point object is passed

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | Optional point in canvas plane, passed if performing hit test |

<a name="ED.Doodle+drawBoundary"></a>

#### doodle.drawBoundary(_point)
Draws the boundary path or performs a hit test if a Point parameter is passed

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | Optional point in canvas plane, passed if performing hit test |

<a name="ED.Doodle+drawHighlightExtras"></a>

#### doodle.drawHighlightExtras()
Draws extra items if the doodle is highlighted

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+setDisplayOfParameterControls"></a>

#### doodle.setDisplayOfParameterControls(_flag)
Shows doodle parameter controls. Doodle must set display:true in parameterValidationArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _flag | <code>Bool</code> | Flag determining whether display is shown or not shown |

<a name="ED.Doodle+groupDescription"></a>

#### doodle.groupDescription() ⇒ <code>String</code>
Returns a String which, if not empty, determines the root descriptions of multiple instances of the doodle

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Group description  
<a name="ED.Doodle+description"></a>

#### doodle.description() ⇒ <code>String</code>
Returns a string containing a text description of the doodle (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Description of doodle  
<a name="ED.Doodle+groupDescriptionEnd"></a>

#### doodle.groupDescriptionEnd() ⇒ <code>String</code>
Returns a String which, if not empty, determines the suffix following a group description

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Group description end  
<a name="ED.Doodle+snomedCode"></a>

#### doodle.snomedCode() ⇒ <code>Int</code>
Returns the SnoMed code of the doodle (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - SnoMed code of entity representated by doodle  
<a name="ED.Doodle+diagnosticHierarchy"></a>

#### doodle.diagnosticHierarchy() ⇒ <code>Int</code>
Returns a number indicating position in a hierarchy of diagnoses from 0 to 9 (highest) (overridden by subclasses)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Position in diagnostic hierarchy  
<a name="ED.Doodle+snomedCodes"></a>

#### doodle.snomedCodes() ⇒ <code>Array</code>
Should be overridden for doodles that can provide multiple SNOMEDs - each should be paired with with a
diagnostic hierarchy value for appropriate ordering.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+dependentParameterValues"></a>

#### doodle.dependentParameterValues(_parameter) ⇒ <code>Array</code>
Calculates values of dependent parameters. This function embodies the relationship between simple and derived parameters
The returned parameters are animated if their 'animate' property is set to true

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Array</code> - Associative array of values of dependent parameters  
**Value**: <code>Undefined</code> _value Value of parameter to calculate  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter that has changed |

<a name="ED.Doodle+updateDependentParameters"></a>

#### doodle.updateDependentParameters(_parameter, _updateBindings)
Updates dependent parameters

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter for which dependent parameters will be updated |
| _updateBindings | <code>Boolean</code> | Update the doodle form control bindings? |

<a name="ED.Doodle+validateParameter"></a>

#### doodle.validateParameter(_parameter, _value, _trim) ⇒ <code>Array</code>
Validates the value of a parameter, and returns it in appropriate format
If value is invalid, returns a constrained value or the original value
Called by event handlers of HTML elements

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Array</code> - Array containing a bool indicating validity, and the correctly formatted value of the parameter  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| _parameter | <code>String</code> |  | Name of the parameter |
| _value | <code>Undefined</code> |  | Value of the parameter to validate |
| _trim | <code>Boolean</code> | <code>true</code> | Trim the value prior to validation |

<a name="ED.Doodle+parameterControlElementId"></a>

#### doodle.parameterControlElementId(_parameter) ⇒ <code>String</code>
Generates a unique id for a control element bound to a parameter ***TODO*** improve this

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - ID for a control element  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of the parameter |

<a name="ED.Doodle+onSelection"></a>

#### doodle.onSelection()
Runs when doodle is selected by the user

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+onDeselection"></a>

#### doodle.onDeselection()
Runs when doodle is deselected by the user

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+getControlElements"></a>

#### doodle.getControlElements() ⇒ <code>Array</code>
Creates an array of control elements

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Array</code> - The array of elements.  
<a name="ED.Doodle+addControlBindings"></a>

#### doodle.addControlBindings()
Add bindings to the control elements.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+showControlValidationMsg"></a>

#### doodle.showControlValidationMsg(_parameter, _valid)
Show a validation msg for a param that has a bound field control, only if the
associated form elements exist.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Parameter name |
| _valid | <code>Boolean</code> | Is the parameter value valid? |

<a name="ED.Doodle+showDoodleControls"></a>

#### doodle.showDoodleControls(controlDiv)
Generate and append the control elements to the DOM.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| controlDiv | <code>HTMLElement</code> | The container element. |

<a name="ED.Doodle+removeDoodleControls"></a>

#### doodle.removeDoodleControls(controlDiv)
Remove controls elements.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| controlDiv | <code>HTMLElement</code> | The container element. |

<a name="ED.Doodle+parameterElement"></a>

#### doodle.parameterElement(_parameter) ⇒ <code>String</code>
Creates an element for parameter in the doodle control bar

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - _id ID for a control element  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of the parameter |

<a name="ED.Doodle+setParameterWithAnimation"></a>

#### doodle.setParameterWithAnimation(_parameter, _value, _updateBindings)
Attempts to animate a change in value of a parameter

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _value | <code>String</code> | New value of parameter |
| _updateBindings | <code>Boolean</code> | Update the doodle form control bindings? We don't want to update the bindings if the new param values originated from the bound controls. |

<a name="ED.Doodle+setSimpleParameter"></a>

#### doodle.setSimpleParameter(_parameter, _value)
Set the value of a doodle's parameter directly, and triggers a notification

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _value | <code>Undefined</code> | New value of parameter |

<a name="ED.Doodle+setParameterFromString"></a>

#### doodle.setParameterFromString(_parameter, _value, _updateBindings)
Set the value of a doodle's parameter from a string format following validation

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _value | <code>String</code> | New value of parameter |
| _updateBindings | <code>Boolean</code> | Update form element bindings? |

<a name="ED.Doodle+setOriginWithDisplacements"></a>

#### doodle.setOriginWithDisplacements(_first, _next)
Set the value of a doodle's origin to avoid overlapping other doodles

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _first | <code>String</code> | Displacement of first doodle |
| _next | <code>String</code> | Displacement of subsequent doodles |

<a name="ED.Doodle+setOriginWithRotations"></a>

#### doodle.setOriginWithRotations(_radius, _first, _next)
Set the value of a doodle's origin as if rotating

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _radius | <code>Int</code> | The radius of rotation |
| _first | <code>Int</code> | Rotation in degrees of first doodle anticlockwise right eye, clockwise left eye |
| _next | <code>Int</code> | Additional rotation of subsequent doodles |

<a name="ED.Doodle+setRotationWithDisplacements"></a>

#### doodle.setRotationWithDisplacements(_first, _next)
Set the value of a doodle's rotation to avoid overlapping other doodles

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _first | <code>int</code> | Rotation in degrees of first doodle anticlockwise right eye, clockwise left eye |
| _next | <code>int</code> | Additional rotation of subsequent doodles |

<a name="ED.Doodle+deselect"></a>

#### doodle.deselect()
Deselects doodle

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+getParameter"></a>

#### doodle.getParameter(_parameter) ⇒ <code>String</code>
Returns parameter values in validated string format

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Value of parameter  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |

<a name="ED.Doodle+increment"></a>

#### doodle.increment(_parameter, _value, _updateBindings)
Uses a timeout to call itself and produce the animation

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _value | <code>String</code> | New value of parameter |
| _updateBindings | <code>Boolean</code> | Update the doodle form control bindings? |

<a name="ED.Doodle+addBinding"></a>

#### doodle.addBinding(_parameter, _fieldParameters)
Adds a binding to the doodle. Only derived parameters can be bound

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter to be bound |
| _fieldParameters | <code>String</code> | Details of bound HTML element |

<a name="ED.Doodle+removeBinding"></a>

#### doodle.removeBinding(_parameter)
Removes a binding from a doodle

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter whosse binding is to be removed |

<a name="ED.Doodle+clockHour"></a>

#### doodle.clockHour(_Offset) ⇒ <code>Int</code>
Returns the roation converted to clock hours

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Clock hour from 1 to 12  

| Param | Type | Description |
| --- | --- | --- |
| _Offset | <code>Int</code> | Optional integer offset (1 to 11) |

<a name="ED.Doodle+quadrant"></a>

#### doodle.quadrant() ⇒ <code>String</code>
Returns the quadrant of a doodle based on origin coordinates

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Description of quadrant  
<a name="ED.Doodle+degrees"></a>

#### doodle.degrees() ⇒ <code>Int</code>
Returns the rotation converted to degrees

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Degrees from 0 to 360  
<a name="ED.Doodle+clockHourExtent"></a>

#### doodle.clockHourExtent() ⇒ <code>Int</code>
Returns the extent converted to clock hours

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Clock hour from 1 to 12  
<a name="ED.Doodle+degreesExtent"></a>

#### doodle.degreesExtent() ⇒ <code>Int</code>
Returns the extent converted to degrees

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Int</code> - Extent 0 to 360 degrees  
<a name="ED.Doodle+locationRelativeToDisc"></a>

#### doodle.locationRelativeToDisc() ⇒ <code>String</code>
Returns the location relative to the disc

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Text description of location  
<a name="ED.Doodle+locationRelativeToFovea"></a>

#### doodle.locationRelativeToFovea() ⇒ <code>String</code>
Returns the location relative to the fovea

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - Text description of location  
<a name="ED.Doodle+addSquiggle"></a>

#### doodle.addSquiggle()
Adds a new squiggle to the doodle's squiggle array

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+addPointToSquiggle"></a>

#### doodle.addPointToSquiggle(_point)
Adds a point to the active squiggle (the last in the squiggle array)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | The point in the doodle plane to be added |

<a name="ED.Doodle+completeSquiggle"></a>

#### doodle.completeSquiggle()
Complete the active squiggle (last in the array)

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Doodle+calculateArc"></a>

#### doodle.calculateArc() ⇒
Calculates arc for doodles without a natural arc value

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: Arc value in radians  
<a name="ED.Doodle+nearestPointTo"></a>

#### doodle.nearestPointTo(_point) ⇒ <code>ED.Point</code>
Finds the nearest point in the doodle pointsArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>ED.Point</code> - The nearest point  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>ED.Point</code> | The point to test |

<a name="ED.Doodle+nearestAngleTo"></a>

#### doodle.nearestAngleTo(_angle) ⇒ <code>Float</code>
Finds the nearest angle in the doodle anglesArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Float</code> - The nearest angle  

| Param | Type | Description |
| --- | --- | --- |
| _angle | <code>Float</code> | The angle to test |

<a name="ED.Doodle+nearestArcTo"></a>

#### doodle.nearestArcTo(_arc) ⇒ <code>Float</code>
Finds the nearest arc in the doodle arcArray

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Float</code> - The nearest angle  

| Param | Type | Description |
| --- | --- | --- |
| _arc | <code>Float</code> | The angle to test |

<a name="ED.Doodle+json"></a>

#### doodle.json() ⇒ <code>String</code>
Returns a doodle in JSON format

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>String</code> - A JSON encoded string representing the variable properties of the doodle  
<a name="ED.Doodle+drawSpot"></a>

#### doodle.drawSpot(_ctx, _x, _y, _r, _colour)
Draws a circular spot with given parameters

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |
| _r | <code>Float</code> | Radius |
| _colour | <code>String</code> | String containing colour |

<a name="ED.Doodle+drawCircle"></a>

#### doodle.drawCircle(_ctx, _x, _y, _r, _fillColour, _lineWidth, _strokeColour)
Draws a circle with given parameters

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |
| _r | <code>Float</code> | Radius |
| _fillColour | <code>String</code> | String containing fill colour |
| _lineWidth | <code>Int</code> | Line width in pixels |
| _strokeColour | <code>String</code> | String containing stroke colour |

<a name="ED.Doodle+drawLine"></a>

#### doodle.drawLine(_ctx, _x1, _y1, _x2, _y2, _w, _colour)
Draws a line with given parameters

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x1 | <code>Float</code> | X-coordinate of origin |
| _y1 | <code>Float</code> | Y-coordinate of origin |
| _x2 | <code>Float</code> | X-coordinate of origin |
| _y2 | <code>Float</code> | Y-coordinate of origin |
| _w | <code>Float</code> | Width of line |
| _colour | <code>String</code> | String containing colour |

<a name="ED.Doodle+drawLaserSpot"></a>

#### doodle.drawLaserSpot(_ctx, _x, _y)
Draws a laser spot

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |

<a name="ED.Doodle+drawNFLHaem"></a>

#### doodle.drawNFLHaem(_ctx, _x, _y)
Draws a haemorrhage orientated to be parallel to nerve fibre layer

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |

<a name="ED.Doodle+addEllipseToPath"></a>

#### doodle.addEllipseToPath(_ctx, _x, _y, _w, _h)
Adds an ellipse to a path

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _ctx | <code>Object</code> | Context of canvas |
| _x | <code>Float</code> | X-coordinate of origin |
| _y | <code>Float</code> | Y-coordinate of origin |
| _w | <code>Float</code> | Width |
| _h | <code>Float</code> | Height |

<a name="ED.Doodle+xForY"></a>

#### doodle.xForY(_r, _y) ⇒ <code>Float</code>
Returns the x coordinate of a point given its y and the radius

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
**Returns**: <code>Float</code> - x coordinate of point  

| Param | Type | Description |
| --- | --- | --- |
| _r | <code>Float</code> | Radius to point |
| _y | <code>Float</code> | y coordinate of point |

<a name="ED.Doodle+setScaleLevel"></a>

#### doodle.setScaleLevel(_level)
Set the scale level.

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  

| Param | Type | Description |
| --- | --- | --- |
| _level | <code>Number</code> | The scaling level. |

<a name="ED.Doodle+debug"></a>

#### doodle.debug()
Outputs doodle information to the console

**Kind**: instance method of [<code>Doodle</code>](#ED.Doodle)  
<a name="ED.Drawing"></a>

### ED.Drawing : <code>object</code>
A Drawing consists of one canvas element displaying one or more doodles;
Doodles are drawn in the 'doodle plane' consisting of a (nominal) 1001 pixel square grid -500 to 500) with central origin, and negative Y upwards
Affine transforms are used to convert points in the doodle plane to the canvas plane, the plane of the canvas element;
Each doodle contains additional transforms to handle individual position, rotation, and scale.

**Kind**: static namespace of [<code>ED</code>](#ED)  

| Param | Type | Description |
| --- | --- | --- |
| _canvas | <code>Canvas</code> | Canvas element |
| _eye | <code>Eye</code> | Right or left eye |
| _idSuffix | <code>String</code> | String suffix to identify HTML elements related to this drawing |
| _isEditable | <code>Bool</code> | Flag indicating whether canvas is editable or not |
| _options | <code>Array</code> | Associative array of optional parameters |

**Properties**

| Name | Type | Description |
| --- | --- | --- |
| canvas | <code>Canvas</code> | A canvas element used to edit and display the drawing |
| eye | <code>Eye</code> | Right or left eye (some doodles display differently according to side) |
| isEditable | <code>Bool</code> | Flag indicating whether canvas is editable or not |
| context | <code>Context</code> | The 2d context of the canvas element |
| doodleArray | <code>Array</code> | Array of doodles in the drawing |
| transform | <code>AffineTransform</code> | Transform converts doodle plane -> canvas plane |
| inverseTransform | <code>AffineTransform</code> | Inverse transform converts canvas plane -> doodle plane |
| selectedDoodle | <code>Doodle</code> | The currently selected doodle, null if no selection |
| mouseIsDown | <code>Bool</code> | Flag indicating whether mouse is down in canvas |
| mode | <code>Mode</code> | The current mouse dragging mode |
| lastMousePosition | <code>Point</code> | Last position of mouse in canvas coordinates |
| image | <code>Image</code> | Optional background image |
| doubleClickMilliSeconds | <code>Int</code> | Duration of double click |
| newPointOnClick | <code>Bool</code> | Flag indicating whether a mouse click will create a new PointInLine doodle |
| completeLine | <code>Bool</code> | Flag indicating whether to draw an additional line to the first PointInLine doodle |
| scale | <code>Float</code> | Scaling of transformation from canvas to doodle planes, preserving aspect ratio and maximising doodle plnae |
| globalScaleFactor | <code>Float</code> | Factor used to scale all added doodles to this drawing, defaults to 1 |
| scrollValue | <code>Int</code> | Current value of scrollFactor |
| lastDoodleId | <code>Int</code> | id of last doodle to be added |
| isActive | <code>Bool</code> | Flag indicating that the mouse is interacting with the drawing |
| isNew | <code>Bool</code> | Flag indicating that the drawing is new (false after doodles loaded from an input string) |
| isReady | <code>Bool</code> | Flag indicating that the drawing has finished loading (set by widget controller) |
| showDoodleControls | <code>Bool</code> | Flag indicating whether doodles should display controls when selected |
| scaleOn | <code>Float</code> | Options for setting scale to either width or height |


* [.Drawing](#ED.Drawing) : <code>object</code>
    * [.init()](#ED.Drawing+init)
    * [.replaceWithImage()](#ED.Drawing+replaceWithImage)
    * [.replaceWithBGImage(class_list, remove_ed_container)](#ED.Drawing+replaceWithBGImage)
    * [.preLoadImagesFrom(Relative)](#ED.Drawing+preLoadImagesFrom)
    * [.checkAllLoaded()](#ED.Drawing+checkAllLoaded)
    * [.registerForNotifications(_object, _methodName, _notificationList)](#ED.Drawing+registerForNotifications)
    * [.unRegisterForNotifications(_object)](#ED.Drawing+unRegisterForNotifications)
    * [.notify(_eventName, _object)](#ED.Drawing+notify)
    * [.loadDoodles(_id)](#ED.Drawing+loadDoodles)
    * [.load(_doodleSet)](#ED.Drawing+load)
    * [.save()](#ED.Drawing+save) ⇒ <code>String</code>
    * [.json()](#ED.Drawing+json) ⇒ <code>String</code>
    * [.drawAllDoodles()](#ED.Drawing+drawAllDoodles)
    * [.mouseover(_point)](#ED.Drawing+mouseover)
    * [.moveToFront()](#ED.Drawing+moveToFront)
    * [.moveToBack()](#ED.Drawing+moveToBack)
    * [.moveNextTo(_doodle, _className, _inFront)](#ED.Drawing+moveNextTo)
    * [.flipVer()](#ED.Drawing+flipVer)
    * [.flipHor()](#ED.Drawing+flipHor)
    * [.deleteDoodle(The)](#ED.Drawing+deleteDoodle)
    * [.deleteSelectedDoodle()](#ED.Drawing+deleteSelectedDoodle)
    * [.resetEyedraw()](#ED.Drawing+resetEyedraw)
    * [.setScaleForDrawingAndDoodles(level, eventName)](#ED.Drawing+setScaleForDrawingAndDoodles)
    * [.setScaleLevel(level)](#ED.Drawing+setScaleLevel)
    * [.toggleZoom()](#ED.Drawing+toggleZoom)
    * [.setSelectedDoodle(_element, _property)](#ED.Drawing+setSelectedDoodle)
    * [.deleteDoodleOfId()](#ED.Drawing+deleteDoodleOfId)
    * [.lock()](#ED.Drawing+lock)
    * [.unlock()](#ED.Drawing+unlock)
    * [.toggleHelp()](#ED.Drawing+toggleHelp)
    * [.deselectDoodles()](#ED.Drawing+deselectDoodles)
    * [.selectNextDoodle(_value)](#ED.Drawing+selectNextDoodle)
    * [.setDoodleAsSelected(_doodleId)](#ED.Drawing+setDoodleAsSelected)
    * [.selectDoodle(doodle)](#ED.Drawing+selectDoodle)
    * [.isReady()](#ED.Drawing+isReady)
    * [.addDoodle(_className, _parameterDefaults, _parameterBindings)](#ED.Drawing+addDoodle) ⇒ <code>Doodle</code>
    * [.addBindings(_bindingArray)](#ED.Drawing+addBindings)
    * [.addDeleteValues(_deleteValuesArray)](#ED.Drawing+addDeleteValues)
    * [.eventHandler(_type, _doodleId, _className, _elementId)](#ED.Drawing+eventHandler) ⇒ <code>Value</code>
    * [.updateBindings(_doodle)](#ED.Drawing+updateBindings)
    * [.hasDoodleOfClass(_className)](#ED.Drawing+hasDoodleOfClass) ⇒ <code>Bool</code>
    * [.numberOfDoodlesOfClass(_className)](#ED.Drawing+numberOfDoodlesOfClass) ⇒ <code>Int</code>
    * [.firstDoodleOfClass(_className)](#ED.Drawing+firstDoodleOfClass) ⇒ <code>Doodle</code>
    * [.lastDoodleOfClass(_className)](#ED.Drawing+lastDoodleOfClass) ⇒ <code>Doodle</code>
    * [.allDoodlesOfClass(_className)](#ED.Drawing+allDoodlesOfClass) ⇒ <code>Array</code>
    * [.setParameterValueForClass(_parameter, _className, _value)](#ED.Drawing+setParameterValueForClass)
    * [.doodleOfId(Id)](#ED.Drawing+doodleOfId) ⇒ <code>Doodle</code>
    * [.deleteAllDoodles()](#ED.Drawing+deleteAllDoodles)
    * [.deleteDoodlesOfClass(_className)](#ED.Drawing+deleteDoodlesOfClass)
    * [.setParameterForDoodle(_doodle, _parameter, _value)](#ED.Drawing+setParameterForDoodle)
    * [.setParameterForDoodleOfClass(_className, _parameter, _value)](#ED.Drawing+setParameterForDoodleOfClass)
    * [.totalDegreesExtent(_class)](#ED.Drawing+totalDegreesExtent) ⇒ <code>Int</code>
    * [.suppressReports()](#ED.Drawing+suppressReports)
    * [.reportData()](#ED.Drawing+reportData) ⇒ <code>Array</code>
    * [.report()](#ED.Drawing+report) ⇒ <code>String</code>
    * [.diagnosis()](#ED.Drawing+diagnosis) ⇒ <code>Array</code>
    * [.setEye(_eye)](#ED.Drawing+setEye)
    * [.clear()](#ED.Drawing+clear)
    * [.repaint()](#ED.Drawing+repaint)
    * [.innerAngle(_pointA, _pointM, _pointB)](#ED.Drawing+innerAngle) ⇒ <code>Float</code>
    * [.togglePointInLine()](#ED.Drawing+togglePointInLine)
    * [.nextDoodleId()](#ED.Drawing+nextDoodleId) ⇒ <code>Int</code>
    * ["click" (_point)](#ED.Drawing+event_click)

<a name="ED.Drawing+init"></a>

#### drawing.init()
Carries out initialisation of drawing (called after a controller has been instantiated to ensure notification)

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+replaceWithImage"></a>

#### drawing.replaceWithImage()
Replaces the canvas element inline with a PNG image, useful for printing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+replaceWithBGImage"></a>

#### drawing.replaceWithBGImage(class_list, remove_ed_container)
Replaces the Eyedraw canvas inline with a div containing a background image. This can be used to create a static image that
can dynamically scale with the generated container.

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| class_list | <code>String</code> | String of CSS classes to append to the container. |
| remove_ed_container | <code>boolean</code> | true if the Eyedraw container needs to be removed after generating the div container; otherwise false. |

<a name="ED.Drawing+preLoadImagesFrom"></a>

#### drawing.preLoadImagesFrom(Relative)
Preloads image files

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| Relative | <code>String</code> | path to directory where images are stored |

<a name="ED.Drawing+checkAllLoaded"></a>

#### drawing.checkAllLoaded()
Checks all images are loaded then sends a notification

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+registerForNotifications"></a>

#### drawing.registerForNotifications(_object, _methodName, _notificationList)
Registers an object to receive notifications

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _object | <code>Object</code> | The object requesting notification |
| _methodName | <code>String</code> | The method in the receiving object which is called for a notification. Defaults to 'notificationHandler' |
| _notificationList | <code>Array</code> | Array of strings listing the notifications the object is interested in. If empty, receives all. |

<a name="ED.Drawing+unRegisterForNotifications"></a>

#### drawing.unRegisterForNotifications(_object)
Unregisters an object for notifications	***TODO*** Need method of identifying objects for this to work

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _object | <code>object</code> | The object requesting notification |

<a name="ED.Drawing+notify"></a>

#### drawing.notify(_eventName, _object)
Send notifications to all registered objects

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _eventName | <code>String</code> | Name of event |
| _object | <code>Object</code> | An optional object which may accompany an event containing additional information |

<a name="ED.Drawing+loadDoodles"></a>

#### drawing.loadDoodles(_id)
Loads doodles from an HTML element

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _id | <code>string</code> | Id of HTML input element containing JSON data |

<a name="ED.Drawing+load"></a>

#### drawing.load(_doodleSet)
Loads doodles from passed set in JSON format into doodleArray

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodleSet | <code>Set</code> | Set of doodles from server |

<a name="ED.Drawing+save"></a>

#### drawing.save() ⇒ <code>String</code>
Creates string containing drawing data in JSON format with surrounding square brackets

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>String</code> - Serialized data in JSON format with surrounding square brackets  
<a name="ED.Drawing+json"></a>

#### drawing.json() ⇒ <code>String</code>
Creates string containing drawing data in JSON format

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>String</code> - Serialized data in JSON format  
<a name="ED.Drawing+drawAllDoodles"></a>

#### drawing.drawAllDoodles()
Draws all doodles for this drawing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+mouseover"></a>

#### drawing.mouseover(_point)
Responds to mouse out event in canvas, stopping dragging operation

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | coordinates of mouse in canvas plane |

<a name="ED.Drawing+moveToFront"></a>

#### drawing.moveToFront()
Moves selected doodle to front

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+moveToBack"></a>

#### drawing.moveToBack()
Moves selected doodle to back

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+moveNextTo"></a>

#### drawing.moveNextTo(_doodle, _className, _inFront)
Moves a doodle next to the first doodle of the passed class name

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodle | <code>Doodle</code> | The doodle to move |
| _className | <code>String</code> | Classname of doodle to move next to |
| _inFront | <code>Bool</code> | True if doodle placed in front, otherwise behind |

<a name="ED.Drawing+flipVer"></a>

#### drawing.flipVer()
Flips the doodle around a vertical axis

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+flipHor"></a>

#### drawing.flipHor()
Flips the doodle around a horizontal axis

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+deleteDoodle"></a>

#### drawing.deleteDoodle(The)
Deletes a doodle

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| The | <code>Doodle</code> | doodle to be deleted |

<a name="ED.Drawing+deleteSelectedDoodle"></a>

#### drawing.deleteSelectedDoodle()
Deletes currently selected doodle

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+resetEyedraw"></a>

#### drawing.resetEyedraw()
Resets the eyedraw canvas completely including any related form inputs

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+setScaleForDrawingAndDoodles"></a>

#### drawing.setScaleForDrawingAndDoodles(level, eventName)
Set the scale level for drawing and all doodles

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| level | <code>Number</code> | Scale level. |
| eventName | <code>String</code> | Event name to notify. |

<a name="ED.Drawing+setScaleLevel"></a>

#### drawing.setScaleLevel(level)
This should be called only once the drawing is ready.

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| level | <code>Number</code> | [description] |

<a name="ED.Drawing+toggleZoom"></a>

#### drawing.toggleZoom()
Toggles the scale level of the drawing.
We're only supporting two zoom levels: "in" and "out".

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+setSelectedDoodle"></a>

#### drawing.setSelectedDoodle(_element, _property)
Sets a property on currently selected doodle NB currently only supports boolean properties

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _element | <code>Object</code> | An HTML element which called this function |
| _property | <code>String</code> | The name of the property to switch |

<a name="ED.Drawing+deleteDoodleOfId"></a>

#### drawing.deleteDoodleOfId()
Deletes doodle with selected id

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+lock"></a>

#### drawing.lock()
Locks selected doodle

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+unlock"></a>

#### drawing.unlock()
Unlocks all doodles

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+toggleHelp"></a>

#### drawing.toggleHelp()
Toggle doodle help text

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+deselectDoodles"></a>

#### drawing.deselectDoodles()
Deselect any selected doodles

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+selectNextDoodle"></a>

#### drawing.selectNextDoodle(_value)
Use scroll to select next doodle in array (From an idea of Adrian Duke)

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _value | <code>Int</code> | Value of scroll wheel |

<a name="ED.Drawing+setDoodleAsSelected"></a>

#### drawing.setDoodleAsSelected(_doodleId)
Sets a doodle as selected

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodleId | <code>Int</code> | Value of scroll wheel |

<a name="ED.Drawing+selectDoodle"></a>

#### drawing.selectDoodle(doodle)
Mark a doodle as selected

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type |
| --- | --- |
| doodle | [<code>Doodle</code>](#ED.Doodle) | 

<a name="ED.Drawing+isReady"></a>

#### drawing.isReady()
Marks the doodle as 'unmodified' so we can catch an event when it gets modified by the user

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+addDoodle"></a>

#### drawing.addDoodle(_className, _parameterDefaults, _parameterBindings) ⇒ <code>Doodle</code>
Adds a doodle to the array

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Doodle</code> - The newly added doodle  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Class name of doodle |
| _parameterDefaults | <code>Array</code> | Array of key value pairs containing default values or parameters |
| _parameterBindings | <code>Array</code> | Array of key value pairs. Key is element id, value is parameter to bind to |

<a name="ED.Drawing+addBindings"></a>

#### drawing.addBindings(_bindingArray)
Takes array of bindings, and adds them to the corresponding doodles. Adds an event listener to create a doodle if it does not exist

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _bindingArray | <code>Array</code> | Associative array. Key is className, and each value is an array with key: parameter name, value: elementId |

<a name="ED.Drawing+addDeleteValues"></a>

#### drawing.addDeleteValues(_deleteValuesArray)
Takes an array of key value pairs and adds them to the boundElementDeleteValueArray

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _deleteValuesArray | <code>Array</code> | Associative array. Key is elementId, and value the value corresponding to an absent doodle |

<a name="ED.Drawing+eventHandler"></a>

#### drawing.eventHandler(_type, _doodleId, _className, _elementId) ⇒ <code>Value</code>
Called by events attached to HTML elements such as <input>

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Value</code> - The current value of the element  

| Param | Type | Description |
| --- | --- | --- |
| _type | <code>String</code> | Type of event, only onchange is currently implemented |
| _doodleId | <code>Int</code> | The id of the doodle containing the binding |
| _className | <code>String</code> | The class name of the doodle containing the binding (for recreation if deleted) |
| _elementId | <code>String</code> | The id attribute of the element |

<a name="ED.Drawing+updateBindings"></a>

#### drawing.updateBindings(_doodle)
Updates value of bound elements to the selected doodle. Called by methods which change parameter values

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodle | [<code>Doodle</code>](#ED.Doodle) | Optional doodle object to update drawings without a selected doodle |

<a name="ED.Drawing+hasDoodleOfClass"></a>

#### drawing.hasDoodleOfClass(_className) ⇒ <code>Bool</code>
Test if doodle of a class exists in drawing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Bool</code> - True is a doodle of the class exists, otherwise false  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+numberOfDoodlesOfClass"></a>

#### drawing.numberOfDoodlesOfClass(_className) ⇒ <code>Int</code>
Counts number of doodles of passed class

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Int</code> - Number of doodles of the class  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+firstDoodleOfClass"></a>

#### drawing.firstDoodleOfClass(_className) ⇒ <code>Doodle</code>
Returns first doodle of the passed className, or false if does not exist

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Doodle</code> - The first doodle of the passed className  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+lastDoodleOfClass"></a>

#### drawing.lastDoodleOfClass(_className) ⇒ <code>Doodle</code>
Returns last doodle of the passed className, or false if does not exist

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Doodle</code> - The last doodle of the passed className  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+allDoodlesOfClass"></a>

#### drawing.allDoodlesOfClass(_className) ⇒ <code>Array</code>
Returns all doodles of the passed className

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Array</code> - Array of doodles of the passed className  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+setParameterValueForClass"></a>

#### drawing.setParameterValueForClass(_parameter, _className, _value)
Sets a parameter value for all doodles of this class

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _parameter | <code>String</code> | Name of parameter |
| _className | <code>String</code> | Classname of doodle |
| _value | <code>String</code> | New value of parameter |

<a name="ED.Drawing+doodleOfId"></a>

#### drawing.doodleOfId(Id) ⇒ <code>Doodle</code>
Returns the doodle with the corresponding id

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Doodle</code> - The doodle with the passed id  

| Param | Type | Description |
| --- | --- | --- |
| Id | <code>Int</code> | Id of doodle |

<a name="ED.Drawing+deleteAllDoodles"></a>

#### drawing.deleteAllDoodles()
Deletes all doodles that are deletable

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+deleteDoodlesOfClass"></a>

#### drawing.deleteDoodlesOfClass(_className)
Deletes doodles of one class from the drawing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | Classname of doodle |

<a name="ED.Drawing+setParameterForDoodle"></a>

#### drawing.setParameterForDoodle(_doodle, _parameter, _value)
Updates a doodle with a new value of a parameter ***TODO** These two methods need updating with new notification system

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _doodle | <code>Doodle</code> | The doodle to be updated |
| _parameter | <code>String</code> | Name of the parameter |
| _value | <code>Any</code> | New value of the parameter |

<a name="ED.Drawing+setParameterForDoodleOfClass"></a>

#### drawing.setParameterForDoodleOfClass(_className, _parameter, _value)
Updates a doodle of class with a vew value of a parameter. Use if only one member of a class exists

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _className | <code>String</code> | The name of the doodle class to be updated |
| _parameter | <code>String</code> | Name of the parameter |
| _value | <code>Any</code> | New value of the parameter |

<a name="ED.Drawing+totalDegreesExtent"></a>

#### drawing.totalDegreesExtent(_class) ⇒ <code>Int</code>
Returns the total extent in degrees covered by doodles of the passed class

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Int</code> - Total extent in degrees, with maximum of 360  

| Param | Type | Description |
| --- | --- | --- |
| _class | <code>String</code> | Class of the doodle to be updated |

<a name="ED.Drawing+suppressReports"></a>

#### drawing.suppressReports()
Suppresses reporting for all doodles currently in drawing.

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+reportData"></a>

#### drawing.reportData() ⇒ <code>Array</code>
Returns a list of report strings to allow more fine grained manipulation of results.

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Array</code> - list of report strings from doodle(s) on drawing  
<a name="ED.Drawing+report"></a>

#### drawing.report() ⇒ <code>String</code>
Returns a string containing a description of the drawing

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>String</code> - Description of the drawing  
<a name="ED.Drawing+diagnosis"></a>

#### drawing.diagnosis() ⇒ <code>Array</code>
Returns a SNOMED diagnostic code derived from the drawing, returns empty array if no code

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Array</code> - SnoMed code of doodle with highest position in hierarchy  
<a name="ED.Drawing+setEye"></a>

#### drawing.setEye(_eye)
Changes value of eye

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _eye | <code>String</code> | Eye to change to |

<a name="ED.Drawing+clear"></a>

#### drawing.clear()
Clears canvas and sets context

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+repaint"></a>

#### drawing.repaint()
Clears canvas and draws all doodles

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+innerAngle"></a>

#### drawing.innerAngle(_pointA, _pointM, _pointB) ⇒ <code>Float</code>
Calculates angle between three points (clockwise from _pointA to _pointB in radians)

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Float</code> - Angle between three points in radians (clockwise)  

| Param | Type | Description |
| --- | --- | --- |
| _pointA | <code>Point</code> | First point |
| _pointM | <code>Point</code> | Mid point |
| _pointB | <code>Point</code> | Last point |

<a name="ED.Drawing+togglePointInLine"></a>

#### drawing.togglePointInLine()
Toggles drawing state for drawing points in line

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
<a name="ED.Drawing+nextDoodleId"></a>

#### drawing.nextDoodleId() ⇒ <code>Int</code>
Generates a numeric id guaranteed to be unique for the lifetime of the drawing object
(Index of doodleArray could be repeated if a doodle is deleted before adding another)

**Kind**: instance method of [<code>Drawing</code>](#ED.Drawing)  
**Returns**: <code>Int</code> - Id of next doodle  
<a name="ED.Drawing+event_click"></a>

#### "click" (_point)
Responds to mouse down event in canvas, cycles through doodles from front to back.
Selected doodle is first selectable doodle to have click within boundary path.
Double clicking on a selected doodle promotes it to drawing mode (if is drawable)

**Kind**: event emitted by [<code>Drawing</code>](#ED.Drawing)  

| Param | Type | Description |
| --- | --- | --- |
| _point | <code>Point</code> | Coordinates of mouse in canvas plane |

<a name="ED.Report"></a>

### ED.Report : <code>object</code>
An object of the Report class is used to extract data for the Royal College of Ophthalmologists retinal detachment dataset.
The object analyses an EyeDraw drawing, and sets the value of HTML elements on the page accordingly.

**Kind**: static namespace of [<code>ED</code>](#ED)  

| Param | Description |
| --- | --- |
| Drawing | _drawing The drawing object to be analysed |

**Properties**

| Name | Type | Description |
| --- | --- | --- |
| canvas | <code>Canvas</code> | A canvas element used to edit and display the drawing |
| breaksInAttached | <code>Int</code> | The number of retinal breaks in attached retina |
| breaksInDetached | <code>Int</code> | The number of retinal breaks in detached retina |
| largestBreakType | <code>String</code> | The type of the largest retinal break |
| largestBreakSize | <code>Int</code> | The size in clock hours of the largest retinal break |
| lowestBreakPosition | <code>Int</code> | The lowest position of any break in clock hours |
| pvrType | <code>String</code> | The type of PVR |
| pvrCClockHours | <code>Int</code> | The number of clock hours of posterior PVR type C |
| antPvrClockHours | <code>Int</code> | The number of clock hours of anterior PVR |


* [.Report](#ED.Report) : <code>object</code>
    * [.inDetachment(_angle)](#ED.Report+inDetachment) ⇒ <code>Bool</code>
    * [.extent()](#ED.Report+extent) ⇒ <code>Array</code>
    * [.isMacOff()](#ED.Report+isMacOff) ⇒ <code>Bool</code>

<a name="ED.Report+inDetachment"></a>

#### report.inDetachment(_angle) ⇒ <code>Bool</code>
Accepts a bearing in degrees (0 is at 12 o'clock) and returns true if it is in an area of detachment

**Kind**: instance method of [<code>Report</code>](#ED.Report)  
**Returns**: <code>Bool</code> - True is the bearing intersects with an area of retinal deatchment  

| Param | Type | Description |
| --- | --- | --- |
| _angle | <code>Float</code> | Bearing in degrees |

<a name="ED.Report+extent"></a>

#### report.extent() ⇒ <code>Array</code>
Extent of RRD in clock hours

**Kind**: instance method of [<code>Report</code>](#ED.Report)  
**Returns**: <code>Array</code> - An array of extents (1 to 3 clock hours) for each quadrant  
<a name="ED.Report+isMacOff"></a>

#### report.isMacOff() ⇒ <code>Bool</code>
Returns true if the macular is off

**Kind**: instance method of [<code>Report</code>](#ED.Report)  
**Returns**: <code>Bool</code> - True if the macula is off  
<a name="ED.View"></a>

### ED.View : <code>object</code>
Base view.

**Kind**: static namespace of [<code>ED</code>](#ED)  
