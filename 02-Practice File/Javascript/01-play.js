var name = "Seakleng";
var age = 20;
var UserHobbies = true;
console.log(name, age, UserHobbies);
var nameAgeCombination = name + age;

function WhoIsUser(name, age) {
    console.log(nameAgeCombination);
    return "Name is " + name + ", Age is " + age;
}

console.log(WhoIsUser(name, age));

// var is a key to declare a global variable