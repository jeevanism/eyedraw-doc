# Drawing Documentation

## Classes

<dl>
<dt><a href="#AffineTransform">AffineTransform</a></dt>
<dd></dd>
<dt><a href="#Point">Point</a></dt>
<dd></dd>
<dt><a href="#Range">Range</a></dt>
<dd></dd>
<dt><a href="#Squiggle">Squiggle</a></dt>
<dd></dd>
</dl>

## Functions

<dl>
<dt><a href="#Vector2D">Vector2D()</a></dt>
<dd><p>Copyright (C) OpenEyes Foundation, 2011-2017
This file is part of OpenEyes.</p>
<p>OpenEyes is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.</p>
<p>OpenEyes is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU Affero General Public License for more details.</p>
<p>You should have received a copy of the GNU Affero General Public License
along with OpenEyes.  If not, see <a href="http://www.gnu.org/licenses/">http://www.gnu.org/licenses/</a>.</p>
</dd>
</dl>

<a name="AffineTransform"></a>

## AffineTransform
**Kind**: global class  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| components | <code>Array</code> | Array representing 3x3 matrix |

<a name="new_AffineTransform_new"></a>

### new AffineTransform()
Creates a new transformation matrix initialised to the identity matrix

<a name="Point"></a>

## Point
**Kind**: global class  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| x | <code>Int</code> | The x-coordinate of the point |
| y | <code>Int</code> | The y-coordinate of the point |
| components | <code>Array</code> | Array representing point in matrix notation |

<a name="new_Point_new"></a>

### new Point(_x, _y)
Represents a point in two dimensional space


| Param | Type |
| --- | --- |
| _x | <code>Float</code> | 
| _y | <code>Float</code> | 

<a name="Range"></a>

## Range
**Kind**: global class  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| min | <code>Float</code> | Minimum value |
| max | <code>Float</code> | Maximum value |

<a name="new_Range_new"></a>

### new Range(_min, _max)
Represents a range of numerical values


| Param | Type |
| --- | --- |
| _min | <code>Float</code> | 
| _max | <code>Float</code> | 

<a name="Squiggle"></a>

## Squiggle
**Kind**: global class  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| doodle | <code>Doodle</code> | The doodle to which this squiggle belongs |
| colour | <code>Colour</code> | Colour of the squiggle |
| thickness | <code>Int</code> | Thickness of the squiggle in pixels |
| filled | <code>Bool</code> | True if squiggle is solid (filled) |
| pointsArray | <code>Array</code> | Array of points making up the squiggle |
| complete | <code>Bool</code> | True if the squiggle is complete (allows a filled squiggle to appear as a line while being created) |

<a name="new_Squiggle_new"></a>

### new Squiggle(_doodle, _colour, _thickness, _filled)
Squiggles are free-hand lines drawn by the mouse;
Points are stored in an array and represent points in the doodle plane


| Param | Type |
| --- | --- |
| _doodle | <code>Doodle</code> | 
| _colour | <code>Colour</code> | 
| _thickness | <code>Int</code> | 
| _filled | <code>Bool</code> | 

<a name="Vector2D"></a>

## Vector2D()
Copyright (C) OpenEyes Foundation, 2011-2017
This file is part of OpenEyes.

OpenEyes is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

OpenEyes is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with OpenEyes.  If not, see <http://www.gnu.org/licenses/>.

**Kind**: global function  
