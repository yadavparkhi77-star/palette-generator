function generatePalette() {
    let baseHue = Math.floor(Math.random() * 360);
    let colours = [];
    let n = 4;
    for (let i = 0; i < n; i++) {
        let nextColour = (baseHue + (i * 5)) % 360;
        colours[i] = `hsl(${nextColour},70%,50%)`
    }
    console.log(colours);
}

generatePalette();