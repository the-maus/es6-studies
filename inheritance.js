// ====================================
// INHERITANCE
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

class ProductWithAttributes extends Product {
    constructor(name, price, colors) {
        super(name, price)
        this.colors = colors
    }

    showColors() {
        console.log("Colors are:")
        this.colors.forEach((color) => {
            console.log(color)
        });
    }
}

const hat = new ProductWithAttributes("Hat", 29.99, ['Black', 'Blue', 'Green'])
console.log(hat.name)
console.log(hat.productWithDiscount(30))
hat.showColors()