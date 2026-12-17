# IFCOpenShell

#### Objectives
- Introduce the purpose and capabilities of IFCOpenShell so that students understand how to programmatically access and manipulate IFC models
- Demonstrate basic Python scripting for reading and editing IFC data so that students can automate BIM tasks and customize data workflows
- Empower students to explore data-driven workflows using open-source BIM tools so that students can build scalable and customizable OpenBIM pipelines


## Overview of IFCOpenShell

#### What is IFCOpenShell?
- A Python library and C++ toolkit used by many open-source BIM tools, most notably, BlenderBIM
- It lets users access and edit IFC models through scripting and automation
- Think of it as the “data engine” behind BlenderBIM’s IFC features

#### Why It Matters in BIM Workflows
- In a typical BIM environment, data lives inside IFC files. IFCOpenShell lets us:
	- Explore BIM data without GUIs
	- Create automated routines (e.g., quantity takeoff, filtering)
	- Customize how we read, structure, and export model data

#### Accessing IFC Elements and Property Sets
- What You Can Access with IFCOpenShell
	- Geometry elements
	- Rooms/spaces
	- Spatial hierarchy
	- Property sets
	- Relationships

#### Extracting Spatial Structure and Object Data
The spatial structure is how a BIM model organizes physical spaces and elements — like folders in a hierarchy:

![s16_image](images/1.png)

## Hands-on Discussion

#### 1. File and Folder Preparation

- Create a **s16** folder and create a **discussion** floder inside of it.
- Inside the **discussion** folder, download and paste the **BasicHouse.ifc** file found in the same repository.
- Create an **index.js** file and open it in **Sublime Text**.

#### 2. Install the libraries needed for the discussion

- Open a **Windows Powershell** application in your device

![s16_image](images/2.png)
![s16_image](images/3.png)

- Type **pip install ifcopenshell** in the command line then click **enter**

![s16_image](images/4.png)

#### 3. Import the Library needed to manipulate ifc files
- This line brings in the `ifcopenshell` library, which is a package for working with IFC (Industry Foundation Classes) files. 
- You need to open this package to be able to read and manipulate those IFC file in your Python code.

**s16 > discussion > index.js**
```python
import ifcopenshell
```

#### 4. Add the following code to open the ifc file
- `open()` is like opening a digital building plan so we can look inside it.
- The result is stored in a variable called `ifc_file`, which we’ll use to explore the building's components.
- `schema` tells us what version of the IFC standard the file uses, such as IFC2x3 or IFC4.

**s16 > discussion > index.js**
```python
# ...

ifc_file = ifcopenshell.open("BasicHouse.ifc")
print("IFC file loaded:", ifc_file.schema)
```

#### 5. Open a windows powershell in the s06/discussion folder and run the application
```
python index.js
```

![s16_image](images/5.png)

#### 6. Add the following code to list all walls
- This line looks for all elements in the file that are classified as walls.
- It collects them into a list called `walls`, and then prints how many were found.

**s16 > discussion > index.js**
```python
# ...

walls = ifc_file.by_type("IfcWall")
print(f"Number of walls: {len(walls)}")
```

#### 7. Open a windows powershell in the s06/discussion folder and run the application
```
python index.js
```

![s16_image](images/6.png)

#### 8. Add the following code to print wall info
- Every object in an IFC file has a unique GlobalId (like a serial number) and often a Name.
- This `for` loop goes through each wall and prints out its unique ID and name so you can identify it easily.

**s16 > discussion > index.js**
```python
for wall in walls:
    print(wall.GlobalId, wall.Name)
```

#### 9. Open a windows powershell in the s06/discussion folder and run the application
```
python index.js
```

![s16_image](images/7.png)

#### 10. Add the following code to explore spatial structure

**s16 > discussion > index.js**
```python
project = ifc_file.by_type("IfcProject")[0]
for site in project.IsDecomposedBy[0].RelatedObjects:
    for building in site.IsDecomposedBy[0].RelatedObjects:
        for storey in building.IsDecomposedBy[0].RelatedObjects:
            print("Storey", storey.Name, "Elevation", storey.Elevation)
```

#### 11. Open a windows powershell in the s06/discussion folder and run the application
```
python index.js
```

![s16_image](images/8.png)

#### 12. Add the following code to find an object by GlobalID
- If you know the GlobalId of a specific object (like a wall or door), you can search for it directly.
- `guid` - global unique identifier

**s16 > discussion > index.js**
```python
element = ifc_file.by_guid("2DedXznHnDaeAWsrTB_qBp")
print(element)
```

#### 13. Open a windows powershell in the s06/discussion folder and run the application
```
python index.js
```

![s16_image](images/9.png)

#### 14. Add the following code to list all object types
- This scans all the objects in the IFC file and checks what kind they are (walls, windows, slabs, etc.).
- It then prints a list of all the different object types found. Helpful for exploring what's in your building file.
	- `el` - entity in the IFC file
	- `el.is_a()` - for each entity in the IFC file, this method is called. 

**s16 > discussion > index.js**
```python
types = set(el.is_a() for el in ifc_file)
print("Object types in file:", types)
```

#### 15. Open a windows powershell in the s06/discussion folder and run the application
```
python index.js
```

![s16_image](images/10.png)

#### 16. Add the following code to create a new wall object
- This creates a new wall in the digital file. `new()` generates a brand-new GlobalId for it.
- Note: This wall is now in the file, but not yet placed in the building (no location or floor assigned).

**s16 > discussion > index.js**
```python
from ifcopenshell.guid import new

new_wall = ifc_file.create_entity("IfcWall", GlobalId=new(), Name="TestWall")
print("New wall created:", new_wall)
```

#### 17. Open a windows powershell in the s06/discussion folder and run the application
```
python index.js
```

![s16_image](images/11.png)

#### 18. Add the following code to extract data

**s16 > discussion > index.js**
```python
windows = ifc_file.by_type("IfcWindow")
for win in windows:
    print(win.GlobalId, win.OverallHeight, win.OverallWidth)
```

#### 19. Open a windows powershell in the s06/discussion folder and run the application
```
python index.js
```

![s16_image](images/12.png)

#### 20. Add the following code to modify wall names

**s16 > discussion > index.js**
```python
walls = ifc_file.by_type("IfcWall")
for i, wall in enumerate(walls, 1):
    wall.Name = f"Renamed_Wall_{i}"
    print(f"Updated wall: {wall.GlobalId} → {wall.Name}")
```

#### 21. Open a windows powershell in the s06/discussion folder and run the application
```
python index.js
```

![s16_image](images/13.png)

#### 22. Add the following code to save changes to a new ifc file
- All the changes you made (like renaming or adding elements) exist only in memory.
- This command saves those changes to a new IFC file, so you can open it in BIM tools or share it with others.

**s16 > discussion > index.js**
```python
ifc_file.write("BasicHouse_CRUD.ifc")
```

#### 23. Open a windows powershell in the s06/discussion folder and run the application
```
python index.js
```

![s16_image](images/14.png)