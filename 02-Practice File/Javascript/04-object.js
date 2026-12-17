const person = {
    name: "Leng",
    age: 26,
    greet: function() {
        console.log("Hi My name is " + this.name)
    }
}

console.log(person.greet())

