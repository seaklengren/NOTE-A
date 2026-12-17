const hobbies = ["sports", "cooking"];
const copiedHobbiesArray = [...hobbies, ...["singing"]]; //... is called spread operator
// console.log(copiedHobbiesArray);

const person = {name: 'Leng', sex: "M"};
const copiedPerson = {...person, ...{hobbies: "travelling"}};
console.log(copiedPerson);