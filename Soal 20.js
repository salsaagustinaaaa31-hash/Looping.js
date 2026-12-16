const prompt = require('prompt-sync')({sigint : true})

let jumlahFor = Number(prompt("masukan jumlah perkalian :"))

for(let a = 1; a <= jumlahFor; a++){
    let hasil = ""

    for(let x = 1; x <= jumlahFor; x++){
        hasil += (a * x) + " "
    }
    console.log(hasil)
}