let bintang = 5
 for(let i = 1; i <= bintang; i++){
    let spasi = " ".repeat(bintang - i);

    let bintang2 = "* ".repeat(i);
    console.log(spasi + bintang2);
 }