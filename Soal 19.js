const prompt = require('prompt-sync')({sigint : true})

let jumlahNilaiDo = Number(prompt("masukan nilai : "))
let jumlahDo    = 0
let c           = 1

do {
    let nilai = Number(prompt("masukan nilai: "))
    jumlahDo += nilai
    c++
} while (c <= jumlahNilaiDo)

let rataRata = jumlahDo / jumlahNilaiDo

console.log("Jumlah: " + jumlahDo)
console.log("Rata rata: " + rataRata) 