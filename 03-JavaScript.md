# JavaScript

## Variable and String 

### Introduction to JavaScript (Theory)

#### What is JavaScript, and How Does it Work with HTML and CSS?
JavaScript is a Powerful language that bring interactivly and dynamic behavor. While HTLM is the conent and CSS is the style fo the webpage.
#### What is a Data Type, What Are the different Data Type in JavaScript?
#### What Are Variables, and What Are Guidelines for Naming JavaScript Variables?
#### How Do let and const Work Differently When It Comes to Variable Declaration, Assignment, and Reassignment?

### Introduction to Strings

#### What Is a String in JavaScript, and What Is String Immutability?
- In JavaScript, a string is a sequence of characters used to represent text data. Strings are one of the primitive data types in the language, along with number, booleans, null and undefined.
- String is immuatble. 

#### What Is String Concatenation, and How Can You Concatenate Strings with Variables?
```js
let firstName = "John";
let lastName = "Doe";

let fullName = firstName + " " + lastName; 
console.log(fullName); // John Doe
```
- If you need to add or append to an existing string, then you can use the +=
-  concat(): string concatination method. Either use + or concat() method
-  a function is a reusable block of code that performs a specific task and can be called with various inputs
-  A method, on the other hand, is a type of function that is associated with an object, meaning it operates on the data contained within that object.

#### What Is console.log Used For, and How Does It Work?

#### What Is the Role of Semicolons in JavaScript, and Programming in General?

#### What Are Comments in JavaScript, and When Should You Use Them?

### Building a Greeting Bot
```js
// Program: Build a Greeting Bot
console.log("Hi there!");
console.log("I am excited to talk to you.");
let bot;
bot = "teacherBot";

let botLocation = "the universe";

console.log("Allow me to introduce myself.");

const botIntroduction = "My name is " + bot + ".";
console.log(botIntroduction);

const botLocationSentence = "I live in " + botLocation + ".";
console.log(botLocationSentence);

bot = "professorBot";

const nicknameIntroduction = "My nickname is " + bot + ".";
console.log(nicknameIntroduction);

bot = "awesomeTeacherBot";

const newNicknameGreeting = "I love my nickname but I wish people would call me " + bot + ".";
console.log(newNicknameGreeting);

const favoriteSubject = "Computer Science";

const favoriteSubjectSentence = "My favorite subject is " + favoriteSubject + ".";
console.log(favoriteSubjectSentence);


/*
- console.log(): printing the output to the console. 
- let: is a key word to declare a variable to the console.Eg, let greeting;
- name convention: "cameCase" is used to declare a variable name in JS
- string concatination
    let firstName = "Leng";
    console.log("Hello, my name is " + frstName + ".");
    output: Hello,my name is Leng.
- reassing value to variable:
    let name = "Leng";
    console.log(name); // output: Leng

    name = "Seakleng";
    console.log(name); // output: Seakleng
*/
```
### Building a JavaScript TriviaBot

```js
// Program: Build a JavaScript Trivia Bot

console.log("Hello! I'm your coding fun fact guide!");

let botName = "Trivia";
let botLocation = "US";
let favoriteLanguage = "Python";

console.log("My name is " + botName + " and I live on " + botLocation + ".");
console.log("My favorite programming language is " + favoriteLanguage + ".");

let codingFact = favoriteLanguage;
console.log(codingFact);
codingFact = "is " + favoriteLanguage + ".";
console.log(codingFact);

codingFact = "Let Learn" + favoriteLanguage + ".";
console.log(codingFact);

console.log("It was fun sharing these facts with you. Goodbye! - " + botName + " from " + botLocation + ".");
// cosole.log("condingFact"); 
```
```js
//Program: Build a Sentence Maker
```
### Working with Data Types
#### What is Dynamic Typing in JavaScript, and How Does it Differ from Statiscall Typed Languages?
- Dynamic Typing: JavaScrpt
- Static Typing: C, C##,..
Dynamic Type language like JavaScript is more flexibility for the variable upate the type but that likely can cause error during the execution time, while static type programing like C or C## more strict where we need to delare the type of the variable and the value of the vairale cannot updated but it is safer during the exection time.

#### How Does the `typeof` operator work, and What is the typeof null Bug in JavaScript?

`typeoff`
Question:
- What does the `typeof` operator return when used on a string in JavaScript? ans: stirng
- what is `typeof null` considered a bugg in JavaScript? ans: it returns 'object' instead of null.
- What does the `typeof` operator return when use on a number in JavaScrip? ans: number

```js
let num = 42;
console.log(typeof num); // "number

let isUserLoggedIn = true;
console.log(typeof isUserLoggedIn); // "boolean"

let exampleVariable = null;
console.log(typeof exampleVariable); // "object"
```
#### JavaScript Variables and Data Types Review
#### JavaScript Variables and Data Types Quiz
avaScript Variables and Data Types Quiz
To pass the quiz, you must correctly answer at least 18 of the 20 questions below.

1. Which of the following best describes JavaScript? ans: A programming language used for web development.

2. Which of the following is NOT a JavaScript data type? ans: Double

3. Which of the following is NOT a valid JavaScript variable declaration? ans: public Int x;

4. Which of the following is a common naming convention for variables in JavaScript? ans: Camel case

5. What is the difference between let and const variable declarations in JavaScript? ans: const cannot be re-assigned or re-declared. let can be re-assigned, but not re-declared.

6. Why are strings considered immutable in JavaScript? ans: Once a string is created, you cannot change its characters directly.

7. How would you print out the string Hello, world! in the console in JavaScript? ans: console.log("Hello, world!");

8. What does the code below do?
```js
let hello = "Hello";
hello += " world";
console.log(hello);
``` 
ans: Combines the current value of hello with the string " world", reassigns it to hello, and prints it to the console.

9. Which JavaScript character is used to mark the end of a statement? ans: ;

10. Which of the following is a valid single line comment syntax in JavaScript? ans: //

11. Dynamic typing in JavaScript means that: ans: JavaScript infers the type based on the value assigned to the variable.

12. Which of the following prints out the type of the variable x in the console? ans: console.log(typeof x);

13. What will be the output of console.log(typeof null);? ans: "object"

14. Which of the following is a valid multi-line comment in JavaScript?
ans: 
/*
This is a
multi-line
comment
*/

15. Which of the following declares a variable in JavaScript that cannot be changed? ans: const x = 0;

16. Which of the following is a valid variable name in JavaScript? 4cats, tart@n, $number
!!dogs ans: $number
17. Which of the following is NOT a valid string concatenation method in JavaScript?

```js
console.log(string1 + " " + string2);
console.log("string1 " + string2);
console.log(string1.concat(" ", string2));
console.log(string1 string2);
```
ans: console.log(string1 string2);

18. Which of the following variable names uses camel case correctly? ans: aLongVariableName

19. Why is it beneficial to use semicolons explicitly even though JavaScript has Automatic Semicolon Insertion? ans: To allow for better debugging and error tracing.

20. Which of the following is NOT a JavaScript data type? ans: Float

### Working with Strings in JavaScript
#### What is the Bracket Notation, and How Do You Access Character from a String?
- Bracket Notation = [] . use square braket
- Index: position of the character in the string, and it is zero base index. 
- Accssing a string
```js
let greeting = "hello";
console.log(greeting[0]); // h

let twoLetter = greating[0] + greating[1];
console.log(twoLetter); //he

console.log(greeting[greeting.length - 1]); // "o"
```
#### How do you create a newline in string and escape strings?
escape sequence = \n ==> new line
escaping characters = this happend when we want the use the quoate and double quotation is interupted.
```js
// new line
let poem = "Roses are red,\nViolets are blue,\nJavaScript is fun,\nAnd so are you.";
console.log(poem);
/*
"Roses are red,
Violets are blue,
JavaScript is fun,
And so are you
*/
```
```js
let statement = "She said, \"Hello!\"";
console.log(statement); // She said, "Hello!"
```
```js
let quote = 'It\'s a beautiful day!';
console.log(quote); // It's a beautiful day!
```

#### What Are Template Literals, and What is String Interpolation?
- Template literals is the powerful way of working with the string because it allow to insert the variable directly inside the template literal without using double or single quatation mark.
- See example below

```js
let greeting = "Hello";
let name = "leng";
console.log(`${greeting} ${name}. you look nice!`)
```
Above code is call tamplate literals what it does is wrape the variable and stirng to gether uisng backtick(``) without using single or double quoation mark and + operator. Also we do not need to use \n or escape charactor if we want to insert a new line simply just enter the new line in the code.

#### How can you find the position of a substring in a String?

```js
let sentence = "I love coding";

// Find the first position of love
let lovePosition = sentence.indexOf("love"); // output: 3. It is index 3 or in the third position.

// Find the first position of Math
let mathPosition = sentence.indexOf("math"); // output: -1. -1 means that it cannot find the position of math. it does not exist.

// Find the first posion of Coding
let codingPosition = sentence.indexOf("Coding"); // output: -1. indexOf method is casse sentive so that it cannot find.

// Find the first location fo coding start from the fifth location.
let secondCondingPostion = sentence.indexOf("coding", 5); //output: 6
```
Note: 
 - `indexOf` is a method that is used with string ot find the frist location of the substring. It takes 2 arguement text and starting location where the second argument is optional.
 - In above exammple, I love coding is the string where love and coding is the sub string.

 #### What is promt() method, and how does it work?
 - promt() is a method to get user input. It is similare to input() in python and scanf in C.
 - promt() takes two arguments. First argument is the value that user input and the second argument is the default value, and it is optional.
 - if the user cancell the promt, the promt() will return null value.

#### Build a Teacher Chatbot
```js
// Program: Build a Teacher Chatbot

console.log("Hi there!");

const botName = "teacherBot";

const greeting = `My name is ${botName}.`;
console.log(greeting);

const subject = "JavaScript";
const topic = "strings";

const sentence = `Today, you will learn about ${topic} in ${subject}.`;
console.log(sentence);

const strLengthIntro = `Here is an example of using the length property on the word ${subject}.`;
console.log(strLengthIntro);

console.log(subject.length); // length is the property:

console.log(`Here is an example of using the length property on the word ${topic}.`);
console.log(topic.length);

console.log(`Here is an example of accessing the first letter in the word ${subject}.`);

console.log(subject[0]);

console.log(`Here is an example of accessing the second letter in the word ${subject}.`);
console.log(subject[1]);

console.log(`Here is an example of accessing the last letter in the word ${subject}.`);

const lastCharacter = subject[subject.length - 1];
console.log(lastCharacter);

const learningIsFunSentence = "Learning is fun.";

console.log("Here are examples of finding the positions of substrings in the sentence.");

console.log(learningIsFunSentence.indexOf("Learning"));

console.log(learningIsFunSentence.indexOf("fun"));
console.log(learningIsFunSentence.indexOf("learning"));

console.log("I hope you enjoyed learning today.");
```
### Working with Strings Character Methods
#### What is ASCII, and How does it work with `charCodeAt()` and `fromCharCode()`?
- There are two things to cosider firstly is ASCCI or Amercian Stardard Code Inter change and another one is Unicode (UTF-16)
- ASCII: American Strandard Code interchagne. It is univeral code that machine know.
- JavaScript use Unicode(UTF-16) internally, ASCII value match the first 128 Unicode characters, which is why ASCII base example work with JavaScript
- They need to use ASCII or UTF-16 because programing langauge is numeric value they need some sort of method to deal with text or string. In turn, ASCII or UTF exist, it is a table where mappy the letter the number so that they can manapulate the text. 
- `CharCodeAt()` : they know the number value so that use this method to know the letter. 
- `fromCharCode()`: they know the letter so that they use this mothod to know the numberic value.
```js
let letter = "A";
console.log(letter.charCodeAt()); // output: 65

let symbol = "!";
console.log(symbol.charCodeAt()); // output: 33

let char = String.fromCharCode(65); // output: "A"
let char = String.fromCharCode(97); // "a"
```
### Working with string seach and slice methods

#### How can you test if a string contain substring?
 - In some event we need to text if the specific substring include in the string before doing any action
 - In that case, we use include() method to check that
 - include method return true or false and it takes two arguements, but the second one is optional.
 - This method is case sensitive.

 ```js
 let text = "I like reading the books";
 checkReadingExist = text.include("reading") // output: True
 checkBooksExist = text.include("books",7); // check if the `books` is exist. Check from index 7. output: True
 checkLikeExist = text.include("Like"); // output: False, casesenstive.
 ```

 #### How can you extract substring from the string?
- Sometime you need to extract a subtring from the string. the common methodis `slice()`
- `slice(startIndex, endIndex:)` has two paramenters.
```js
let text = "Hello, world!";

let hello = text.slice(0, 5); // output: hello (start from index 0 to index 5 but not incldue index 5)
let world = text.slice(7); // ouput: world! (start from index 7 till the end of the string)
let rld! = text.slice(-4); // output: rld! (extract the last four character of the string.)
```
```js
let secondText = "Learning JavaScript is fun!"
let sliceText = secondText.slice(9, -5)

/*
- first start from index 9: JavaScript is fun!
- Working with negative index: remove the last 5 letters
- output: --> JavaScript is

*/
```
#### Build a String Inspector
```js
const fccSentence = "freeCodeCamp is a great place to learn web development.";

console.log("Here are some examples of the includes() method:");

const hasFreeCodeCamp = fccSentence.includes("freeCodeCamp");
console.log(`fccSentence.includes("freeCodeCamp") returns ${hasFreeCodeCamp} because the word "freeCodeCamp" is in the sentence.`);

const hasJavaScript = fccSentence.includes("JavaScript");
console.log(`fccSentence.includes("JavaScript") returns ${hasJavaScript} because the word "JavaScript" is not in the sentence.`);

const hasLowercaseFCC = fccSentence.includes("freecodecamp");
console.log(`fccSentence.includes("freecodecamp") returns ${hasLowercaseFCC} because includes is case-sensitive.`);

const message = "Welcome to freeCodeCamp!";

console.log("Here are some examples of the slice() method:");

const platform = message.slice(11, 23);
console.log(`The word "${platform}" was sliced from the message.`);

const greetingWord = message.slice(0, 7);
console.log(`The first word is "${greetingWord}".`);

const endPunctuation = message.slice(-1);
console.log(`The ending punctuation mark is a "${endPunctuation}"`);

console.log("Workshop complete! You now know how to use includes() and slice().");
```

### Working with String Format Methods
#### How can you change the casing for a string?
In some cases, we want to change the case of the text, for example we want to change all letter from lowercase to uppercase or form uppercase to lowercase. JavaScript has 2 built in methods `toUpperCase()` and `toLowerCase()` to achieve these tasks. However, it is important to note that these two built=in method does not modify an exiting varaible but we need to create new variable to store them.

```js
let greeting = "Hello World!";
let greetingUpperCase = greeting.toUpperCase(); // output: HELLO WORLD!
let greetingLowerCase = greeting.toLowerCase(); // output: hello world!
```

#### How can you Tirm whitespace from the string?
- In many cases, we want to remove the white space of the word or text so that it easy for use to make a comparision or display.
- `trim()`, `trimStart`() and `trimEnd()`. These 3 mehtods allows us to trim the text.

```js
let greeting = " hi ",
let greetingTrim = greeting.trim(); //removed whrite space from the beginning and the end.
let greetingTrimStart = greeting.trimStart();
let greetingTrimEnd = greeting.trimEnd();
```
#### Build a string formater
```js
const userInput = "   Hello World!   ";
console.log("Original input:");
console.log(userInput);

const cleanedInput = userInput.trim();
console.log("Result of trimming whitespace from both ends:");
console.log(cleanedInput);

const trimmedStart = userInput.trimStart();
console.log("After using the trimStart() method, leading spaces removed:");
console.log(trimmedStart);

const trimmedEnd = userInput.trimEnd();
console.log("After using the trimEnd() method, trailing spaces removed:");
console.log(trimmedEnd);

const upperCaseInput = cleanedInput.toUpperCase();
console.log("Result of using the toUpperCase() method:");
console.log(upperCaseInput);

const lowerCaseInput = cleanedInput.toLowerCase();
console.log("Result of using the toLowerCase() method:");
console.log(lowerCaseInput);

const lowercaseWord = "camelcase";
const camelCasedVersion = lowercaseWord.slice(0, 5) + lowercaseWord[5].toUpperCase();
console.log("Camel cased version:");
console.log(camelCasedVersion);
```

#### Working with String modification method