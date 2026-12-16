const prompt = require('prompt-sync')({sigint:true});

let total = 0;
let teks = ""
let a = 2

while(a <= 10){
    teks += a + " + "
    total += a;
    a += 2
}

console.log(teks + " = " + total)