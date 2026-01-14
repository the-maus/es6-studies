// ====================================
// FILTER
// ====================================

const arr = [1,2,3,4,5]

const highNumbers = arr.filter((n) => {
    if (n >= 3)
        return n
})

console.log(highNumbers)

const users = [
    {name: "Matheus", available:true},
    {name: "Lucas", available:false},
    {name: "João", available:false},
    {name: "Marcos", available:true},
]

// implicit "return" statement when using one-line arrow function
const availableUsers = users.filter((user) => user.available)  
const unavailableUsers = users.filter((user) => !user.available)

console.log(availableUsers)
console.log(unavailableUsers)