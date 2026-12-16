const prompt = require('prompt-sync')({sigint:true});

let total = 0
let a = 1
let teks = "";

while (a <= 5){
    teks += a;
    total += a;
    if(a <= 5){
        teks += " + ";
    }
    a += 2
}
console.log(teks + " = " + total)