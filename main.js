// Program: Sentence Analyser

let sentence = "I lo"
function getVowelsCount(sentence) {
  let vowels = 'aioue';
  let count = 0;
  for (let char of sentence.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}



function getConstCount(senetence) {
  let vowels = 'aioue';
  let count = 0;
  for (let char of senetence.toLowerCase()) {
    if (char >= 'a' && char<= 'z' && !vowels.includes(char)) {
      count++
    }
  }
  return count;
}

function getPunctuationCount(sentence) {
  let vowels = 'aioeu';
  let count = 0;
  for (let char of sentence.toLowerCase()){
    if (char >= "a" && char <"z") {
    } else {
      count++;
    }
  }
  return count++;
}


let test = getVowelsCount(sentence);
let test2 = getConstCount(sentence);
let test3 = getPunctuationCount(sentence);
console.log(test);
console.log(test2);
console.log(test3);
```

#### Build a sentence Analyser
```js
function getVowelCount(sentence) {
  const vowels = "aeiou";
  let count = 0;

  for (const char of sentence.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

const vowelCount = getVowelCount("Apples are tasty fruits");
console.log(`Vowel Count: ${vowelCount}`);

function getConsonantCount(sentence) {
  const consonants = "bcdfghjklmnpqrstvwxyz";
  let count = 0;

  for (const char of sentence.toLowerCase()) {
    if (consonants.includes(char)) {
      count++;
    }
  }
  return count;
}

const consonantCount = getConsonantCount("Coding is fun");
console.log(`Consonant Count: ${consonantCount}`);

function getPunctuationCount(sentence) {
  const punctuations = ".,!?;:-()[]{}\"'–";
  let count = 0;

  for (const char of sentence) {
    if (punctuations.includes(char)) {
      count++;
    }
  }
  return count;
}

const punctuationCount = getPunctuationCount("WHAT?!?!?!?!?");
console.log(`Punctuation Count: ${punctuationCount}`);

function getWordCount(sentence) {
  if (sentence.trim() === "") {
    return 0;
  }
  
  const words = sentence.trim().split(" ");
  let count = 0;

  for (const word of words) {
    if (word !== "") {
      count++;
    }
  }

  return count;
}

```