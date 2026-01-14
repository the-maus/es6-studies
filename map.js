// ====================================
// MAP
// ====================================

const products = [
    {name: "Shirt", price: 10.99, category: "Clothes"},
    {name: "Air-Fryer", price: 149.99, category: "Electronics"},
    {name: "Stove", price: 400, category: "Electronics"},
    {name: "Jeans", price: 50.99, category: "Clothes"},
]

// differently from .filter(), .map() function makes changes to the array items
products.map((product) => {
    if (product.category == 'Clothes')
        product.onSale = true
})

console.log(products)