// ====================================
// CLASSES
// ====================================

class Product {
    constructor(name, price) {
        this.name = name
        this.price = price
    }

    productWithDiscount(discountPercentage) {
        return this.price * ((100 - discountPercentage) / 100)
    }
}

const shirt = new Product("Black T-Shirt", 20)

console.log(shirt.name)
console.log(shirt.productWithDiscount(10))
console.log(shirt.productWithDiscount(50))

const shoes = new Product("Green Sneakers", 120);
console.log(shoes.productWithDiscount(20))