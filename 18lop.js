let jumlahPerkalian = 10; 
let batasBaris = 10;

for (let i = 1; i <= batasBaris; i++) {
    let satuBaris = ""; 

    for (let y = 1; y <= jumlahPerkalian; y++) {
        let hasil = y * i;
        
        satuBaris += y + " x " + i + " = " + hasil + "    ";
    }

    console.log(satuBaris);
}