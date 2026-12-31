/* Strata Grid Explorer. ES5-compatible and scoped to its own tool container. */
function initStrataGrid() {
    var root = document.getElementById("strata-grid");
    if (!root || root.getAttribute("data-initialized") === "true") {
        return;
    }
    root.setAttribute("data-initialized", "true");


/* =========================================
   STATIC DATA
   ========================================= */

var CONFIG = {
    complexity: {
        strataGrowth: 5,
        iterationGrowth: 3,
        maxRows: 5
    },

    progressCost: {
        base: 2,
        iterationGrowth: 2,
        strataGrowth: 4
    }
};

var STAT_GROUPS = {
    "Titan Battle": [
        "Titan Damage",
        "Titan Max Shields"
    ]
};

var STRATA = {
    1: {
        maxIterations: 5,
        layout: [
            [{ buff: "Titan Damage", value: "+0.02" }, { buff: "Titan Max Shields", value: "+0.02" }, null, null],
            [{ buff: "Titan Damage", value: "+0.02" }, null, null, { buff: "Veil Fragment Gain", value: "+0.0025" }],
            [null, null, { buff: "Titan Max Shields", value: "+0.02" }, null],
            [{ buff: "Titan Max Shields", value: "+0.02" }, null, { buff: "Capital Resource Gain", value: "+0.005" }, null],
            [{ buff: "Titan Damage", value: "+0.02" }, { buff: "Titan Battle", value: "+0.01" }, null, null]
        ]
    },

    2: {
        maxIterations: 5,
        layout: [
            [{ buff: "Titan Damage", value: "+0.03" }, null, null, { buff: "Veil Fragment Gain", value: "+0.005" }],
            [null, { buff: "Titan Max Shields", value: "+0.03" }, null, null],
            [null, null, { buff: "Titan Damage", value: "+0.03" }, { buff: "Titan Max Shields", value: "+0.03" }],
            [{ buff: "Titan Max Shields", value: "+0.03" }, { buff: "Titan Damage", value: "+0.03" }, null, null],
            [{ buff: "Veil Fragment Gain", value: "+0.005" }, { buff: "Titan Battle", value: "+0.015" }, null, null]
        ]
    },

    3: {
        maxIterations: 6,
        layout: [
            [{ buff: "Capital Resource Gain", value: "+0.02" }, null, { buff: "Titan Battle", value: "+0.02" }, null],
            [{ buff: "Penum Fragment Gain", value: "+0.01" }, { buff: "Antum Fragment Gain", value: "+0.01" }, null, null],
            [null, null, null, { buff: "Titan Battle", value: "+0.02" }],
            [null, { buff: "Titan Battle", value: "+0.02" }, { buff: "Titan Battle", value: "+0.02" }, null],
            [{ buff: "Titan Max Shields", value: "+0.04" }, null, { buff: "Titan Damage", value: "+0.04" }, null]
        ]
    },

    4: {
        maxIterations: 6,
        layout: [
            [null, { buff: "Titan Damage", value: "+0.06" }, null, null],
            [{ buff: "Titan Max Shields", value: "+0.06" }, null, { buff: "Titan Max Shields", value: "+0.06" }, null],
            [{ buff: "Titan Damage", value: "+0.06" }, null, null, { buff: "Titan Damage", value: "+0.06" }],
            [null, { buff: "Titan Max Shields", value: "+0.06" }, { buff: "Titan Damage", value: "+0.06" }, null],
            [{ buff: "Titan Max Shields", value: "+0.06" }, null, null, { buff: "Titan Battle", value: "+0.03" }]
        ]
    },

    5: {
        maxIterations: 6,
        layout: [
            [null, { buff: "Penum Fragment Gain", value: "+0.02" }, { buff: "Antum Fragment Gain", value: "+0.02" }, null],
            [null, { buff: "Titan Max Shields", value: "+0.09" }, { buff: "Titan Damage", value: "+0.09" }, null],
            [null, { buff: "Titan Damage", value: "+0.09" }, { buff: "Titan Max Shields", value: "+0.09" }, null],
            [null, { buff: "Antum Fragment Gain", value: "+0.02" }, { buff: "Penum Fragment Gain", value: "+0.02" }, null],
            [null, { buff: "Titan Battle", value: "+0.05" }, { buff: "Titan Battle", value: "+0.05" }, null]
        ]
    },

    6: {
        maxIterations: 6,
        layout: [
            [{ buff: "Capital Resource Gain", value: "+0.04" }, null, { buff: "Titan Max Shields", value: "+0.15" }, { buff: "Titan Max Shields", value: "+0.15" }],
            [{ buff: "Titan Damage", value: "+0.15" }, null, { buff: "Titan Damage", value: "+0.15" }, null],
            [null, null, null, { buff: "Titan Battle", value: "+0.075" }],
            [{ buff: "Capital Resource Gain", value: "+0.04" }, { buff: "Veil Fragment Gain", value: "+0.03" }, null, null],
            [null, { buff: "Titan Damage", value: "+0.15" }, null, { buff: "Titan Max Shields", value: "+0.15" }]
        ]
    },

    7: {
        maxIterations: 6,
        layout: [
            [null, null, { buff: "Titan Battle", value: "+0.1" }, null],
            [{ buff: "Penum Fragment Gain", value: "+0.04" }, { buff: "Antum Fragment Gain", value: "+0.04" }, null, null],
            [null, null, { buff: "Titan Max Shields", value: "+0.2" }, { buff: "Titan Max Shields", value: "+0.2" }],
            [{ buff: "Titan Damage", value: "+0.2" }, null, null, { buff: "Titan Damage", value: "+0.2" }],
            [null, { buff: "Veil Fragment Gain", value: "+0.05" }, { buff: "Titan Battle", value: "+0.1" }, null]
        ]
    },

    8: {
        maxIterations: 6,
        layout: [
            [null, { buff: "Titan Damage", value: "+0.25" }, null, { buff: "Titan Max Shields", value: "+0.25" }],
            [{ buff: "Titan Damage", value: "+0.25" }, null, { buff: "Capital Resource Gain", value: "+0.06" }, null],
            [null, null, null, { buff: "Titan Max Shields", value: "+0.25" }],
            [{ buff: "Titan Max Shields", value: "+0.25" }, { buff: "Veil Fragment Gain", value: "+0.06" }, null, null],
            [{ buff: "Titan Damage", value: "+0.25" }, null, null, { buff: "Titan Battle", value: "+0.125" }]
        ]
    },

    9: {
        maxIterations: 6,
        layout: [
            [null, null, null, { buff: "Titan Battle", value: "+0.2" }],
            [{ buff: "Veil Fragment Gain", value: "+0.09" }, null, { buff: "Penum Fragment Gain", value: "+0.09" }, { buff: "Antum Fragment Gain", value: "+0.09" }],
            [null, { buff: "Titan Battle", value: "+0.2" }, null, null],
            [{ buff: "Titan Battle", value: "+0.2" }, null, null, null],
            [{ buff: "Titan Damage", value: "+0.4" }, { buff: "Titan Max Shields", value: "+0.4" }, { buff: "Titan Battle", value: "+0.2" }, null]
        ]
    },

    10: {
        maxIterations: 6,
        layout: [
            [{ buff: "Capital Resource Gain", value: "+0.09" }, { buff: "Titan Max Shields", value: "+0.5" }, null, null],
            [{ buff: "Titan Max Shields", value: "+0.5" }, null, null, null],
            [{ buff: "Titan Max Shields", value: "+0.5" }, null, null, { buff: "Titan Max Shields", value: "+0.5" }],
            [null, { buff: "Titan Damage", value: "+0.5" }, { buff: "Titan Damage", value: "+0.5" }, null],
            [{ buff: "Titan Damage", value: "+0.5" }, null, { buff: "Titan Damage", value: "+0.5" }, null]
        ]
    },
	
    11: {
        maxIterations: 6,
        layout: [
            [{ buff: "Titan Damage", value: "+0.9" }, null, null, { buff: "Titan Max Shields", value: "+0.9" }],
            [null, { buff: "Titan Battle", value: "+0.45" }, { buff: "Titan Battle", value: "+0.45" }, null],
            [{ buff: "Titan Battle", value: "+0.45" }, { buff: "Titan Battle", value: "+0.45" }, null, null],
            [null, null, { buff: "Antum Fragment Gain", value: "+0.12" }, { buff: "Penum Fragment Gain", value: "+0.12" }],
            [null, { buff: "Titan Battle", value: "+0.45" }, null, null]
        ]
    }
};


/* =========================================
   CALCULATIONS
   ========================================= */

function calculateComplexity(strataNumber, iterationNumber, nodeRow) {
    var config = CONFIG.complexity;

    var iterationMultiplier = Math.pow(
        config.iterationGrowth,
        iterationNumber - 1
    );

    return 1 +
        Math.pow(config.strataGrowth, strataNumber - 1) *
        (
            config.maxRows *
            (iterationMultiplier - 1) /
            (config.iterationGrowth - 1) +

            (nodeRow - 1) * iterationMultiplier
        );
}


function calculateProgressCost(strataNumber, iterationNumber, columnNumber) {
    var config = CONFIG.progressCost;

    var cost = config.base * Math.pow(
        config.iterationGrowth,
        iterationNumber - 1
    );

    // Apply the cost multiplier for every preceding strata.
    for (var i = 1; i < strataNumber; i++) {
        var maxIterations = STRATA[i].maxIterations;

        cost *= config.strataGrowth * Math.pow(
            config.iterationGrowth,
            maxIterations - 1
        );
    }

    return cost * columnNumber;
}


/* =========================================
   NUMBER FORMATTING
   ========================================= */

function formatNumber(value) {
    if (value > 1e4) {
        return value.toExponential(2);
    }

    return Math.floor(value) === value
        ? value.toString()
        : value.toString();
}


/* =========================================
   GRID RENDERING
   ========================================= */

function generateGrid() {
    var strataNumber = Number(
        root.querySelector("#strata").value
    );

    var iterationNumber = Number(
        root.querySelector("#iteration").value
    );

    var strata = STRATA[strataNumber];

    renderStatSummary(strataNumber, iterationNumber);

    var grid = root.querySelector("#grid");
    var gridTitle = root.querySelector("#grid-title");

    grid.innerHTML = "";
    gridTitle.textContent = "Grid " + strataNumber;

    for (var rowIndex = 0; rowIndex < strata.layout.length; rowIndex++) {
        var row = strata.layout[rowIndex];

        for (var colIndex = 0; colIndex < row.length; colIndex++) {
            var node = row[colIndex];

            // Don't render positions that aren't part of the grid.
            if (!node) {
                continue;
            }

            var nodeRow = rowIndex + 1;
            var columnNumber = colIndex + 1;

            var complexity = calculateComplexity(
                strataNumber,
                iterationNumber,
                nodeRow
            );

            var progressCost = calculateProgressCost(
                strataNumber,
                iterationNumber,
                columnNumber
            );

            var box = document.createElement("div");
            box.className = "node";

            // Preserve the original grid coordinates.
            box.style.gridRow = nodeRow;
            box.style.gridColumn = columnNumber;

            var name = document.createElement("div");
            name.className = "node-name";
            name.textContent = node.buff;

            var value = document.createElement("div");
            value.className = "node-value";
            value.textContent = node.value;

            var details = document.createElement("div");
            details.className = "node-details";

            details.appendChild(createDetail(
                "Progress Cost",
                formatNumber(progressCost)
            ));

            details.appendChild(createDetail(
                "Complexity",
                formatNumber(complexity)
            ));

            box.appendChild(name);
            box.appendChild(value);
            box.appendChild(details);

            grid.appendChild(box);
        }
    }
}


function createDetail(label, value) {
    var detail = document.createElement("div");
    detail.className = "detail";

    var detailLabel = document.createElement("span");
    detailLabel.className = "detail-label";
    detailLabel.textContent = label;

    var detailValue = document.createElement("span");
    detailValue.className = "detail-value";
    detailValue.textContent = value;

    detail.appendChild(detailLabel);
    detail.appendChild(detailValue);

    return detail;
}


/* =========================================
   STAT SUMMARY
   ========================================= */

function calculateStatSummary(currentStrata, currentIteration) {
    var summary = {};

    for (var strataNumber = 1; strataNumber <= currentStrata; strataNumber++) {
        var strata = STRATA[strataNumber];

        var maxIteration = strataNumber === currentStrata
            ? currentIteration
            : strata.maxIterations;

        for (var iteration = 1; iteration <= maxIteration; iteration++) {
            for (var rowIndex = 0; rowIndex < strata.layout.length; rowIndex++) {
                var row = strata.layout[rowIndex];

                for (var colIndex = 0; colIndex < row.length; colIndex++) {
                    var node = row[colIndex];

                    if (!node) {
                        continue;
                    }

                    var affectedStats = STAT_GROUPS[node.buff] || [node.buff];

                    for (var statIndex = 0; statIndex < affectedStats.length; statIndex++) {
                        var stat = affectedStats[statIndex];

                        if (!summary[stat]) {
                            summary[stat] = 0;
                        }

                        summary[stat] += Number(node.value) * 10;
                    }
                }
            }
        }
    }

    return summary;
}


function renderStatSummary(strataNumber, iterationNumber) {
    var summary = calculateStatSummary(
        strataNumber,
        iterationNumber
    );

    var container = root.querySelector("#stat-summary");

    container.innerHTML = "<h3>Stat Summary</h3>";

    var stats = Object.keys(summary);

    for (var i = 0; i < stats.length; i++) {
        var buff = stats[i];
        var value = summary[buff];

        var entry = document.createElement("div");
        entry.className = "stat-entry";

        var name = document.createElement("span");
        name.textContent = buff;

        var amount = document.createElement("span");
        amount.className = "stat-value";
        amount.textContent = "x" + (1 + value).toFixed(2);

        entry.appendChild(name);
        entry.appendChild(amount);

        container.appendChild(entry);
    }
}


/* =========================================
   DROPDOWN INITIALIZATION
   ========================================= */

var controlsContainer = root.querySelector("#strata-grid-fields");

function createDropdownField(id, labelText) {
    var field = document.createElement("div");
    field.className = "strata-grid-field";

    var label = document.createElement("label");
    label.setAttribute("for", id);
    label.textContent = labelText;

    var select = document.createElement("select");
    select.id = id;

    field.appendChild(label);
    field.appendChild(select);
    controlsContainer.appendChild(field);

    return select;
}

var strataSelect = root.querySelector("#strata") ||
    createDropdownField("strata", "Current Strata");
var iterationSelect = root.querySelector("#iteration") ||
    createDropdownField("iteration", "Current Iteration");


function populateStrata() {
    var strataNumbers = Object.keys(STRATA);

    for (var i = 0; i < strataNumbers.length; i++) {
        var strataNumber = strataNumbers[i];

        var option = document.createElement("option");

        option.value = strataNumber;
        option.textContent = strataNumber;

        strataSelect.appendChild(option);
    }
}


function updateStrata() {
    var strataNumber = Number(strataSelect.value);
    var maxIterations = STRATA[strataNumber].maxIterations;

    iterationSelect.innerHTML = "";

    for (var i = 1; i <= maxIterations; i++) {
        var option = document.createElement("option");

        option.value = i;
        option.textContent = i;

        iterationSelect.appendChild(option);
    }

    // Always reset iteration when strata changes.
    iterationSelect.value = "1";

    generateGrid();
}


// Changing strata refreshes iteration options.
strataSelect.addEventListener("change", updateStrata);

// Changing iteration only requires regenerating the grid.
iterationSelect.addEventListener("change", generateGrid);


// Initial setup.
populateStrata();
updateStrata();

}
