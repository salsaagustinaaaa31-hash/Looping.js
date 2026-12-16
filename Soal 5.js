const prompt = require('prompt-sync')({sigint:true});

let total = 0;
let teks  = "";

for (let i = 1; i <= 5; i++){
    teks += i;
    total += i;
if (i < 5){
    teks += " + ";
}

}console.log(teks + " = " + total)