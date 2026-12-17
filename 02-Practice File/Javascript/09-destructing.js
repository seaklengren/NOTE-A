const person = {
    name: 'Leng',
    age: 20,
    occupation: 'Developer'
};

// const name = person.name;
// const age = person.age;
// const occupation = person.occupation;

const {name, age, occupation} = person;
console.log(name, age, occupation);


const number = [1,2,3,4,5];
// const frist = number[0];
// const second = number[1];
// const third = number[2];
// const fourth = number[3];
// const fifth = number[4];

const [first, second, thrid] = number;
console.log(first, second, thrid);