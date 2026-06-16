let daftarNilai = [80, 90, 75, 85, 100];

let total = 0;
let banyaknyaAngka = daftarNilai.length; 

for (let i = 0; i < banyaknyaAngka; i++) {
    total += daftarNilai[i]; 
}

let rataRata = total / banyaknyaAngka;

console.log("Daftar Nilai : " + daftarNilai.join(", "));
console.log("Jumlah       : " + total);
console.log("Rata-rata    : " + rataRata);