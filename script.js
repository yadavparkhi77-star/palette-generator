function generatePalette() {
    let baseHue = Math.floor(Math.random() * 360);
    let colours = [];
    let n = 4;
    for (let i = 0; i < n; i++) {
        let nextColour = (baseHue + (i * 10)) % 360;
        colours[i] = `hsl(${nextColour},70%,50%)`;
    }
    console.log(colours);
    let trays=document.querySelectorAll("#tray1,#tray2,#tray3,#tray4");
    for(let i=0;i<n;i++){
        trays[i].style.backgroundColor=colours[i];

    }
}

generatePalette();