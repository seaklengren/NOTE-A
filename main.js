// Program: Animal Wild Tracking
const tiger = {
  species: "Tiger",
  age: 5,
  isEndangered: true
};

const elephant = {
  species: "Elephant",
  age: 10,
  isEndangered: true
};

// write a function to get species getSpecies() 
const getSpecies = (animal) => {
  return animal.species;
};
console.log("==========getSpecies===============================");
const getSpeciesTiger = getSpecies(tiger);
const getSpeciesElephant = getSpecies(elephant);
console.log(`Get Species from tiger: ${getSpeciesTiger}`);
console.log(`Get species from elephant: ${getSpeciesElephant}`);
console.log("====================================================")

// write a function to get getAge()
const getAge = (animal) => {
  return animal.age;
};

console.log("==========getAge====================================");
const tigerAge = getAge(tiger);
const ElephantAge = getAge(elephant);
console.log(`Tiger Age: ${tigerAge}`);
console.log(`Elephant Age: ${tigerAge}`);
console.log("====================================================")

// write a function to updateAge()
const updateAge = (animal, newAge) => {
  animal.age = newAge;
  return animal;
}

const tigerAgeUpdated = updateAge(tiger, 6);
console.log(tigerAgeUpdated);
console.log("==========")

// write a function to add Habitat addHabitat()
const addHabitat = (animal, habitant) => {
  animal.habitant = "Forest";
  return animal;
};
addHabitat(tiger, "habitant");
console.log(tiger);
console.log("===================================")
// write a function to removeEndangeredStatus()
const removeEndangeredStatus = (animal) => {
  delete animal.isEndangered;
  return animal;
}

removeEndangeredStatus(tiger);
console.log(tiger);

// write a function to getProperty 

const getProperty = (animal, propertyName) => {
  return animal[propertyName];
};

console.log(getProperty(tiger, "age"));
