# Root Documentation

## Objects

<dl>
<dt><a href="#ED">ED</a> : <code>object</code></dt>
<dd><p>Namespace for all EyeDraw classes</p>
</dd>
<dt><a href="#ED">ED</a> : <code>object</code></dt>
<dd><p>Namespace for all EyeDraw classes</p>
</dd>
</dl>

<a name="ED"></a>

## ED : <code>object</code>
Namespace for all EyeDraw classes

**Kind**: global namespace  

* [ED](#ED) : <code>object</code>
    * [.squiggleWidth](#ED.squiggleWidth)
    * [.squiggleStyle](#ED.squiggleStyle)
    * [.recentClick](#ED.recentClick)
    * [.eye](#ED.eye)
    * [.drawFunctionMode](#ED.drawFunctionMode)
    * [.Mode](#ED.Mode)
    * [.handleRing](#ED.handleRing)
    * [.modified](#ED.modified)
    * [.titles](#ED.titles) : <code>Object</code>
    * [.randomArray](#ED.randomArray)
    * [.handleRadius](#ED.handleRadius)
    * [.arrowDelta](#ED.arrowDelta)
    * [.Mod(_x, _y)](#ED.Mod) ⇒ <code>Float</code>
    * [.positiveAngle(_angle)](#ED.positiveAngle) ⇒ <code>Float</code>
    * [.errorHandler(_class, _method, _message)](#ED.errorHandler)
    * [.firstLetterToUpperCase(str)](#ED.firstLetterToUpperCase)
    * [.firstLetterToLowerCase()](#ED.firstLetterToLowerCase) ⇒ <code>String</code>
    * [.addAndAfterLastComma()](#ED.addAndAfterLastComma) ⇒ <code>String</code>
    * [.setTitles(titles)](#ED.setTitles)

<a name="ED.squiggleWidth"></a>

### ED.squiggleWidth
SquiggleWidth

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.squiggleStyle"></a>

### ED.squiggleStyle
SquiggleStyle

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.recentClick"></a>

### ED.recentClick
Flag to detect double clicks

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.eye"></a>

### ED.eye
Eye (Some doodles behave differently according to side)

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.drawFunctionMode"></a>

### ED.drawFunctionMode
Draw function mode (Canvas pointInPath function requires a path)

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.Mode"></a>

### ED.Mode
Mouse dragging mode

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.handleRing"></a>

### ED.handleRing
Handle ring

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.modified"></a>

### ED.modified
Flag to indicate when the drawing has been modified

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.titles"></a>

### ED.titles : <code>Object</code>
Default titles

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.randomArray"></a>

### ED.randomArray
Array of 200 random numbers

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.handleRadius"></a>

### ED.handleRadius
Radius of inner handle displayed with selected doodle

**Kind**: static constant of [<code>ED</code>](#ED)  
<a name="ED.arrowDelta"></a>

### ED.arrowDelta
Distance in doodle plane moved by pressing an arrow key

**Kind**: static constant of [<code>ED</code>](#ED)  
<a name="ED.Mod"></a>

### ED.Mod(_x, _y) ⇒ <code>Float</code>
Returns 'true' remainder of a number divided by a modulus (i.e. always positive, unlike x%y)

**Kind**: static method of [<code>ED</code>](#ED)  
**Returns**: <code>Float</code> - True modulus of _x/_y  

| Param | Type | Description |
| --- | --- | --- |
| _x | <code>Float</code> | number |
| _y | <code>Float</code> | modulus |

<a name="ED.positiveAngle"></a>

### ED.positiveAngle(_angle) ⇒ <code>Float</code>
Converts an angle (positive or negative) into a positive angle (ie a bearing)

**Kind**: static method of [<code>ED</code>](#ED)  
**Returns**: <code>Float</code> - Positive angle between 0 and 2 * Pi  

| Param | Type | Description |
| --- | --- | --- |
| _angle | <code>Float</code> | Angle in radians |

<a name="ED.errorHandler"></a>

### ED.errorHandler(_class, _method, _message)
Error handler

**Kind**: static method of [<code>ED</code>](#ED)  

| Param | Type | Description |
| --- | --- | --- |
| _class | <code>String</code> | Class |
| _method | <code>String</code> | Method |
| _message | <code>String</code> | Error message |

<a name="ED.firstLetterToUpperCase"></a>

### ED.firstLetterToUpperCase(str)
Return a string with the first letter as uppercase.

**Kind**: static method of [<code>ED</code>](#ED)  

| Param | Type | Description |
| --- | --- | --- |
| str | <code>String</code> | The string. |

<a name="ED.firstLetterToLowerCase"></a>

### ED.firstLetterToLowerCase() ⇒ <code>String</code>
Additional function for String object

**Kind**: static method of [<code>ED</code>](#ED)  
**Returns**: <code>String</code> - String with first letter made lower case, unless part of an abbreviation  
<a name="ED.addAndAfterLastComma"></a>

### ED.addAndAfterLastComma() ⇒ <code>String</code>
Additional function for String object

**Kind**: static method of [<code>ED</code>](#ED)  
**Returns**: <code>String</code> - String with last ', ' replaced with ', and '  
<a name="ED.setTitles"></a>

### ED.setTitles(titles)
Set titles.

**Kind**: static method of [<code>ED</code>](#ED)  

| Param | Type | Description |
| --- | --- | --- |
| titles | <code>Object</code> | An object containing the doodle titles. |

<a name="ED"></a>

## ED : <code>object</code>
Namespace for all EyeDraw classes

**Kind**: global namespace  

* [ED](#ED) : <code>object</code>
    * [.squiggleWidth](#ED.squiggleWidth)
    * [.squiggleStyle](#ED.squiggleStyle)
    * [.recentClick](#ED.recentClick)
    * [.eye](#ED.eye)
    * [.drawFunctionMode](#ED.drawFunctionMode)
    * [.Mode](#ED.Mode)
    * [.handleRing](#ED.handleRing)
    * [.modified](#ED.modified)
    * [.titles](#ED.titles) : <code>Object</code>
    * [.randomArray](#ED.randomArray)
    * [.handleRadius](#ED.handleRadius)
    * [.arrowDelta](#ED.arrowDelta)
    * [.Mod(_x, _y)](#ED.Mod) ⇒ <code>Float</code>
    * [.positiveAngle(_angle)](#ED.positiveAngle) ⇒ <code>Float</code>
    * [.errorHandler(_class, _method, _message)](#ED.errorHandler)
    * [.firstLetterToUpperCase(str)](#ED.firstLetterToUpperCase)
    * [.firstLetterToLowerCase()](#ED.firstLetterToLowerCase) ⇒ <code>String</code>
    * [.addAndAfterLastComma()](#ED.addAndAfterLastComma) ⇒ <code>String</code>
    * [.setTitles(titles)](#ED.setTitles)

<a name="ED.squiggleWidth"></a>

### ED.squiggleWidth
SquiggleWidth

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.squiggleStyle"></a>

### ED.squiggleStyle
SquiggleStyle

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.recentClick"></a>

### ED.recentClick
Flag to detect double clicks

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.eye"></a>

### ED.eye
Eye (Some doodles behave differently according to side)

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.drawFunctionMode"></a>

### ED.drawFunctionMode
Draw function mode (Canvas pointInPath function requires a path)

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.Mode"></a>

### ED.Mode
Mouse dragging mode

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.handleRing"></a>

### ED.handleRing
Handle ring

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.modified"></a>

### ED.modified
Flag to indicate when the drawing has been modified

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.titles"></a>

### ED.titles : <code>Object</code>
Default titles

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.randomArray"></a>

### ED.randomArray
Array of 200 random numbers

**Kind**: static property of [<code>ED</code>](#ED)  
<a name="ED.handleRadius"></a>

### ED.handleRadius
Radius of inner handle displayed with selected doodle

**Kind**: static constant of [<code>ED</code>](#ED)  
<a name="ED.arrowDelta"></a>

### ED.arrowDelta
Distance in doodle plane moved by pressing an arrow key

**Kind**: static constant of [<code>ED</code>](#ED)  
<a name="ED.Mod"></a>

### ED.Mod(_x, _y) ⇒ <code>Float</code>
Returns 'true' remainder of a number divided by a modulus (i.e. always positive, unlike x%y)

**Kind**: static method of [<code>ED</code>](#ED)  
**Returns**: <code>Float</code> - True modulus of _x/_y  

| Param | Type | Description |
| --- | --- | --- |
| _x | <code>Float</code> | number |
| _y | <code>Float</code> | modulus |

<a name="ED.positiveAngle"></a>

### ED.positiveAngle(_angle) ⇒ <code>Float</code>
Converts an angle (positive or negative) into a positive angle (ie a bearing)

**Kind**: static method of [<code>ED</code>](#ED)  
**Returns**: <code>Float</code> - Positive angle between 0 and 2 * Pi  

| Param | Type | Description |
| --- | --- | --- |
| _angle | <code>Float</code> | Angle in radians |

<a name="ED.errorHandler"></a>

### ED.errorHandler(_class, _method, _message)
Error handler

**Kind**: static method of [<code>ED</code>](#ED)  

| Param | Type | Description |
| --- | --- | --- |
| _class | <code>String</code> | Class |
| _method | <code>String</code> | Method |
| _message | <code>String</code> | Error message |

<a name="ED.firstLetterToUpperCase"></a>

### ED.firstLetterToUpperCase(str)
Return a string with the first letter as uppercase.

**Kind**: static method of [<code>ED</code>](#ED)  

| Param | Type | Description |
| --- | --- | --- |
| str | <code>String</code> | The string. |

<a name="ED.firstLetterToLowerCase"></a>

### ED.firstLetterToLowerCase() ⇒ <code>String</code>
Additional function for String object

**Kind**: static method of [<code>ED</code>](#ED)  
**Returns**: <code>String</code> - String with first letter made lower case, unless part of an abbreviation  
<a name="ED.addAndAfterLastComma"></a>

### ED.addAndAfterLastComma() ⇒ <code>String</code>
Additional function for String object

**Kind**: static method of [<code>ED</code>](#ED)  
**Returns**: <code>String</code> - String with last ', ' replaced with ', and '  
<a name="ED.setTitles"></a>

### ED.setTitles(titles)
Set titles.

**Kind**: static method of [<code>ED</code>](#ED)  

| Param | Type | Description |
| --- | --- | --- |
| titles | <code>Object</code> | An object containing the doodle titles. |

