// ====================================
// ARROW FUNCTIONS
// ====================================

// normal function
const sum = function sum(a, b) {
    return a + b;
}

// arrow function
// const arrowSum = (a, b) => {
//     return a + b;
// }


// arrow function simplified way (for oneliners only), 
// notice you can supress the "return"
const arrowSum = (a, b) => a + b

console.log(sum(5, 5))
console.log(arrowSum(5, 5))

const greeting = (name) => {
    if (name)
        return 'Hello, ' + name + '!'
    else    
        return 'Hello!'
}

console.log(greeting("Matheus"))
console.log(greeting())

const arrowTest = () => console.log("tested");
arrowTest()

const user = {
    name: "Theo",
    sayUserName() {
        var self = this
        setTimeout(function(){
            console.log(self)
            console.log("Username: " + self.name)
        }, 500)
    },
    // when using arrow functions, 
    // there's no need to bind "this" to an extra variable
    sayUserNameArrow () { 
        setTimeout(() => {
            console.log(this)
            console.log("Username: " + this.name)
        }, 700)
    }
}

user.sayUserNameArrow()