// ====================================
// VAR
// ====================================
var x = 10
var y = 15

if (y > 10) {
    var x = 5
    console.log(x) // prints 5
}

console.log(x) // prints 5

// ====================================
// LET
// ====================================
let a = 10
let b = 15

if (b > 10) {
    let a = 5    // when declared using "let" between brackets, the variable has a block scope
    console.log(a) // prints 5
}

console.log(a) // prints 10


let i = 100;

for (let i=0; i< 5; i++) {
    console.log(i)
}

console.log(i)

// ====================================
// CONST
// ====================================
function logName() {
    const name = "Matheus"
    console.log(name)
}

const name = "Pedro"

logName()

console.log(name)
