let questions = [
  {
    category: "math",
    question: "What is probability?",
    choices: ["The chance of something happend.", "algebra", "geometry"],
    answer: "The chance of something happend."
  },

  {
    category: "coding",
    question: "What is function?",
    choices: ["repetable block of code", "data type", "loop"],
    answer: "repetable block of code"
  },

  {
    category: "coding",
    question: "What is loop?",
    choices: ["repetion", "data type", "loop"],
    answer: "repetion"
  },

  {
    category: "coding",
    question: "What is variable?",
    choices: ["a box", "data type", "loop"],
    answer: "a box"
  },

  {
    category: "Accouning",
    question: "What is matching principle?",
    choices: ["matching revenue and expense for the same period.", "data type", "loop"],
    answer: "matching revenue and expense for the same period."
  }
];

function getRandomQuestion(questions) {
  const randomIndex = Math.floor(Math.random() * questions.length);
  return questions[randomIndex]
};

function getRandomComputerChoice(choices) {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
};

function getResults(question, computerChoice) {
  if (computerChoice === question.answer) {
    return "The computer's choice is correct!";
  } else {
    return `The computer's choice is wrong. The correct answer is: ${question.answer}`
  }

};

const question = getRandomQuestion(questions);
const computerChoice = getRandomComputerChoice(question.choices);

console.log(question.question);
console.log(computerChoice);
console.log(getResults(question, computerChoice));