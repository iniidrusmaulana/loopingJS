let bintang = 5
 for(let i = 1; i <= bintang; i++){
    let spasi = " ".repeat(bintang - i);

    let bintang2 = "* ".repeat(i);
    console.log(spasi + bintang2);
 }
 for(let y = bintang - 1; y >= 1; y--){
    let spasi = " ".repeat(bintang - y); 
    let star = "* ".repeat(y);
    console.log(spasi + star);
 }