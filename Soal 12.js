const prompt = require('prompt-sync')({sigint:true});

for(let c = 5; c >= 1; c--){
    let a = "";

    for(let b = 1; b <= c; b++){
        a += "*";
    }
    console.log(a);
}