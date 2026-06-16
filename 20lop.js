let input = parseInt(prompt("Masukkan Jumlah Perkalian:")); 
console.log("Masukkan Jumlah Perkalian: " + input);

let atas = "*\t";
for (let h = 1; h <= input; h++) atas += h + "\t";
console.log(atas);

for (let i = 1; i <= input; i++) {
    let baris = i + "\t"; 
    for (let j = 1; j <= input; j++) {
        baris += (i * j) + "\t"; 
    }
    console.log(baris);
}