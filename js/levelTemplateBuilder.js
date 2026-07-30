function createGrid(width, height) {
  let html = "";
  let index = 0;

  for (let row = 0; row < height; row++) {
    html += `<!-- ${row} -->\n`;
    for (let col = 0; col < width; col++) {
      const isBorder = row === 0 || row === height - 1 || col === 0 || col === width - 1;
      const wallClass = isBorder ? " wall" : "";
      html += `<div class="${index} cell${wallClass}"></div>\n`;
      index++;
    }
  }

  console.log(html);
}

createGrid(23, 23);