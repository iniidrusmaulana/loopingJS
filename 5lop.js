let total = 0;
let teks = "";

for (let i = 1; i <= 5; i++) {
    total += i;
    teks += (i < 5) ? i + " + " : i;
}

console.log(teks + " = " + total);