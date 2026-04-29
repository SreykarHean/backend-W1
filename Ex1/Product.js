//Question9
export class Product {
    constructor(name, price) {
        this.name = name
        this.price = price
    }
    displayInfo(){
        return `Name: ${this.name}, Price: $${this.price}`
    }
}

const p = new Product("Laptop", 999)
console.log(p.displayInfo())


