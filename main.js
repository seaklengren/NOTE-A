// Build a Quize Game

let questions = [
  {
    category: "Python",
    question: "What is a list in Python?",
    choices: ["A collection of data", "A sequence of tex", "A key values pair"],
    answer: "A collection of data"
  },

  {
    category: "Data Anayst",
    question: "What is data modelling?",
    choices: ["Define table relationship", "A unique key vlaue", "Primary Key"],
    answer: "Define table relationship"
  },

    {
    category: "PowerBI",
    question: "What is PowerBI?",
    choices: ["Database", "Business Intelligence", "Add on Excel"],
    answer: "Business Intelligence"
  },

  {
    category: "Python",
    question: "What is a variable?",
    choices: ["A repetable block of code", "A box that store a value", "A number"],
    answer: "A repetable block of code"
  },

    {
    category: "Excel",
    question: "Explian SUMIFS()?",
    choices: ["sum with multiple condition", "A sum with only one condition", "A sum without condition"],
    answer: "sum with multiple condition"
  },

];

function getRandomQuestion(questions) {
  randomIndex = Math.floor(Math.random() * questions.length);
  return questions[randomIndex];
};

// console.log(getRandomQuestion(questions));
console.log(questions[1]);