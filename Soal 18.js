const prompt = require('prompt-sync')({sigint : true})

let a = Number(prompt("masukan jumlah perkalian :"))
let b = 1

while(b <= a){
    console.log(" 1  x " + a + " = " + (1 * b))
    console.log("2 x " + b + " = " +(2 * b))
}