function myFunction (a, b) {
    return a + b
}

const myArrowFunction = (a, b) => {
    return a + b;
}

const secondArrowFunction = (a, b) => a + b; // arrow function is good with one statment

const random = () => 10;

console.log(myFunction(1, 2), myArrowFunction(1, 2), secondArrowFunction(4,5), random());

