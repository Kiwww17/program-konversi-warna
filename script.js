const red = document.getElementById('red');
const green = document.getElementById('green');
const blue = document.getElementById('blue');
const kotak = document.querySelector('.span');
const dRed = document.getElementById('dRed');
const dGreen = document.getElementById('dGreen');
const dBlue = document.getElementById('dBlue');
const spanD = document.getElementById('spandisplay');

function display(red, green, blue, dRed, dGreen, dBlue, kotak, spanD) {
    red.value = dRed.value;
    green.value = dGreen.value;
    blue.value = dBlue.value;
    let merah = red.value;
    let hijau = green.value;
    let biru = blue.value;
    dRed.value = merah;
    dGreen.value = hijau;
    dBlue.value = biru;
    kotak.style.backgroundColor = `rgb(${merah}, ${hijau}, ${biru})`;
    spanD.textContent = `RGB(${merah}, ${hijau}, ${biru}) \n HEX : ${convertRGBtoHEX(merah, hijau, biru)}`;
}

function convertRGBtoHEX(red, green, blue) {
    let rHex = Math.floor(red / 16);
    let modR = red % 16;

    let gHex = Math.floor(green / 16);
    let modG = green % 16;

    let bHex = Math.floor(blue / 16);
    let modB = blue % 16;

    //convertBinerToHex(rHex, gHex, bHex, modR, modG, modB)
    function convertBinerToHex() {
        let code = ['A', 'B', 'C', 'D', 'E', 'F'];
        //red
        if (rHex === 10) {
            rHex = code[0];


        } else if (rHex === 11) {
            rHex = code[1];


        } else if (rHex === 12) {
            rHex = code[2];


        } else if (rHex === 13) {
            rHex = code[3];


        } else if (rHex === 14) {
            rHex = code[4];


        } else if (rHex === 15) {
            rHex = code[5];

        }

        //green
        if (gHex === 10) {
            gHex = code[0];


        } else if (gHex === 11) {
            gHex = code[1];


        } else if (gHex === 12) {
            gHex = code[2];


        } else if (gHex === 13) {
            gHex = code[3];


        } else if (gHex === 14) {
            gHex = code[4];


        } else if (gHex === 15) {
            gHex = code[5];

        }

        //blue
        if (bHex === 10) {
            bHex = code[0];


        } else if (bHex === 11) {
            bHex = code[1];


        } else if (bHex === 12) {
            bHex = code[2];


        } else if (bHex === 13) {
            bHex = code[3];


        } else if (bHex === 14) {
            bHex = code[4];


        } else if (bHex === 15) {
            bHex = code[5];

        }



        ////////////////MODULO///////////////////////////
        //red
        if (modR === 10) {
            modR = code[0];


        } else if (modR === 11) {
            modR = code[1];


        } else if (modR === 12) {
            modR = code[2];


        } else if (modR === 13) {
            modR = code[3];


        } else if (modR === 14) {
            modR = code[4];


        } else if (modR === 15) {
            modR = code[5];

        }

        //green
        if (modG === 10) {
            modG = code[0];


        } else if (modG === 11) {
            modG = code[1];


        } else if (modG === 12) {
            modG = code[2];


        } else if (modG === 13) {
            modG = code[3];


        } else if (modG === 14) {
            modG = code[4];


        } else if (modG === 15) {
            modG = code[5];

        }

        //blue
        if (modB === 10) {
            modB = code[0];


        } else if (modB === 11) {
            modB = code[1];


        } else if (modB === 12) {
            modB = code[2];


        } else if (modB === 13) {
            modB = code[3];


        } else if (modB === 14) {
            modB = code[4];


        } else if (modB === 15) {
            modB = code[5];

        }


        return rHex;
        return gHex;
        return bHex;
        return modB;
        return modG;
        return modR;
    }

    convertBinerToHex();
    const warna = '#' + `${rHex}${modR}${gHex}${modG}${bHex}${modB}`;

    return warna;
}

function result(red, green, blue, dRed, dGreen, dBlue, kotak, spanD) {
    let merah = red.value
    let hijau = green.value
    let biru = blue.value
    dRed.value = merah
    dGreen.value = hijau
    dBlue.value = biru
    kotak.style.backgroundColor = `rgb(${merah}, ${hijau}, ${biru})`
    spanD.textContent = `RGB(${merah}, ${hijau}, ${biru}) \n HEX : ${convertRGBtoHEX(merah, hijau, biru)}`
}

dRed.addEventListener('input', () => { display(red, green, blue, dRed, dGreen, dBlue, kotak, spanD) });
dGreen.addEventListener('input', () => { display(red, green, blue, dRed, dGreen, dBlue, kotak, spanD) });
dBlue.addEventListener('input', () => { display(red, green, blue, dRed, dGreen, dBlue, kotak, spanD) });

red.addEventListener('input', () => { result(red, green, blue, dRed, dGreen, dBlue, kotak, spanD) });
green.addEventListener('input', () => { result(red, green, blue, dRed, dGreen, dBlue, kotak, spanD) });
blue.addEventListener('input', () => { result(red, green, blue, dRed, dGreen, dBlue, kotak, spanD) });