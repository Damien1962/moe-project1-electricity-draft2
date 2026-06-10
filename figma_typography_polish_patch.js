await figma.loadFontAsync({ family: "Inter", style: "Regular" });
await figma.loadFontAsync({ family: "Inter", style: "Medium" });
await figma.loadFontAsync({ family: "Inter", style: "Semi Bold" });
await figma.loadFontAsync({ family: "Inter", style: "Bold" });

const changed = [];

function touch(node) {
  changed.push(node.id);
}

function editText(node, characters, options = {}) {
  if (!node || node.type !== "TEXT") return;

  node.fontName = {
    family: "Inter",
    style: options.style || node.fontName.style || "Regular",
  };
  node.characters = characters;

  if (options.size) node.fontSize = options.size;
  node.lineHeight = { unit: "PERCENT", value: options.lineHeight || 122 };
  if (options.width && options.height) node.resize(options.width, options.height);
  if (options.x !== undefined) node.x = options.x;
  if (options.y !== undefined) node.y = options.y;

  touch(node);
}

function textNodes(root) {
  return root.findAll((node) => node.type === "TEXT");
}

function absoluteX(node) {
  return node.absoluteTransform[0][2];
}

const option2 = figma.currentPage.children.find(
  (node) => node.name === "Option 2 - Bright Interactive Infographic",
);
const option3 = figma.currentPage.children.find(
  (node) => node.name === "Option 3 - Futuristic STEM Simulation",
);

if (option2) {
  for (const text of textNodes(option2)) {
    const value = String(text.characters);

    if (value === "Set Your Air-conditioner" && absoluteX(text) < 450) {
      editText(text, "Set Your\nAir-conditioner", {
        style: "Bold",
        size: 27,
        width: 320,
        height: 72,
        lineHeight: 112,
        x: 28,
        y: 24,
      });
    }

    if (value === "Power Consumption" || value === "Energy Consumption") {
      editText(text, value, {
        style: "Medium",
        size: 13,
        width: 158,
        height: 34,
        lineHeight: 132,
      });
    }

    if (value.includes("At this setting, Air-con B uses less energy")) {
      editText(
        text,
        "At this setting, Air-con B uses less energy than Air-con A.\nEnergy difference: 2.12 kWh.",
        {
          style: "Semi Bold",
          size: 18,
          width: 835,
          height: 48,
          lineHeight: 128,
          x: 496,
          y: 825,
        },
      );
    }

    if (value === "Compare A vs B" && absoluteX(text) > 1000 && text.fontSize <= 15) {
      editText(text, "Compare A vs B", {
        style: "Semi Bold",
        size: 15,
        width: 170,
        height: 24,
        lineHeight: 120,
        x: 1118,
        y: 72,
      });
    }
  }
}

if (option3) {
  for (const text of textNodes(option3)) {
    const value = String(text.characters);

    if (value === "Cost of Electricity") {
      editText(text, value, {
        style: "Bold",
        size: 43,
        width: 620,
        height: 58,
        lineHeight: 116,
        x: 72,
        y: 54,
      });
    }

    if (value === "Futuristic STEM Simulation") {
      editText(text, value, {
        style: "Semi Bold",
        size: 17,
        width: 390,
        height: 24,
        lineHeight: 120,
        x: 76,
        y: 124,
      });
    }

    if (value.includes("Smart-energy laboratory view")) {
      editText(
        text,
        "Smart-energy laboratory view for comparing air-conditioner\npower and energy use.",
        {
          style: "Regular",
          size: 19,
          width: 680,
          height: 52,
          lineHeight: 126,
          x: 72,
          y: 154,
        },
      );
    }

    if (value.includes("Set Your Air")) {
      editText(text, "Set Your Air-conditioner", {
        style: "Bold",
        size: 20,
        width: 280,
        height: 30,
        lineHeight: 120,
        x: 28,
        y: 22,
      });
    }

    if (value === "Power Consumption" || value === "Energy Consumption") {
      editText(text, value, {
        style: "Medium",
        size: 13,
        width: 178,
        height: 32,
        lineHeight: 132,
      });
    }

    if ((value === "Temperature / °C" || value === "Duration / hours") && absoluteX(text) > 500) {
      editText(text, value, {
        style: "Semi Bold",
        size: 13,
        width: 150,
        height: 22,
        lineHeight: 120,
      });
    }
  }
}

return {
  mutatedNodeIds: [...new Set(changed)],
  count: [...new Set(changed)].length,
};
