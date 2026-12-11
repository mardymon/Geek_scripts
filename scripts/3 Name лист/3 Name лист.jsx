#target illustrator

function main() {
    // File to store last entered group name
    var settingsFile = new File(Folder.myDocuments + "/aiGroupRename_LastName.txt");
    var lastName = "";
    var lastSide = 0; // 0 = с одной стороны, 1 = с двух сторон

    if (settingsFile.exists) {
        try {
            settingsFile.open("r");
            var line1 = settingsFile.readln();
            var line2 = "";
            if (!settingsFile.eof) {
                line2 = settingsFile.readln();
            }
            settingsFile.close();

            lastName = line1;
            if (line2 === "1") {
                lastSide = 1;
            } else {
                lastSide = 0;
            }
        } catch (e) {
            // ignore errors
        }
    }

    // Validation of selection
    if (app.documents.length === 0 || app.activeDocument.selection.length === 0) {
        alert("Выделите одну группу объектов.");
        return;
    }

    var sel = app.activeDocument.selection;
    if (sel.length !== 1 || sel[0].typename !== "GroupItem") {
        alert("Переименование возможно только для одной выделенной группы.");
        return;
    }

    // List of available acrylic codes
    var acrylicList = [
        "Жемчуг", "Звезды", "Битое стекло", "Радужный",
        "A01", "102", "212", "302", "303", "314", "373", "991", "992", "993", "997",
        "2020", "2092", "2364", "3032", "3225", "3632", "3713", "3725", "5001", "5053",
        "5090", "5093", "8202", 
        "1015M", "1525M", "1545M", "1551M", "2401M", "3667M", "3673M", "54700", "5403M", "5404M", "5405M", "5245M", "5046M",
        "FT-LB100", "FT-LB200", "FT-LB401", "FT-LB601", "FT-LB702", "FT-LB709", "FT-LB800", "FT-LB901", "FT-LB911", "FT-221213",
        "GST-301", "GST-304", "GST-201", "GST-202", "GST-204", "GST-205", "GST-206", "GST-207", "GST-208", "GST-601", 
        "GSS-T1", "GSS-T2", "GSS-T3", "GSS-T4", "GSS-T5", "GSS-T6", "GSS-T7", "GSS-T8",
        "GSS-01", "GSS-03", "GSS-04", "GSS-07", "GSS-08", "GSS-11",
        "GSY-S1", "GSS-S2", "GSY-S3", "GSY-S8", "GSY-S11",
        "GSY-F3", "GSY-F4", "GSY-F5", "GSY-M7", "GSY-M8", "GSY-LB100-HM", "GSC-300", "GSY-105",  
        "HA-01", "HA-02", 
        "WT-04", "WT-03", "WT-02", "WT-01", "WT-991", "WT-992", "WT-5001", "WT-8212", "WT-A01", "WT-Жемчуг", "TR-A01",
        "GSS-Y1", "GSS-Y2", "GSS-Y3", "GSS-Y4", 
        "LMN1", "LMN2", "LMN3", "LMN4",
        "D37", "9T36",
        "000M", "CFS-1", "CFS-2", "CFS-3", "CFS-4", "CFS-5", "CFS-6",
        "TC-1", "TC-2", "TC-3", "TC-4", "TC-5", "TC-6", "TC-7", "TC-8", "TC-9",
        "IM-01", "IM-02", "IM-03", "IM-04", "IM-05", "IM-06", 
        "LGG-1", "LGG-2", "LGG-5",
        "WHS-1", "WHS-2", "WHS-3", "WHS-5",
        "FST-2",
        "GSJ-26",
        "Черный", "Белый", "Зеленый", "Синий", "Желтый", "Красный",
        "MK-04", "MK-03", "MK-05", "502M", "801A",  "1528M", "1529M", "2378M", "416M", "444M",
        "16", "35", "109", "134", "157", "2677", "3674", "5140", "5149", "5215", "5251", "6202",  "7202", "8352", "8635", "45201",
        "GS-09", "GS-03", "GS-01", "GS-11", "GS-1001", "S-313",
        "SK-1", "SK-2", "SK-3", "SK-4", "SK-5", "SK-6", "SK-7", "SK-8", "SK-9", "SK-10",
        "SF-01", "SF-07", "SF-12", "SF-17", "SF-18", "SF-23", "SF-24",
        "HA-03", "HA-04", "HA-05", "HA-06",
        "LH-5", "BF-16", "DH-11", "FP-11", 
        "LY-802", "LY-806", "LY-812", 
        "XK-2", "XK-4", "XK-8", "XK-12",
        "RE-1", "RE-2", "RE-3", 
        "JA-01", "JA-03", "JA-04", "JA-05", 
        "SD-01", "SD-02", "SD-03", "SD-04", "SD-05", "SD-06", "SD-07", "SD-10", "SD-12", "SD-15",
        "CHR-01", "CHR-02", "GLD-01", "HOLO-01", "REF-01",
        "NK-1", "NK-2", "NK-4", "NK-6", "NK-7", "NK-8", "NK-10", "NK-26", "NK-27",
        "SHP-2", "SHP-4", "SHP-5", "SHP-H2","SHP-H3",
        "SW-17", "SW-2", "SW-108",
        "SYM-1", "SYM-2", "SYM-4",
        "RO-1",  "RO-2", "RO-3", "RO-4", "RO-5", "RO-6", "RO-7", "RO-9", "RO-10", "RO-11", "RO-12",
        "MPL-1", "MPL-2", "MPL-3", "MPL-4", "MPL-5",
        "WHS-4",
        "ODE-4", "ODE-10", "ODE-11", "ODE-12",
        "MTN-2",
        "GSJ-2", "GSJ-4", "GSJ-7", "GSJ-13", "GSJ-14", "GSJ-23"
    ];

    // Build UI
    var win = new Window("dialog", "Переименование группы");
    win.alignChildren = "left";

    win.add("statictext", undefined, "Введите название:");
    var nameInput = win.add("edittext", undefined, lastName);
    nameInput.characters = 30;

    win.add("statictext", undefined, "Комментарий (необязательно):");
    var commentInput = win.add("edittext", undefined, "");
    commentInput.characters = 30;

    win.add("statictext", undefined, "Введите акрил:");
    var acrylicInput = win.add("edittext", undefined, "");
    acrylicInput.characters = 30;

    var suggestionList = win.add("listbox", undefined, [], {multiselect: false});
    suggestionList.visible = false;
    suggestionList.preferredSize = [100, 200];

    win.add("statictext", undefined, "Печать:");
    var sideGroup = win.add("group");
    sideGroup.orientation = "row";
    var sideOne = sideGroup.add("radiobutton", undefined, "с одной стороны");
    var sideTwo = sideGroup.add("radiobutton", undefined, "с двух сторон");
    if (lastSide === 1) {
        sideTwo.value = true;
    } else {
        sideOne.value = true;
    }

    win.add("panel");

    var btnGroup = win.add("group");
    btnGroup.alignment = "center";
    var okBtn = btnGroup.add("button", undefined, "Переименовать");
    var cancelBtn = btnGroup.add("button", undefined, "Отмена");

    // Autocomplete for acrylic input
    acrylicInput.onChanging = function () {
        var query = acrylicInput.text.toLowerCase();
        suggestionList.removeAll();
        if (query.length === 0) { suggestionList.visible = false; return; }
        var matches = [];
        for (var i = 0; i < acrylicList.length; i++) {
            if (acrylicList[i].toLowerCase().indexOf(query) !== -1) matches.push(acrylicList[i]);
        }
        if (matches.length > 0) {
            for (var j = 0; j < matches.length; j++) { suggestionList.add("item", matches[j]); }
            suggestionList.visible = true;
        } else {
            suggestionList.visible = false;
        }
    };

    suggestionList.onChange = function () {
        if (suggestionList.selection) {
            acrylicInput.text = suggestionList.selection.text;
            suggestionList.visible = false;
        }
    };

    cancelBtn.onClick = function () { win.close(); };

    okBtn.onClick = function () {
        if (nameInput.text === "") { alert("Введите название!"); return; }
        var sideText = sideTwo.value ? "с двух сторон" : "с одной стороны";
        var sideIndex = sideTwo.value ? 1 : 0;

        var parts = [nameInput.text];
        if (commentInput.text !== "") parts.push(commentInput.text);
        parts.push(acrylicInput.text);
        parts.push(sideText);
        var groupName = parts.join(" ").replace(/[\/\\:*?"<>|]/g, "_");

        sel[0].name = groupName;
        // Save last entered name and selected side
        try {
            settingsFile.open("w");
            settingsFile.writeln(nameInput.text);
            settingsFile.writeln(String(sideIndex));
            settingsFile.close();
        } catch (e) {
            // ignore errors
        }

        //alert("Имя группы установлено:\n" + groupName);
        win.close();
    };

    win.center();
    win.show();
}

main();
