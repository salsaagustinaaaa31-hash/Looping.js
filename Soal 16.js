const prompt = require('prompt-sync')({sigint:true});

let b = 1
do {
    let v = b <= 5 ? b : 10 - b
    let w = " ".repeat(5 - v)
    console.log(w + "*".repeat(v))
    b++
} while(b <= 9)