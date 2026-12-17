import ifcopenshell

ifc_file = ifcopenshell.open("BasicHouse.ifc")
print("IFC file loaded:", ifc_file.schema)

walls = ifc_file.by_type("IfcWall")
print(f"Number of walls: {len(walls)}")

for wall in walls:
    print(wall.GlobalId, wall.Name)

project = ifc_file.by_type("IfcProject")[0]
for site in project.IsDecomposedBy[0].RelatedObjects:
    for building in site.IsDecomposedBy[0].RelatedObjects:
        for storey in building.IsDecomposedBy[0].RelatedObjects:
            print("Storey", storey.Name, "Elevation", storey.Elevation)

element = ifc_file.by_guid("2DedXznHnDaeAWsrTB_qBp")
print(element)

types = set(el.is_a() for el in ifc_file)
print("Object types in file:", types)

from ifcopenshell.guid import new

new_wall = ifc_file.create_entity("IfcWall", GlobalId=new(), Name="TestWall")
print("New wall created:", new_wall)

windows = ifc_file.by_type("IfcWindow")
for win in windows:
    print(win.GlobalId, win.OverallHeight, win.OverallWidth)

walls = ifc_file.by_type("IfcWall")
for i, wall in enumerate(walls, 1):
    wall.Name = f"Renamed_Wall_{i}"
    print(f"Updated wall: {wall.GlobalId} → {wall.Name}")

ifc_file.write("BasicHouse_CRUD.ifc")