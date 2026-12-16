const prompt = require('prompt-sync')({sigint: true})

let huruf = ["a" , "b" , "c" ,"d", "e"]

for(let a = 0; a < 5; a++){
    let hasil = ""

    for(let x = 1; x <= 5; x++){
        hasil += huruf[a]
    }
    console.log(hasil)
}

