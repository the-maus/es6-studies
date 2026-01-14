// ====================================
// DESTRUCTURING
// ====================================

// destructuring arrays
const fruits = ['Apple', 'Orange', 'Papaya']
const [f1, f2, f3] = fruits

console.log(f1)
console.log(f2)
console.log(f3)

// destructuring objects
const productDetails = {
    name: "Mouse",
    price: 39.99,
    category: "Electronics",
    color: "Grey"
}

const {name: productName, price, category: productCategory, color} = productDetails

console.log(`The product name is "${productName}", it costs R$${price}, it belongs to the "${productCategory}" category and its color is ${color}`)