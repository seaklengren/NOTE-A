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

### Working with String modification method
#### How can we replace part of our string with another?
- Some time you want to replace a speficic word or part of the word in the sentence or string. In turn, to achieve that you can use `replace()`.
- As string in JavaScript is mutbale so that whenever you use `replace()`, you did not modified the existing string but you need to stroe the value within the new string.
- `repace()` method replace the first occurence of the word in the sentence or in the string. 
- Also it is case-sensitive.

```js
let loveMath = "I love math , and I do a lot of exercise at home.";
let likeMath = loveMath.replace("love", "like"); // output: I like math, and I do a lot of exercise at home"
let WeLikeMath = likeMath.replace("i", "We"); // output: case-sensitive so that i is not found
let YouLikeMathc = likeMath.replace("I", "You") // output: You love math, and I do a lot of excercise at home.
```
#### How can we repeat a string x number of time
- `repeat(count)`: this method allow us to repeat a string a number of time.
- count is a paramter and it should be positive integer.
- if count = 0 than it returns an emtry string.
- if count < 0 that it returns an error (rangeError)
- if count is floating point number then it will round down
- count must be a finit number. If it is inifit number it will return an error same as count < 0 which is rangError.
- In JavaScript infinity is a speical value that represent an infinite quantity. It used to denote numbers that are larger that any finite number.
- use `replaceAll()` if you need to replace all occurrence of the word in the sentence.

```js
let name = "leng"
let updateName1 = name.repeat(4); // output: lenglenglengleng
let updateName2 = name.repeat(-2); // output: RangeError
let upateName3 = name.repeat(0) // output: ""
let updateName4 = name.repeat(2.7) // output: lengleng
```
#### Build a String Transformer
```js
const originalString = "I love cats.";
console.log("Original string:");
console.log(originalString);

const replacedString = originalString.replace("cats", "dogs");
console.log("After using the replace() method:");
console.log(replacedString);

const exampleSentence = "I love cats and cats are so much fun!";
console.log("Original sentence:");
console.log(exampleSentence);

const dogsOnlySentence = exampleSentence.replaceAll("cats", "dogs");
console.log("Replacing all occurrences of cats with dogs:");
console.log(dogsOnlySentence);

const learningSentence = "I love learning!";
console.log("Original learning sentence:");
console.log(learningSentence);

const repeatedLove = "love ".repeat(3).trimEnd();
console.log(repeatedLove);

const newSentence = `I ${repeatedLove} learning.`;
console.log(newSentence);
```
#### JavaScript Strings Review
I will do a self reflection on this part without looking at what they got!
- string is primitive data type in Js and it is immutabe.

#### JavaScript Stirng Quiz
I am not sure about the below question.
Which of the following is the correct syntax for escaping quotes?. "She said, \"Hello!\""
--- 
## Booleans and Numbers
### Working with Numbers and Arithmetic Operators
#### What Is the Number Type in JavaScript, and What are the different Types of Numbers Available?
- Unlike other programming language that separate whole number as an integer and decimal number as float or double, in JavaScript all those types are consider as `Numberic Data Type`

```js
const wholeNumber = 10;
const decimalNumber = 1.3;
const negativeNuber = -5;
const notANumber = 'name`/2;

console.log(typeof wholeNumber); // number
console.log(typeof decimalNumber); // number
console.log(typeof negativeNuber); // number
console.log(typeof notANumber); // output: NaN-->Stand for not a number, type is Number
//NaN: is also a number
```
- Apart from standard decimal system (base 10), JavaScript is also support number in different bases
    - Binary: base-2 system that use only digits 1 and 0
    - Octal: base-8 system that use only digits 0-7
    - Hexadecimal: base-16 that use digit from 0-9
    - letter: a-f, as display in css hex colors.

#### What are the different Arithmetic Operators in JavaScript?
#### What happend if you try to do calculation with number and strings?
type coercion: ne data type is converted into another.

```js
const add = 30 + '5'; // output: 305, type: string
const minus = 30 - '5'; // output: 25, type: number
const division = '10'/'2'; // output: 5, type: number
const addString = 'hello' + 1; // output: NaN, type: number
const minusString = 'hello' - 1; // output: Nan: type: numer
const multiplyString = 'hello' * 1; // output: NaN: type: number
const divsionString = 'hello'/3; // output: NaN: type: number
const boolTrueString = true + 1; // outptu: 2 . type: number
const boolFasleString = false + 1; // output: 1 , type: number
const boolAddString = 'hello' + true; // output: helloture, type: string
const addNull = null + 5; // output: 5, type: number
const addUndifined = undefined + 5; // output: Nan Number
```
JavaScript anto conversion and do the operation at the run time 

#### Debug Type Coercion Errors in a Buggy App

```js
const firstResult = 5 + 10;
console.log(`5 + 10 = ${firstResult}`);

const secondResult = 8 - 5;
console.log(`8 - 5 = ${secondResult}`);

const thirdResult = 1 + 5;
console.log(`1 + 5 = ${thirdResult}`);

const fourthResult = 0 + 8;
console.log(`0 + 8 = ${fourthResult}`);

const fifthResult = 10 * 2;
console.log(`10 * 2 = ${fifthResult}`);

const sixthResult = 0 + 22;
console.log(`0 + 22 = ${sixthResult}`);
```
### Working with Operator Behavoir
#### How Does operator precence work
- Same as math operator precenece refer the order of the operation in JavaScrip

```js
let mathOperation = 2 + 3; // output: 5
let mathOperation2 = 2 + 3 * 5; // output: 17
let mathOpeation3 = 2 - 4/2; // ouput: 0;
```
#### How does the increasement and decrement operator work?

```js
let x = 10;
let y = 5;
console.log(++x); // 10
console.log(--y); // 4
```

```js
let x = 3;
let y = ++x;
console.log(y); // 4 was increment before assignment
```

#### What are compound assignment operator in JavaScript and how does it work?

x += y; ==> x = x + y

- %= 
- **= 
- &=
- |= 

#### Debug Increment and Degrement Operator Errors in a Buggy App
```j
let counter = 10;
console.log(`Counter is currently ${counter}`);

let updatedCounter = ++counter;
console.log(`Counter is now ${updatedCounter}`);

let score = 8;
console.log(`Score is currently ${score}`);

let finalScore = score++;
console.log(`Score is still ${finalScore}`);

let coins = 3;
console.log(`Coins is currently ${coins}`);

let updatedCoins = --coins;
console.log(`Coins is now ${updatedCoins}`);

let health = 7;
console.log(`Health is currently ${health}`);

let newHealth = health--;
console.log(`Health is still ${newHealth}`);
```
### Working with comparison and Boolean Operators
#### What are boolean and how do they work with equality and inequality
```js
let goodMovie = true;
console.log(godMovie); // true

if (goodMovide) {
    console.log("This is a a good movie");
} else {
    console.log("This is not a good movie"):
} // this is a good movide

console.log(5 == "5"); //true
console.log(5==="5"); // false, this call strict equality operator. That's no type conversion at the run time.
console.log(5 != "5"); // fasle, this false becuase before the comarision "5" has been convet to number
console.log(!== "5"); // true
```
**Best Practise** It is considered best practise to use strict inequality and equality operator whenever possible. as they do not perform coercion (type coversion) 

-  What happend when we use == ? ans: it perform type coercion, converting values to the same type before conparing them. 
#### What are comparsion operator and how do they work?
```js
let a = 6;
let b = 5;
let c = 5
console.log(a > b); // true
console.log(b > a); // false
console.log(a >= c); //true
console.log(a <= c); // false
```
### Build a Logic Checker App
```js
// A truthy value is a value that evalueate to true in a booean context, ex Non-emty string, Non-zero number and boolean true

// Falsy values are values that evaludate to false in the boolean context. "" (empty sting), 0, false, null, undefine, Nan

/*
if (condtion) {
    console.log("Statment");
}
*/

const hasDeveloperJob = true;

if (hasDeveloperJob) {
  console.log("Timmy is employed as a developer.");
}

const isTimmyAGamer = false;

if (isTimmyAGamer) {
  console.log("Timmy loves to play World of Warcraft.");
}

const timmyAge = 15;

if (timmyAge < 16) {
  console.log("Timmy is old enough to drive.");
} else {
  console.log("Timmy is not old enough to drive.");
}
```
### Working with Unary and Bitwise Operators
#### Whare are Unary Operator and how does it work?
- Act on a single operand to perform operations like type conversion, value manapulaiton or check certian condition.
```js
const str = '43';
const strToNum = +=str; 
console.log(strToNum) // 43
console.log(typeof str); // string
console.log(typeof, strToNum) // number

const strToNegativeNum = -str;  // -43

// the above call unary plus and unary & unaray negation

// ! is anoter unary operator. It is an opposit of boolean
let isOnline = true;
console.log(!isOnline); //false

let isOffline = false;
console.log(!isOffline); // true

- bitwisre ~ ( call tilde), it inverts the binary representation of number. Computer store a binary format

const num = 5; // the biary for 5 is 00000101
console.log(~num); // -6
// In this example, 5 became -6 because by applying the ~ operator to 5 ==> -(5+1) 

const result = void (2+2);
console.log(result); // undefined

// void is commoly used in hyperlink to prevent negivation
<a href="javascript:void(0);">Click Me</a>
```
#### What Are Bitwise Operators, and How Do They Work?
```js
let a = 5; //Binary :101
let b = 3; // Binary: 011
console.log(a&b); // // 1 (Binary: 001)
console.log(a | b); // 7 Binary: 111
```
??? I am not comfortable with this section and will revisit again.

### Working with Conditional Logic and Math Methods
#### What are conditional statment, and how do if, else if and else statment work?

Truththy value:
- non-empty strings, for example, hello
- any number other than 0 and -0, for example, 4, -5, and others
- narrays
- objects
- the boolean true

 falsy values:
-  boolean false
- 0 (zero)
- "" (empty string)
- null
- undefined
- NaN (Not a Number)

```js
const score = 87;

if (score >= 90) {
 console.log('You got an A'); 
} else if (score >= 80) {
 console.log('You got a B'); // You got a B
} else if (score >= 70) {
 console.log('You got a C');
} else {
 console.log('You failed! You need to study more!');
}
```

**The Ternary Operator**
The ternary operator is a compact way to write if statment. It has 3 parts: a condition, a result if the condition is true, 
syntax: condion? expressionIfTrue: expresionIfFalse;

```js
const temperature = 30;
const weather = temperature > 25 ? 'sunny': 'cool';
console.log(`It's a ${weather} day!`);
```

#### What are binary logical operators, and how do they work?
- Study Logical AND, Logical OR and null;

See example below:

```js
const result = true && 'hello' // output: hello, both operands true and hello are true so that it will log to the console as hello; why hello is true because it is a non-emty string or truthy value.

const result = 0 && 3; // 0 is the falsy value, so that the operance is false and the output is 0

const result = false && 0; // as false is a falsy value so that fasle is logged to the console.
```

```js
if (2 < 3 && 4 < 5) {
  console.log("The block is runed.");
} else {
  console.log("The block is not runned")
};
```

```js 
const result = 'This is truthy` || false;
consolo.log(result);


const = null ?? 'default'; // default

```

```js

const userSetting = {
  them: null;
  volumn: 0;
  notification: false
};

let them = userSetting.them ?? 'light'; // output: light
```
nullish coalescing (??) operator do: it returns the second value only if the first is null or undefined.

#### What is the math object in JavaScript, and What are some common methods?
- Math.random(): method generate a random floing point number  between 0 and 1 inclusive.
```js
const randNumber = Math.random();
const smallest. = Math.min(1, 3, 4, 5);
const largest = Math.max(2,3,4);

console.log(Math.ceil(4.3)); // 5 round the integer to the nearest whole number.
console.log(Math.floor(4.3)); //4
colsole.log(Math.round(4.3)) // that is a hybride approach.
```
??? there are more section. I will return.

- Formulas used to generate random number between two number.
Math.random() * (maximum - minimum) + minimum;
Math.floor(Math.random() * (maximum - minimum) + minimum);
### Build a Mathbot
```js
const botName = "MathBot";
const greeting = `Hi there! My name is ${botName} and I am here to teach you about the Math object!`;

console.log(greeting);

console.log("The Math.random() method returns a pseudo random number greater than or equal to 0 and less than 1.");

const randomNum = Math.random();
console.log(randomNum);

console.log("Now, generate a random number between two values.");

const min = 1;
const max = 100;

const randomNum2 = Math.random() * (max - min) + min;
console.log(randomNum2);

console.log("The Math.floor() method rounds the value down to the nearest whole integer.");

const numRoundedDown = Math.floor(6.7);
console.log(numRoundedDown);

console.log("Now, generate a random integer between two values.");

const randomInt = Math.floor(Math.random() * (max - min) + min);
console.log(randomInt);

console.log("The Math.ceil() method rounds the value up to the nearest whole integer.");

const numRoundedUp = Math.ceil(3.2);
console.log(numRoundedUp);

console.log(
  "The Math.round() method rounds the value to the nearest whole integer."
);

const numRounded = Math.round(2.7);
console.log(numRounded);
const numRounded2 = Math.round(11.2);
console.log(numRounded2);

console.log("The Math.max() and Math.min() methods are used to get the maximum and minimum number from a range.");

const maxNum = Math.max(3, 125, 55, 24);
console.log(maxNum);
const minNum = Math.min(6, 90, 14, 90, 2);
console.log(minNum);

console.log("It was fun learning about the different Math methods with you!");
```

#### Build a fortune teller
??? I need to return and do this test again
```js
let fortune1 = "Your cat will look very cuddly today.";
let fortune2 = "The weather will be nice tomorrow.";
let fortune3 = "Be cautious of your new neighbors.";
let fortune4 = "You will find a new hobby soon.";
let fortune5 = "It would be wise to avoid the color red today."; 

let randomNumber = Math.floor(Math.random() * 5) + 1;
let selectedFortune = randomNumber;
if (randomNumber === 1) {
  selectedFortune = fortune1;
} else if (randomNumber === 2) {
  selectedFortune = fortune2;
} else if (randomNumber === 3) {
  selectedFortune = fortune3;
} else if (randomNumber === 4) {
  selectedFortune = fortune4;
} else if (randomNumber === 5) {
  selectedFortune = fortune5;
} 

console.log(selectedFortune);
```
### Working with number and common number method
#### How Does does isNaN work?
In javascript NaN is stand for Not a Number. It is consider as Numberic data type.

```js
let result = 0/0;
console.log(result); // NaN
console.log(NaN === NaN) // NaN; it looks the same but it is undefined behavouir so that we cannot make the comparison.
// ---> To solve this challenge in Javasript we use isNaN(); however sometime, it can produce an unexpetec outcome.

console.log(isNaN(NaN)); // true
console.log(isNaN(undefined)); // true
console.log(isNaN({})); // true

console.log(isNaN(true)); // false
console.log(isNaN(null)); // false
console.log(isNaN(20)); // false

console.log(isNaN("20")); //false: "20" is converted to 20
console.log(isNaN("20.2")); // false: "20.2" is converted to 20.2

console.log(isNaN("")); // false: emty string is conveted to 0
console.log(" "); //false: string with emty space is converted to 0\

console.log(isNaN("test")); // true: test is not a number

let a = 0;
let b = 0;
let result = a / b;

if (Number.isNaN(result)) {
  result = "Error: Division resulted in NaN";
}

console.log(result); // "Error: Division resulted in NaN"
```
#### How do the parseFloat() and parselnt() Methods work?
- parseFloat() and parseInt() are the method that is used to covert the number to the string.
```js
console.log(parseFloat("  3.14"));  // 3.14
console.log(parseInt("  42"));      // 42

console.log(parseFloat("+3.14"));  // 3.14
console.log(parseInt("-42"));      // -42

console.log(parseInt("10.99")) // 10
console.log(parseFloat(" -42abc")); // -42
parseFloat("3.14.15") // 3.14
```
#### What is the toFixed() method, and how does it work?
- `toFix()` is a built in JavaScript function. 
```js
let num = 3.14159;
consoloe.log(num.toFix(2)); // output: "3.13", it return string rather than number because this method is used to disply rather an for calculation.
console.log(num.toFix()); // output: "3"
// toFix() is round the number same as round()
```

### JavaScript Math Review
??? --> I will return on this section and base on my memory, I will write everything from the scractch.

other Note: == only compare value while === compare both value and type

### Understanding Comparision and Conditions
#### How Do Comparisions Work with Null and Undefined Data Type?
- I study `null` and `undefined` data type.
- These two values are different. It represent the missing of value
- `undefined` means a variable has been declared with no value.
- when comparing `null` and `undefined` using == and === will output differntly

```js
console.log(null == undefined); // ture, the output is true because it check only the value not the type
console.log(null === undefined); // false, while null and undefined represent unknow value but the javascript does not know its type

// These comparison return fasle because null and undefined are eualy each other themself when using `==` but to compare with other, it was tricky and can give an expected output, so that it is recommend to use stick compariong (===) while comparing null or undefined with other.
console.log(null == 0); //false
console.log(null == " "); // false
console.log(undefined == 0); //false
console.log(undefined == "") //false

console.log(null > 0); //false
console.log(null == 0); //false
console.log(null >= 0); // true

console.log(undefined > ); //false
console.log(undefined < 0); //false
console.log(undefined == 0); //false
```

#### What are Swith Statments and How Do they differ from if/else chains?

```js
let dayOfweek = 3;

switch (dayOfWeek) {
  case 1:
    console.log("It's Monday! Time to start the week strong.");
    break;
  case 2:
    console.log("It's Tuesday! Keep the momentum going.");
    break;
  case 3:
    console.log("It's Wednesday! We're half way.");\
    break;
  case 4:
    console.log("It's Thurday! Almost the weekend.");
    break;
  case 5:
    console.log("It's Friday! The weekend is near.");
    break;
  case 6:
    console.log("It's Saturday! Enjoy your weekend.");
    break;
  case 7:
    console.log("It's Sunnday! Rest and Recharge.")
  default:
    console.log("It is invalid day. Please Enter1")
}
```
As seen the above example, the different between `switch` and `if/else` is:
  - `switch`: we have only one variable, and we check multiple cases with only that variable to see with chase it true.
  - `if/else`: is more complex cases, where multiple variables...
  - For `break` as seen in the above code is to end the statment if any case is match and exit the comprision
  - Without `break` the code will run forever like indifinit loop. It called "fall-through"
  - switch is use `===` for comparion as it is type conversion during the exection
  -  The default case is an optional case and only executes if none of the other cases match.
#### JavaScript Comparison and Condion Review
???

#### JavaScript Comparison and Condition Quiz

```js
const a = 2;
if (1 == "1") {
  let b = 3;
  console.log(a + b);
}
console.log(b); // the project error because b is not defined outside the if stamtent. We cannot print that
```
---
## Functions
###  Working with Function
- Function: a reusebale block of code.
```js
// Syntax:
function greeting() {
  console.log("Hello Leng");
}
greeting() // output: Hello Leng
// 
```
- The above code create a function name greeting.
- When we want to use that function, we can call it. 
- To call the function, we can it names followed by parenteses greeting().
- Paramenter and Arguments: 
  - Parameter: is a variable or place holder when we create a function.
  - Arguments: is the actual value we pased to the place holder when we call the function.

Below is the update code.
```js
function greeting(name) {
  console.log(`Hello, ${name}`);
}
greeting("Leng"); //output: Hello, Leng

// In this case, name is a place holder. It happends when we created a function.
// "Leng" is an actual value of name, and it happends when we call the function.
```
- Return value: after function is execute, it always return the value. but we we do not use the word return by defual it return undefined. return and console.log are different while return is return the value, console.log is not return the value but it display someting to the console.

```js
function codingAtnight() {
  console.log("I code at night.");
}

let nightActivity = codingAtnight();
console.log(nightActivitiy); // undefined

// Another exampel: create a sum function

function sum() {
  return a + b;

  // calling sum()
sum(2,3); // 5
}
```
**Anonymous Functions**
Anonymous Functions is a function without the name.

```js
const sum = function (num1, num2) {
  return num1 + num2;
}

console.log(sum(1,2)); //3
```
```js
function nightCodting() {
  console.log("I code at night.");
}

let doCod = nightCodting();

nightCodting(); // I code at night
console.log(doCod); // undefined
```
This above code is a code exampel because when use call the function it work but we cannot store it in the variable as it does not return the value.

- Default Parameters:

```js
function greating(name = "Leng") {
  console.log(name);
}

greeting(); // Leng
greeting("coding"); // coding
```
#### What are Arrow Functins and How Do They Work?

```js
// normal function
function greeting() {
  console.log("Hello, " + name + "!")
}

// arrow function case 1:
// This case is similare with anymous function. However, anymous function has funcion keyword, instead arrow function does not has the function keyword
const greeting = (name) => {
  console.log("Hello, " + name + "!");
};

// arrow function case 2
// for case 2 this when we only have parameters.
const greeting name => {
  console.log("Hello, " + name + "!");
}

// arrow function case 3
// for case 3 we we do have the parameter
const greeting () => {
  console.log("Hello");
};

// arrow functin case 4
// when the code is a single line we do not need to use braket.
const greeting = name => console.log(hi);

// error syntax
function greetings name console.log("Hello, " + name + "!");
```
#### What is Scope in Programming, and How Does Global and, Local, and Block Scope Work?
 - Scope: in programing this means that the visability and access the varibale differnt part of the code.
 - Scope: There are there scope:
      - Gloable Variable: variable decare outside the funsion and if statment. Can access it anywhere. 
      - Local Variable: variable declare inside the function and only that function that can access it.
      - Block Variable: variable declare inside the if statment and only that block that access it.

#### Build a Calculator
```js
function calculateSum(num1, num2) {
  return num1 + num2;
}

console.log(calculateSum(2, 5));
console.log(calculateSum(10, 10));
console.log(calculateSum(5, 5));

function calculateDifference(num1, num2) {
  return num1 - num2;
}

console.log(calculateDifference(22, 5));
console.log(calculateDifference(12, 1));
console.log(calculateDifference(17, 9));

function calculateProduct(num1, num2) {
  return num1 * num2;
}

console.log(calculateProduct(13, 5));

function calculateQuotient(num1, num2) {
  return num2 === 0 ? "Error: Division by zero" : num1 / num2;
}

console.log(calculateQuotient(7, 11));
console.log(calculateQuotient(3, 0));

function calculateSquare(num) {
  return num ** 2;
}

console.log(calculateSquare(2));
console.log(calculateSquare(9));

function calculateSquareRoot(num) {
  return Math.sqrt(num);
}
```
#### Build a Boolean Check Function
// Boolean primitive are true and false.
function booWho(num) {
  if (num === true || num === false) {
    return true;
  } else {
    return false;
  }
}

```js
// string Review
const sentence = "  JavaScript makes web pages interactive!  ";

// Find the length of the sentence
const numSentence = sentence.length;
console.log(`A number of sentence is ${numSentence}`);

// Remove the extra space at the begining and at the end of the sentence
const trimSentence = sentence.trim();
console.log(`Trim sentence: ${trimSentence}`);

// Convert the sentence to the uppercase
const upperCaseSentence = sentence.toUpperCase();
console.log(`Uppercase Sentence: ${upperCaseSentence}`);

// convert the sentence to the lowercase.
const lowerCaseSentence = sentence.toLowerCase();
console.log(`Lower Case: ${lowerCaseSentence}`);

// check if the word web is exist in the sentence.
const checkWebExist = sentence.search("web"); // return the index of web, otherwise -1 means not foud. 
console.log(checkWebExist);

// check wether the sentece after removing the space at the begining, begin with "JavaScript"
const trimStartSentence = sentence.trimStart().slice(0,10);
console.log(trimStartSentence === "JavaScript");

// check wether sentence end with "!"
const trimEndSentence = sentence.trimEnd();
console.log(trimEndSentence[trimEndSentence.length-1] === "!"); // Note sentence[-1] is not work in js.
```
#### Build an Email Masker
// masking is a term to hide or replace the sensitive information with the charactor or asterisks.

```js
function maskEmail(email) {
    const atIndex = email.indexOf("@");
    const username = email.slice(0, atIndex);
    const domain = email.slice(atIndex);

    const maskedUsername =
        username[0] +
        "*".repeat(username.length - 2) +
        username[username.length - 1];

    return maskedUsername + domain;
}

let email = "apple.pie@example.com";
console.log(maskEmail(email));
```
#### Build a Loan qualifier checker
```js
const minIncomeForDuplex = 60000;
const minCreditScoreForDuplex = 700;

const minIncomeForCondo = 45000;
const minCreditScoreForCondo = 680;

const minIncomeForCar = 30000;
const minCreditScoreForCar = 650;

function getLoanMessage(annualIncome, creditScore) {
  if(creditScore >= minCreditScoreForDuplex && annualIncome >= minIncomeForDuplex) {
    return "You qualify for a duplex, condo, and car loan.";
  } else if (annualIncome >= minIncomeForCondo && creditScore >= minCreditScoreForCondo) {
    return "You qualify for a condo and car loan.";
  } else if (annualIncome >= minIncomeForCar && creditScore >= minCreditScoreForCar) {
    return "You qualify for a car loan.";
  } else {
    return "You don't qualify for any loans.";
  }
}

let duplexLoanMsg = getLoanMessage(85000, 850);
let condoLoanMsg = getLoanMessage(65000, 690);
let carLoanMsg = getLoanMessage(45000, 660);
let noLoanMsg = getLoanMessage(25000, 550);

console.log(duplexLoanMsg);
console.log(condoLoanMsg);
console.log(carLoanMsg);
console.log(noLoanMsg);
```
#### Build a Celsius to Fahrenheit Converter
```js
// formulas: fahrenheit = celsius * (9/5) + 32
function convertCtoF(num) {
    let x = num * (9/5) + 32;
    return x;
}
```
#### Building a card couting assisstance
```js
// method 1:
let count = 0;

function cardCounter(card) {
  if (card >= 2 && card <= 6) {
    count++;
  } else if (card === 10 || card === "J" || card === "Q" || card === "K" || card === "A") {
    count--;
  }
  // 7, 8, 9 leave count unchanged

  const decision = count > 0 ? "Bet" : "Hold"; // ??? conditional ternary 
  return count + " " + decision;
}

// method 2:
let count = 0;
function cardCounter(card) {
  if (card >=2 && card <= 6) {
    count++;
    } else if (card === 10 || card === "J" || card === "Q" || card === "K" || card === "A") {
        count--;
    }
    let playerDecision;
    if (count > 0) {
        playerDecision = "Bet";
    } else {
        playerDecision = "Hold";
    }
    return `${count} ${playerDecision}`;
   }
   ```
#### Build Leap Year

```js
function isLeapYear(year) {
  if (year % 4 === 0 && year % 100 !== 0) {
    return `${year} is a leap year.`;
  } else if (year % 400 === 0) {
    return `${year} is a leap year.`;
  } else {
    return `${year} is not a leap year.`;
  }
}

let year = 2024;
let result = isLeapYear(year);
console.log(result);
```
#### Implement the truncate String Algorithm
```js
function truncateString(text, number) {
    if (text.length > number) {
        return text.substring(0, number) + "...";
    } else if (text.length <= number) {
        return text;
    }
}
```
#### Buid a confirm ending tool
```js
function confirmEnding(fullText, endingLetter) {
    if (fullText.slice(-endingLetter.length) === endingLetter) {
        return true;
    } else return false;
}

let test1 = console.log(confirmEnding("Bastian", "n"));
let test2 = console.log(confirmEnding("Congratulation", "on"));
let test3 = console.log(confirmEnding("Connor", "n"));
```
#### JavaScript Function Review

// Function: is a reusable block of code.
// Define a function: we use keyword `function` follow by function name, a list of parameters, a block of code for the function to perform the tasks
// Arguements: are the values that we would like to pass to the function.
// Call a Function: is the process of executing a function in a program by specify the function name followed by parentheses, optionally including arguments inside the parentheses.
// By default the return value of the function is undefined.
// The return keyword is used to speficy the value to be returned from the function and ends the function execution.
// Default parameters: allow functions to have predefined values that will be used if an arguments is not provided when the function is called. This make function more flexible and prevent errors incase where certain argument might be deleted.
```js
const calculateTotal = (amount, taxRate = 0.05) => {
  return amount + (amount * taxRate);
};

console.log(calculateTotal(100)); // Output: 105
```
Anonymous functions: are function without a name that can be assigned to variable. By assinged to variables,you can reuse them anywhere the variable accessible.
```js
const muliplyNumber = function(firstNumber, secondNumber) {
  return firstNumber * secondNumber;
}
console.log(muliplyNumbers(4, 5));
```
**Arrow Function**: are more concise way to functions in JavaScript.
```js
const calculatedArea = (length, width) => {
  const area = lenth * width;
  return `The area of the rectangle is ${area} square units`;
}
```
- When assigning arrow function, we do not need the function keyword
- if we use only one parameter, we can ommit the parentheses.
```js
const cube => x {
  return x * x * x
}
console.log(cube(3));
```
if the function body consist of a single expression, we can delete the curly braces and the return keyword
```js
const square = number => number * number;
cosole.log(square(5));
```
Scope in Programming
- Global scope: This is the outermost scope in JavaScript. Variables declared in the global scope are accessible from anywhere in the code and are called global variables.
- Local scope: This refers to variables declared within a function. These variables are only accessible within the function where they are declared and are called local variables.
- Block scope: A block is a set of statements enclosed in curly braces {} such as in if statements, or loops.
- Block scoping with let and const provides even finer control over variable accessibility, helping to prevent errors and make your code more predictable.

#### JavaScript Functions Quiz
## Array
### Working with Array
#### What are the Key Characteristics of JavaScript Arrays?
- Array is a collection of data such string, number or array its self.
- Array has a lenth propery to check the item in the array
- Common method to use with array are push(), pop(), shift(), unshift(), splice()
- example let fruite = ["apple", "banna"];

#### How to access and update the element in the array?
-push(): add the element to the end.
```js
const fruits = ["apple", "banana", "cherry"];
console.log(fruits[0]) // apple
console.log(fruits[1]) // banana
console.log(fruits[2]) // cherry
console.log(fruits[3]) // undefined

// update the item in the list
fruits[0] = "orage"; 
console.log(fruites[0]) // orages

// If we the updated value greately larger than the current value. That can an error.
```
#### How to add and remove elements from the begining and end of an array
- There are 4 methods to add or remove elements from them
    - push()
    - pop()
    - shift()
    - unshift()
```js
const fruits = ["apple", "orange"];
const newLength = fruits.push("banana");
console.log(fruits); // ["apple", "orage", "banana"];
// why is it possible to add a new element to this fruit array when declaring fruits as const?
//--> This is possible because declaring an array with the const keyword careate a reference with the array.
// While arra itself is immutable and can be modified. You cannot reassign a new value to the fruite const.

// This is not possible
const fruits = ["apple", "banana"];
fruits = ["This", "will", "not", "work"];
console.log(fruits); // Uncaught TypeError: Assignment to constant variable. 
```
- pop(): is the method that remove the last element from an array and return that elements. It also modify an existing array.
```js
let fruits = ["apple", "banana", "oranage"];
let lastFruit = fruits.pop();
console.log(fruits); // ["apple", "banana"];
console.log(lastFruits); // "orage
```
- unshfit(): add one or more element to an array and return it new length: It work similarity to push(), but modifies the start of the array in stead of the end.

```js
let num = [2, 3];
let newLength = num.unshfit(1);
console.log(num); // [1 ,2, 3]
console.log(newLength); // 3
```
shift(): remove the first element from an array and return element. It is similare to pop(), but it works at the begining of the array instead of the end.

```js
let color = ["red", "green", "blue"];
let first color.shift();
console.log(color); // ["green", "blue"]
console.log(firstColor); "red";
```
Exampl in the quiz
```js
Example 1
let arr = [1, 2, 3];
arr.push(4);
arr.unshift(0);
console.log(arr);

Example 2
let arr = ["a", "b", "c", "d"];
let first = arr.shift();
let last = arr.pop();
console.log(first, last, arr); // a d ['b' 'c']

// Example 3
let arr = ["a", "b", "c"]
arr.unshift("x", "y");
arr.pop();
console.log(arr); // [ 'x', 'y', 'a', 'b' ]
```
#### What is the different between one-dimensional array and two dimensional array?
- one dimensioanl array: a list, a signle line row. To access the item we need one index
- two dimensioanl arra: chese board,...array of an array. The access the elemtns needs two indices
#### What is Array Destructuring, and How does it work?
allow programer to extract values from arrays and assign them to variable in a more concise and readable way.
```js
// Array Destructing
let fruits = ['apple', "banana", "orage"];
let [frist, secode, thrid] = fruits;

console.log(first); // "apple"
console.log(second); // "banana"
consoel.log(thrid); // "organge"

// Below is another way to assigning the variable using indexing
onst fruits = ["apple", "banana", "orange"];

const first = fruits[0];
const second = fruits[1];
const third = fruits[2];

console.log(first); // "apple"
console.log(second); // "banana"
console.log(third); // "orange"
```
```js
// Arra destrucing allows programer to skip element if we are not interested
let colors = ["red", "green", "blue", "yellow"];
let [firstColor, , thirdColor] = colors;

console.log(firstColor); // "red"
console.log(thirdColor); // "blue"
```
```js
// Anoter powerful feather is the ability to use default value.
let numbers = [1, 2];
let [a, b, c = 3] = numbers;

console.log(a); // 1
console.log(b); // 2
console.log(c); // 3
```

```js
// Another important feather is allow the programer to use `...` mean the remaing element
let fruits = ["apple", "banana", "orange", "mango", "kiwi"];
let [first, second, ...rest] = fruits;

console.log(first);  // "apple"
console.log(second); // "banana"
console.log(rest);   // ["orange", "mango", "kiwi"]
```
#### How can you use string and array methods to reverse a string.
To reverser string we need to split that string. After using spit(), than the string become an arrary. use revers then join
- spit()
- reverse()
- join()

```js
//Step1: Spit String to array using split()
let str = "hello";
let charArray = str.split("");
console.log(charArray); // ["h", "e", "l", "l", "o"]

// Stept2: Reverse items in the array using reverser()
let charArray = ["h", "e", "l", "l", "o"]
charArray.reverse();
console.log(charArray); // ["o", "l", "l", "e", "h"]

// Step3: Covert reverse array to string uisng join()
let reverseArray = ["o", "l", "l", "e", "h"];
let reversedString = reversedArray.join("");
console.log(reversedString); // "olleh";
```
#### Building a shopping list
```js
console.log("Grocery shopping list");

const shoppingList = [];

console.log("It will be nice to have some fruit to eat.");

shoppingList.push("Apples");

function getShoppingListMsg(arr) {
  return `Current Shopping List: ${arr}`;
}

console.log(getShoppingListMsg(shoppingList));

shoppingList.push("Grapes");
console.log(getShoppingListMsg(shoppingList));

console.log("It looks like we need to get some cooking oil.");

shoppingList.unshift("Vegetable Oil");
console.log(getShoppingListMsg(shoppingList));

shoppingList.push("Popcorn", "Beef Jerky", "Potato Chips");
console.log(getShoppingListMsg(shoppingList));

console.log("This looks like too much junk food.");

shoppingList.pop();
console.log(getShoppingListMsg(shoppingList));

console.log("It might be nice to get a dessert.");

shoppingList.unshift("Chocolate Cake");
console.log(getShoppingListMsg(shoppingList));

console.log("On second thought, maybe we should be more health conscious.");

shoppingList.shift();
shoppingList[0] = "Canola Oil";

console.log(getShoppingListMsg(shoppingList));
```
#### Build a Lunch Picker Program
```js
let lunches = [];

function addLunchToEnd(arr, str) {
  arr.push(str);
  console.log(`${str} added to the end of the lunch menu.`);
  return arr;
}

function addLunchToStart(arr, str) {
  arr.unshift(str);
  console.log(`${str} added to the start of the lunch menu.`);
  return arr;
}

addLunchToStart(["Burger", "Sushi"], "Pizza");

function removeLastLunch(arr) {
    if (arr.length === 0) {
        return console.log("No lunches to remove.");
    }
    let remove = arr.pop();
    console.log(`${remove} removed from the end of the lunch menu.`);
    return arr;
}
function removeFirstLunch(arr) {
  if (arr.length === 0) {
    console.log("No lunches to remove.")
  }
  const remove = arr.shift();
  console.log(`${remove} removed from the start of the lunch menu.`);
  return arr;
}

function getRandomLunch(userRandom) {
  if (userRandom.length === 0) {
    console.log("No lunches available.");
  }
  const itemLocation = Math.floor(Math.random() * (userRandom.length))
  const lunchItem = userRandom[itemLocation];
  console.log(`Randomly selected lunch: ${lunchItem}`);
}

function showLunchMenu(menu) {
  if (menu.length === 0) {
    console.log("The menu is empty.");
  } else {
    const showMenu = menu.join(", ");
    console.log(`Menu items: ${showMenu}`);
  }
}
```

##### Build a Golf Score Translator

```js
const names = ["Hole-in-one!", "Eagle", "Birdie", "Par", "Bogey", "Double Bogey", "Go Home!"];

function golfScore(num1, num2) {
  if (
    (num1 === 1 && num2 === 1) || 
    (num1 === 3 && num2 === 1) ||
    (num1 === 4 && num2 === 1) ||
    (num1 === 5 && num2 === 1)
  ) {
    return names[0];
  } else if (
    (num1 === 4 && num2 === 2) || 
    (num1 === 5 && num2 === 2) 
  ) {
    return names[1];
  } else if (
    (num1 === 3 && num2 === 2) ||
    (num1 === 4 && num2 === 3) ||
    (num1 === 5 && num2 === 4)
  ) {
    return names[2];
  } else if (
    (num1 === 3 && num2 === 3) ||
    (num1 === 4 && num2 === 4) ||
    (num1 === 5 && num2 === 5)
  ) {
    return names[3]
  } else if (
    (num1 === 3 && num2 === 4) ||
    (num1 === 4 && num2 === 5) ||
    (num1 === 5 && num2 === 6)
  ) {
    return names[4]
  } else if (
    (num1 === 3 && num2 === 5) ||
    (num1 === 4 && num2 === 6) ||
    (num1 === 5 && num2 === 7)
  )  {
    return names[5];
  } else if (
    (num1 === 3 && num2 === 7) ||
    (num1 === 4 && num2 === 8) ||
    (num1 === 5 && num2 === 9)
  ) {
    return names[6];
  }
  
}
```
### Working with common Array Methods
#### How Do you get the index of an element in the array using the `indexOf` method?
`indexOf` method is a used to find the frist index of the first the element in the Array.
`synatax: array(element, StartFromIndex)` // StartFromIndex is optional.

```js
// 
let fruits = ["apple", "banana", "orange", "banana"];

// 1. Find the index of the banana
fruits.indexOf("banana"); // output: 1

// 2. Find the index of the banana start from index 2
fruits.indexOf("banana", 2); // output: 3

// 3. Find the index of grape
fruits.indexOf("grape"); // output: -1

// Note: when we cannot find the item in the array it will return -1

```

#### How do you add and remove the items of the middle of the array?

- slice() method is allow us to add and remove items of an array regarles of it indexes.

**Remove Element from the Array**
```js
let fruits = ["apple", "banana", "orange", "mango", "kiwi"];
let remove = fruits.splice(2, 2);

console.log(fruits); // ["apple", "banana", "kiwi"]
console.log(remove); // ["orange", "mango"]
// In this example, we start from index 2 and we remove 2 elements from the array
// slice(): is mutable and when we use this method it will modify the existing array.
```
**Add Element to the Array**

```js
let color = ["red", "gree", "blue"];
color.slice(1, 0, "yellow", "purple");
console.log(color); //output: ["red", "yellow", "purple", "green"]
/*
This means that we start from index 1, remove 0 elements and add yellow and purple
*/

// Array insertion and Deletion
let numbers = [1, 2, 3, 4, 5];
numbers.splice(1, 2, 6, 7, 8);
console.log(number); // output: [1, 2, 6, 7, 8, 4,5]
// We start from index 1 and then we remove 2 elements(2,3) and insert 6,7,8
```
// Avoiding Mutation with a Copy
if we need to keep original unchange we should keep a copy before using slice()

```js
let original = [1, 2, 3, 4, 5];
let copy = [...original]; // --> ... call spread operator, create a shallow copy
copy.slice(2,1,6); // start from index 2, remove 1 element and index 6

console.log(original); // [1, 2, 3, 4, 5]
console.log(copy); // [1, 2, 6, 4, 5]
```
Removing a know elements
- for removing a single item in the arrary, If we know the index of the elements in the array, we can use slice() to achieve this task

```js
let fruits = ["apple", "banana", "orange", "mango"];

let indexToRemove = fruits.indexOf("orange");
if (indexToRemove !== -1 ) {
  fruits.splice(indexToRemove, 1);
}

console.log(fruits); // output: ["apple", "banana", "mango"]
```
Clearing an Array
You can also use splice() to clear an array by removing all elements
```js
let array = [1, 2, 3, 4, 5];
array.splice(0);

console.log(array); // []
```
Performance Consideration
for a large array, splice() is not efficent. If possible try to use push(), pop(), shifit and unshfit(). Overall, splice() is a versatitle method.

#### How can we check if an array contain a certian value?
- include(startIndex:optional) is allowed us to check if the certian value is exist in an array. It the element is existed then it return true otherwise false.

```js
let studentName = ["John", "Navy"];
studentName.includes("John"); //output: true
studentName.includes("Amie"); // output: false
studentName.includes("John", 1); // output: false
// it is case-sensitive

let mixedArray = [1, "2", 3, "4", 5];
console.log(mixedArray.includes(2));  // false
console.log(mixedArray.includes("2")); // true
```
#### What is a Shallow Copy of an Array, and What are Some Ways to Create these Copies?
- a Shallow copy of an array

- 3 way to create a shallow copy of an array
  - concact()
  - slice ()
  - spread Operator [...]
- A common sense, when we create a shallow copy of an Array. This is an original array and the new array. While the items in the array are the same. However, when we use the strict comparision. Its retun value is fase as it is different object.

```js
const arr1 = [1, 2, 3];
const arr2 = [].concat(arr1);
console.log(arr2); // [1, 2, 3]
console.log(arr1 === arr2);  // false
```
```js
const fruits = ["apple", "banana", "orange"];
const fruitsCopy = [...fruis];
```

```js
const arr1 = [1, 2, 3];
const arr2 = arr1.slice();
arr2.push(4);
console.log(arr1, arr2);
```

#### JavaScript Array Review
(Start)---->[Defintion]--->[AccessingElement]--->[ArrayProperty]--->[UpdateElementInTheArray]--->[TwoDimensionalArray]
--->[ArrayDestruction&RestSyntax]--->[CommonArrayMethod]--->(End)

Array Proptery: length
Common Array Method: pop(), shift(), unshift(), push(), indexOf(), slice(), include()
#### JavaScript Array Quiz
- What does shift() return on an empty array ([])?
It returns undefined. The array remains empty.

- Which method returns a new array without changing the original?
slice()

- What does rest syntax (...) do?
It collects the remaining items into an array (or remaining properties into an object). For example, (...args) collects extra function arguments into args.

## Objects
### Introduction to JavaScript Objects and their properties
#### What is an Object in javaScript and how can we access propteries from an object?
(Object)--->(propertyObject)---->(name,value)---->[AccessingObject Proptery(dot notation or braket notation)]

```js

// 1. Syntax
const exampleObject {
  propteryName: value,
}

// 2. Exapme of an object person
cost person = {
  name: "Alice",
  age: 30,
  city: "New York"
};

// 2. Accessing Object Propery
// objectName.properyName

// Method 1: Using dot notation
person.name; // Alice
person.age; // 30

// Method 2: using[] notation.
person["name"]; // Alice
person["age"]; // 30

let propertyName = "city";
person[propertyName] // "New york"

```
- dotnotation is concise and easy to read when we know the proptery name. and that name is a javacript idenifier
meaning that it does not start with number and contain specail case or character.

-Bracket notation, on the other hand, allows you to access object properties using a string inside square brackets. Here's how you would use bracket notation:

// How can you remove proptery from an object

There are many ways to delete the object from the propterty. The common methods is deleted and rest operator.

detete method
```js
const person = {
  name : "Peter",
  age : 40,
  city : "Mel"
}
// Delete the city proptery from the object person
delete person.city;
console.log(person.city); // undefine
```
Rest Operator
```js

const person = {
  name: "Bob",
  age: 25,
  job: "Designer",
  city: "New York"
};

const {job, city, ...remainingProptery} = person;
console.log(remainingProptery)// {name: "Bob", age: 25}

// we destructuring to extract job and city from person object and put it into a new object called remainingProptery
```

#### How to check if an object has an propery

3 common ways to check if the proptery exist in the object
- hasOwnProperty()
- Object.hasOwn()
- in operater

Using `hasOwnProperty`
```js
const user = {
  name = "Peter",
  age = "20",
}

// check if age and job proptery exist in the user object?
user.hasOwnProperty("name"); // true
user.hasOwnProtery("job"); // false
```
Using `hasOwn()`
```js
const user = {
  name = "Peter",
  age = "20",
}
console.log(Object.hasOwn(person, "name")); // true
console.log(Object.hasOwn(person, "job"));  // false
```
#### How to you work with Accessing Property from Nested Objects and Array in Objects?


```js
const person = {
  name = "Alice",
  age: 30,
  contact: {
    email: "alice@example.com",
    phone: {
      home: "123-456-7890",
      work: "098-765-4321"
    }
  }
}

// To access Alice work phone we need to chain it as below:
console.log(person.contact.phone.work) // output: 098-765-4321

// We also can use bracket notation, which is useful when proptery name included

console.log(person['contact']['phone']['work']); // output: 098-765-4321
```
```js
const person = {
  name: "Alice",
  age: 30,
  addresses: [
    { type: "home", street: "123 Main St", city: "Anytown" },
    { type: "work", street: "456 Market St", city: "Workville" }
  ]
};

// how to access alice work address city

console.log(person.addresses[1].city); // output: Workville
```

#### What is the different between promitive and non-premetive data type

#### What is the differerent between Function and Object Methods???
Methods are associated with objects, while functions are standalone.

```js
let person = {
    name: "Alice",
    greet: function() { // great is the method of the object person
        console.log("Hello, I'm " + this.name);
    }
};

// how to define dault value const { name = "Guest" } = user;

// how would you correctly call the greet method? 
```

#### What is the object Constructor and when should we use it?

- A constructor is a special type of function and initialise object.
- It is invoke with the `new` keyword and can initialise propery and method on the newly created obj
- syntax: `new Object()`
- The obeject() constructor can be used with or without the new keyword. When it called as a function without new, it behave differerntly and depend of the value that pass to it.
```js
const num = 42;
const numObj = Object(num); //
```
```js
const num = 42;
const numObject = Object(num);
console.log(numObject); // output: [Number: 42]
console.log(typeof numObject); // object
// when we use Object, it turns the input into the object

const newObject = new Object(undefined);
console.log(newObject); // output: {}, this called empty object.


function toObject(value) {
  if (value === null || value === undefined) {
    return {};
  }

  if (typeof value === "object") {
    return value;
  }

  return Object(value);
}

console.log(toObject(null));

console.log(toObject(true));

console.log(toObject([1, 2, 3]));
```

#### Building a Wildlife Tracker

```js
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

const getSpecies = (animal) => {
  return animal.species;
};

console.log(getSpecies(tiger));

const getAge = (animal) => {
  animal.age;
};

console.log(getAge(tiger));

const addHabitat = (animal, habitat) => {
  animal.habitat = habitat;
  return animal; 
};

console.log(addHabitat(tiger, "Rainforest"));

const updateAge = (animal, newAge) => {
  animal.age = newAge;
  return animal;
};

console.log(updateAge(elephant, 12));

const removeEndangeredStatus = (animal) => {
  delete animal.isEndangered;
  return animal;
};

console.log(removeEndangeredStatus(tiger));

const hasHabitat = (animal) => {
  return animal.hasOwnProperty("habitat");
};

console.log(hasHabitat(tiger));
console.log(hasHabitat(elephant));

const getProperty = (animal, propertyName) => {
  return animal[propertyName];
};

console.log(getProperty(tiger, "species"));
console.log(getProperty(elephant, "age"));

```
#### Build a Cargo Manifest Validator
```js
function normalizeUnits(manifest) {
  const normalized = { ...manifest };

  if (normalized.unit === "lb") {
    normalized.weight *= 0.45;
  }

  normalized.unit = "kg";
  return normalized;
}

function validateManifest(manifest) {
  const errors = {};

  const requiredProperties = [
    "containerId",
    "destination",
    "weight",
    "unit",
    "hazmat"
  ];

  for (const property of requiredProperties) {
    if (!Object.hasOwn(manifest, property)) {
      errors[property] = "Missing";
    }
  }

  if (Object.hasOwn(manifest, "containerId") &&
      (!Number.isInteger(manifest.containerId) || manifest.containerId <= 0)) {
    errors.containerId = "Invalid";
  }

  if (Object.hasOwn(manifest, "destination") &&
      (typeof manifest.destination !== "string" || manifest.destination.trim() === "")) {
    errors.destination = "Invalid";
  }

  if (Object.hasOwn(manifest, "weight") &&
      (typeof manifest.weight !== "number" || Number.isNaN(manifest.weight) || manifest.weight <= 0)) {
    errors.weight = "Invalid";
  }

  if (Object.hasOwn(manifest, "unit") &&
      manifest.unit !== "kg" && manifest.unit !== "lb") {
    errors.unit = "Invalid";
  }

  if (Object.hasOwn(manifest, "hazmat") &&
      typeof manifest.hazmat !== "boolean") {
    errors.hazmat = "Invalid";
  }

  return errors;
}

function processManifest(manifest) {
  const errors = validateManifest(manifest);

  if (Object.keys(errors).length === 0) {
    console.log(`Validation success: ${manifest.containerId}`);

    const normalized = normalizeUnits(manifest);
    console.log(`Total weight: ${normalized.weight} kg`);
  } else {
    console.log(`Validation error: ${manifest.containerId}`);
    console.log(errors);
  }
}

```
### Working with JSON
#### What is JSON? and How Do You Access Values Using Braket and Dot Notation?

Example of JSON object:
{
  name: "Alice"
  "age": 30,
  "isStudent": false,
  "list of course": ["Math", "Physic", "Computer Science"]
}

Accessing Data from JSON using dot notation
`import data from "./example.json" with {type: "json"};
console.log(data.age);

Acessing data from JSON using braket notation
`import data from "./example.json" with {type: "json"};
console.log(data["list of course"]);

#### How Do JSON.parse() and JSON.stringify() work?
- There are two methods to handle JSON data in JavaScript:
  - `JSON.parse()`
  - `JSON.stringify`
- These two methods are commonly use to convert between JSON strings and JavaScript Object

Example of using `JSON.stringy()`
```js
// JSON.stringify() is used to convert a JavaScript object into a JSON string
const = user {
  name: "John",
  age: 30,
  isAdmin: true
};

const jsonString = JSON.stringify(user);
console.log(jsonString);

// "{"name":"John","age":30,"isAdmin":true}"

```
JSON.stringy() is also accetpt optional parameter called a replacer that can be function or array
```js
onst developerObj = {
  firstName: "Jessica",
  isAwesome: true,
  isMusician: true,
  country: "USA",
};

// result: {"firstName":"Jessica","country":"USA"}
console.log(JSON.stringify(developerObj, ["firstName", "country"]));

"{"firstName":"Jessica","country":"USA"}"
```

```js
const developerObj = {
  firstName: "Jessica",
  isAwesome: true,
  isMusician: true,
  country: "USA",
};

console.log(JSON.stringify(developerObj, null, 2));

/* result
{
  "firstName": "Jessica",
  "isAwesome": true,
  "isMusician": true,
  "country": "USA"
}
*/
```

JSON.parse(): convert JSON string to a javaScript object.
```js
const jsonString = '{"name":"John","age":30,"isAdmin":true}';
const userObject = JSON.parse(jsonString);
console.log(userObject);

// Result:
// { name: 'John', age: 30, isAdmin: true }
```
### Working with Optional Chaining and Object Destructuring

#### What is the optional Chaing operator and How does it work?

The optional chaining operator (?.) is a useful tool in JavaScript that lets you safely access object properties or call methods without worrying whether they exist. It's like a safety net for working with objects that might have missing parts.

```js
const person = {
  name: "Alice",
  age: 30
};

console.log(person.name); // "Alice"
console.log(person.job); // undefined
```
```js
const person = {
  name: "Alice",
  age: 30
};

console.log(person.address.street); // This will throw an error!
```
```js
onst user = {
  name: "John",
  profile: {
    email: "john@example.com",
    address: {
      street: "123 Main St",
      city: "Somewhere"
    }
  }
};

console.log(user?.profile?.address?.street); // "123 Main St"
console.log(user?.profile?.phone?.number);   // undefined
```
What does the optional chaining operator (?.) do in JavaScript?
- It safely accesses nested properties and returns undefined instead of throwing an error if a value is missing.

#### What is Object Destructing and How does it work?

Object Destructing allow you to extract values from object and assin them to variable.
```js
const person = { name: "Alice", age: 30, city: "New York" };

const { name, age } = person;

console.log(name); // Alice
console.log(age);  // 30
// ===================
let person = { name: "Alice", age: 30, city: "New York" };
let { name, age, country = "Unknown" } = person;

console.log(country); // Unknown

// ======================
const recipe = {
  name: "Chocolate Cake",
  ingredients: {
    flour: "2 cups",
    sugar: "1 cup"
  }
};

// Extract `flour` from `ingredients`
const { ingredients: { flour } } = recipe;

console.log(flour); // "2 cups"
```
#### Buid A Receipt Trackder
```js
const recipes = [];

const recipe1 = {
  name: "Spaghetti Carbonara",
  ingredients: ["spaghetti", "Parmesan cheese", "pancetta", "black pepper"],
  cookingTime: 22,
  totalIngredients: null,
  difficultyLevel: ""
};

const recipe2 = {
  name: "Chicken Curry",
  ingredients: ["chicken breast", "coconut milk", "curry powder", "onion", "garlic"],
  cookingTime: 42,
  totalIngredients: null,
  difficultyLevel: ""
};

const recipe3 = {
  name: "Vegetable Stir Fry",
  ingredients: ["broccoli", "carrot", "bell pepper"],
  cookingTime: 15,
  totalIngredients: null,
  difficultyLevel: ""
};

recipes.push(recipe1, recipe2, recipe3);

function getTotalIngredients(ingredients) {
  return ingredients.length;
}

function getDifficultyLevel(cookingTime) {
  if (cookingTime <= 30) {
    return "easy";
  } else if (cookingTime <= 60) {
    return "medium";
  } else {
    return "hard";
  }
}

const recipe1TotalIngredients = getTotalIngredients(recipe1.ingredients);
console.log(recipe1TotalIngredients);

const recipe1DifficultyLevel = getDifficultyLevel(recipe1.cookingTime);
console.log(recipe1DifficultyLevel);

recipe1.totalIngredients = getTotalIngredients(recipe1.ingredients);
recipe1.difficultyLevel = getDifficultyLevel(recipe1.cookingTime);

recipe2.totalIngredients = getTotalIngredients(recipe2.ingredients);
recipe2.difficultyLevel = getDifficultyLevel(recipe2.cookingTime);

recipe3.totalIngredients = getTotalIngredients(recipe3.ingredients);
recipe3.difficultyLevel = getDifficultyLevel(recipe3.cookingTime);

console.log(recipes);
```
#### Building a Quiz Game
```js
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
```
#### Build a Record Collection

```js
const recordCollection = {
  2548: {
    albumTitle: 'Slippery When Wet',
    artist: 'Bon Jovi',
    tracks: ['Let It Rock', 'You Give Love a Bad Name']
  },
  2468: {
    albumTitle: '1999',
    artist: 'Prince',
    tracks: ['1999', 'Little Red Corvette']
  },
  1245: {
    artist: 'Robert Palmer',
    tracks: []
  },
  5439: {
    albumTitle: 'ABBA Gold'
  }
};

```
```js
// Review
// ternary operator = a shortcut to if{} and else{} statements
//                                  helps to assign a variable based on a condition
//                                  condition ? codeIfTrue : codeIfFalse;

let time = 9;
let greeting = time < 12 ? "Good morning!" : "Good afternoon!";
console.log(greeting);

let isStudent = false;
let message = isStudent ? "You are a student" : "You are NOT a student";
console.log(message);

let purchaseAmount = 99;
let discount = purchaseAmount >= 100 ? 10 : 0;
console.log(`Your total is $${purchaseAmount - purchaseAmount * (discount/100)}`);
```
#### Build an Artifact Provenance Auditor

```js
const collection = {
  101: {
    title: "Golden Mask",
    category: "Ceremonial",
    curator: {
      id: 201,
      name: "Earl Sinclair",
    },
    locations: [
      { gallery: "Hall A", year: 2020 },
      { gallery: "Hall C", year: 2024 },
    ],
    tags: ["gold", "egypt"],
    onDisplay: true,
  },
  102: {
    title: "Bronze Tablet",
    category: "Inscription",
    curator: {
      id: 202,
      name: "Robert Sinclair",
    },
    locations: [{ gallery: "Archive Wing", year: 2019 }],
    tags: ["bronze", "writing"],
    onDisplay: false,
  },
};

console.log(collection[101].title);
console.log(collection[101].curator.name);

function getArtifactTitle(id) {
  const artifact = collection[id];
  return artifact ? artifact.title : "Artifact not found";
}

console.log(getArtifactTitle(102));

function addTag(id, tag) {
  const artifact = collection[id];
  if (artifact && !artifact.tags.includes(tag)) {
    artifact.tags.push(tag);
  }
}

addTag(101, "royal");
console.log(collection[101].tags);

function moveArtifact(id, gallery, year) {
  const artifact = collection[id];
  if (artifact) {
    artifact.locations.push({ gallery, year });
  }
}

moveArtifact(102, "Hall B", 2026);
console.log(collection[102].locations);

function toggleDisplayStatus(id) {
  const artifact = collection[id];
  if (artifact) {
    artifact.onDisplay = !artifact.onDisplay;
  }
}

console.log(collection[102].onDisplay);
toggleDisplayStatus(102);
console.log(collection[102].onDisplay);

function updateCurator(id, name) {
  const artifact = collection[id];
  if (artifact) {
    artifact.curator.name = name;
  }
}

updateCurator(101, "Fran Sinclair");
console.log(collection[101].curator.name);

function buildSummary(id) {
  const artifact = collection[id];
  if (!artifact) {
    return "Artifact not found";
  }
  const currentLocation = artifact.locations[artifact.locations.length - 1];
  return `${artifact.title}
Category: ${artifact.category}
Curator: ${artifact.curator.name}
Current Gallery: ${currentLocation.gallery}
On Display: ${artifact.onDisplay}`;
}

console.log(buildSummary(101));
```
Reflection on Artifact Provenance Auditor: 
When I work on this project, there are many challenges that I came accross. Firtly, I do not know the objective of the program, and I also do not familar with the keyword such as Artifact, Provenance Auditor, Curator or Inscrition. As a result, I was not able to understand deeply how to translate the requirements to the code. Additionally, at the start of the program, I think it was callanges due to object that I need create was complex due to object inside object and inside of ject there object, arrary,...). After I completed object "collection". I start wrting the function. The first function is getArtifactTitle. The difficulty about this fuction is I do not know where I need to create variable const artifact = collection[id]. Collection is an object name. Inside the object, there is an id and each id represent artifact so this variable is assist me to access the element inside the object. The next confusion is when I wrote the condition (if artifact) {statment}. I do not understand why in the code (if artifact) means artifact exist. For me I cannot see any checking with the condition so that I am still unsure about this section, and the next confustion about this functon is "return artifact ? artifact.title : ", this call ternatory operator, it is a compact way to write if stamtmnent where it can store the output to the variable.

#### JavaScript Object Review
- A JavaScrpit object is a data struture that made up of property. A propery consist of key and a value.
- To access the property, we use dot notation or braket notation

```js
const person = {
  name: "Alice",
  age: 30,
  city: "New York"
}
console.log(person.name);
console.log(person.age);
```
How to add a property to an existing object using braket notation or dot notation.

```js
const person = {
  name: "Alice",
  age: 30
};
person.job = "coder";
person["hobby"] = "Writing Program";
```
How to remove a proptery from an object?
```js
const person = {
  name: "Alice",
  age: 30,
  job: "Engineer"
};

delete person.job;
```
How to check if an object has a property
```js
const person = {
  name = "Alice",
  age: 30;
};
console.log(person.hasOwnProperty("name")); // true
console.log(person.hasOwnProperty("job")); // false
```
Another way to check if a property is exist in the object using `Object.hasOwn` (modern way)
```js
const person = {
  name = "Alice",
  age = 30
};

person.hasOwn(person, "name"); // true
person.hasOwn(person, "job"); // false
```
Regardless of the property value is the property is existed inside the object it will return true otherwise false, it is safer that hasOwnPropery when a value can be false, 0 or null;

Another example of using Object.hasOwn()

```js
const settings= {
  darkMode: false,
  fontSize: 0;
  language: null
}

// Object.hasOwn() correctly see these property exist
console.log(Object.hasOwn(settings, "darkmode")); // true (although value is false)
console.log(Oject.hasOwn(settings, "fontSize")); // true (although value is 0)
console.log(Object.hasOwn(settings, "them")); // false (propety them is not exit.)

// Using if() directly is unsafe for falsy value!
if (settings.darkmode) {
  console.log("Dark mode on"); // Does NOT print - misleading!
}

// Object.hasOwn() is the safe way
if (Object.hasOwn(settings, "darkMode")) {
  console.log("darkMode exists, value is:", settings.darkMode); // darkMode is existed and the value is false.\
}
```

`in` operator: this property will return true if the property is exist in the object

```js
const person = {
  name: "Bob",
  age: 25
};

console.log("name" in person);  // true
```
How to access property from the nested object?
- To access property from the nested object, we can use either dot notation or braket notation.
```js
const person = {
  name: "Alice",
  age: 30,
  contact: {
    email: "alice@example.com",
    phone: {
      home: "123-456-7890",
      work: "098-765-4321"
    }
  }
};

console.log(person.contact.phone.work); // "098-765-4321"

```
What is the different between primitive and non primitive Data Type?
- Primitive Data Types: These data types include numbers, strings, booleans, null, undefined and symbols. These called primitive because they represent single value and are not an object. Which mean one they created, their value cannot be changed.

- Non premitive Data Type: In JavaScript, these are objects, which include regular objects, arrays, and functions. Unlike primitives, non-primitive types can hold multiple values as properties or elements.

What is object method?
are a function that accociate with object. they define as a property of an object and can access and maniplulate data. The `this` keyword inside the method refers to the object itself, enabling access to its properties.
```js
const person = {
  name: "Bob",
  age:P 30,
  sayHello: function () {
    return "Hello, my name is " + this.name;
  }
}

console.log(person.sayHello()); // "Hello, my name is Bob"
```
What is Object Constructor?
In JavaScript, a constructor is a special type of function used to create and initialise objects. It is invoked with the `new` keyword and can initialize properties and methods on the newly created object. The Object() create a new emty object.

syntax: `new Object()`

Working with the Optional Chaining Operator(?.)
- This operator let you safely access object properties or call methods without worrying wether they exist.

```js
const user = {
  name: "Alice",
  profile: {
    email: example@mail.com,
    address: {
      street: "AAA",
      city: "BBB"
    }
  }
}

console.log(user.profile?.address?.street); // 
console.log(user.profile?.phone?.number); // undefined
```
What is object Destructuring?
Object Destructuring allows you to extract values from objects and assign them to variable in a more concise and readable way.

```js
const person = {name: "Alce", age: 30, city: "New York"};

const {name, age} = person;

console.log(name); // Alice
console.log(age); // 30
```
How to work with JSON?
JSON stand for javaScrip Object Notation. It is a lightweight, text-base data format that is commonly used to exchnage data between a server and a web application. 

```js
{
  "name": "Alice",
  "age": 30,
  "isStudent": false,
  "list of courses": ["Mathematics", "Physics", "Computer Science"]
}
```
JSON.stringify(): This method is used to convert a JavaScript object into a JSON string. This is useful when you want to store or transmit data in a format that can be easily shared or transferred between systems.

```js
const user = {
  name: "John",
  age: 30,
  isAdmin: true
};

const jsonString = JSON.stringify(user);
console.log(jsonString); // '{"name":"John","age":30,"isAdmin":true}'
```
JSON.parse(): This method converts a JSON string back into a JavaScript object. This is useful when you retrieve JSON data from a web server or localStorage and you need to manipulate the data in your application.

```js
const jsonString = '{"name":"John","age":30,"isAdmin":true}';
const userObject = JSON.parse(jsonString);

// result: { name: 'John', age: 30, isAdmin: true }
console.log(userObject);
```
#### JavaScript Object Quiz
???
- defult value of object..
- 
---
### Loop
#### How do loop and interation work in JavaSript?
```js
for (let i = 2; i <= 6; i += 2) {
  console.log(i);
}
```
#### How Does the For... of loop work, and when should you use it?

```js
for (variable of iterable) {
  // code block to be executed
}
```
iterable can be string, array...

```js
const numbers = [1, 2, 3, 4, 5];

for (const num of numbers) {
  console.log(num);
}
```

```js
const str = 'freeCodeCamp';

for (let char of str) {
  console.log(char);
}

```

```js
const numbers = [1, 2, 3, 4, 5];

for (const num of numbers) {
  console.log(num);
  num = num + 1; // This will cause an error
}
```
```js
const people = [
  { name: 'John', age: 30 },
  { name: 'Jane', age: 25 },
  { name: 'Jim', age: 40 }
];

for (const person of people) {
  console.log(`${person.name} is ${person.age} years old`);
}
```
#### What is the For...in Loop, and When Should You use it?
What is a `for...in` Loop?
```js
for (variable in object) {
  // code block to be executed
}
```
Looping Over an Object's Properties
```js
const fruit = {
  name: 'apple',
  color: 'red',
  price: 0.99
};

for (const prop in fruit) {
  console.log(fruit[prop]);
}
```
Looping Over a Nested Object
```js
const person = {
  name: 'John',
  age: 30,
  address: {
    street: '123 Main St',
    city: 'Anytown',
    state: 'CA'
  }
};

for (const prop in person) {
  console.log(person[prop]);
}
```
Nesting for...in Loops

```js
const person = {
  name: 'John',
  age: 30,
  address: {
    street: '123 Main St',
    city: 'Anytown',
    state: 'CA'
  }
};

function isObject(obj) {
  return typeof obj === 'object' && !Array.isArray(obj) && obj !== null;
}

for (const prop in person) {
  if (isObject(person[prop])) {
    for (const nestedProp in person[prop]) {
      console.log(person[prop][nestedProp]);
    }
  } else {
    console.log(person[prop]);
  }
}
```
When to Use a for...in Loop
A for...in loop is useful when you need to loop over the properties of an object.

It is not recommended to use a for...in loop to loop over the elements of an array. Instead, use a for...of loop or other array methods like forEach, map, filter, and reduce, which you will learn about in future lessons.

Why is the isObject function necessary in the nested loop example?
To ensure that the value is neither an array nor null

#### What Is a While Loop, and How Does It Differ from the Do...while Loop?

- Prevoius lesson I learnt: for loops, for...in loops and for...of
- Today I will learn while loop and the do...while loop.
```js
while (condition) {
  // code block to be executed
}
```
```js
let counter = 0;
while(counter < 5) {
  console.log(counter);
  counter++;
}
```

```js
do {
  // code block to be executed
} while (condition);
```

#### What are the break and continue statments used for in loops?
```js
for (let i = 0; i < 10; i++) {
  if (i === 5) {
    break;
  }
  console.log(i);
}
```
```js
for (let i = 0; i < 10; i++) {
  if (i === 5) {
    continue;
  }
  console.log(i);
}
```
```js
function printCharacters(str) {
  for (const char of str) {
    console.log(char);
  }
}
printCharacters("hello");

function getMatchedWordCount(sentence, match) {
  let count = 0;
  
  for (const word of sentence) {
    if (word === match) {
      count++;
    }
    console.log(`Checking "${word}" against "${match}" | Running count: ${count}`);
  }
  
  return count;
}

console.log(
  getMatchedWordCount(
    ["I", "really", "really", "really", "like", "to", "code"],
    "really"
  )
);

console.log(getMatchedWordCount(["Do", "not", "fear", "the", "dandy", "lion"],"dandy"));
```

#### Build a factorial Calculator
```js
let num = 5;

function factorialCalculator(num) {
  let result = 1;
  for (let i = 1; i < num + 1; i++) {
    result = result * i
  }
  return result;
}

let factorial = factorialCalculator(num);
let resultMsg = `Factorial of ${num} is ${factorial}`;
console.log(resultMsg);
```

#### Build a String Repeating Function
```py
def repeatStringNumTimes(str, num):
    if num <= 0:
        return ""  
    result = ""
    for i in range(1, num+1):
        result = result + str
    return result;

test = repeatStringNumTimes("*", 3)
print(test)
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
#### Find the longest word in the sentence
```js
function findLongestWordLength(sentence){
  if (sentence.trim() === ""){
    return 0;
  }

  let count = []
  let words = sentence.trim().split(" ");
  for ( const word of words) {
    count.push(word.length);
  }
  return Math.max(...count);
}
```
#### Impletment the Mutation Algorithm

```js
function mutation(arr) {
  let firstElement = arr[0].toLowerCase();
  let secondElement = arr[1].toLowerCase();

  for (const char of secondElement) {
    if (!firstElement.includes(char)) {
      return false;
    }
  }
  return true;
}
```
This program was tricky because we need the check the fial case first then return the true if no fialture found. Otherwise, we will not pass the test case. because at the moment that the fist element, and sencond element match that return true.

#### Missing Letter Detector

```js
function fearNotLetter(str) {
  for (let i = 1; i < str.length - 1; i++) {
    if (str.charCodeAt(i + 1) - str.charCodeAt(i) > 1) {
      return String.fromCharCode(str.charCodeAt(i) + 1);
    }
  }
  return undefined;
}
```

**Note**: How to work with arrary object
```js
let arrayObj = [
  {
    name: "A",
    phone: [1, 2,3]
  }
];

// Method1
for (let i = 0; i < arrayObj.length; i++) {
  if (arrayObj[i].name == "A") {
    console.log("Ho");
  }
}

// Method2

for (const i of arrayObj) {
  if (arrayObj.name = "A") {
    console.log("Ho");
  }
}
```


#### Build a profile Lookup (???)
```js
let contacts = [
  {
    firstName: "Akira",
    lastName: "Laine",
    number: "0543236543",
    likes: ["Pizza", "Coding", "Brownie Points"],
  },
  {
    firstName: "Harry",
    lastName: "Potter",
    number: "0994372684",
    likes: ["Hogwarts", "Magic", "Hagrid"],
  },
  {
    firstName: "Sherlock",
    lastName: "Holmes",
    number: "0487345643",
    likes: ["Intriguing Cases", "Violin"],
  },
  {
    firstName: "Kristian",
    lastName: "Vos",
    number: "unknown",
    likes: ["JavaScript", "Gaming", "Foxes"],
  },
];

function lookUpProfile(name, property) {
  for (let user of contacts) {
    if (user.firstName === name) {
      if (user.hasOwnProperty(property)) {
        return user[property];
      } else {
        return "No such property";
      }
    }
  }
  return "No such contact";
}
```

#### Impletment the Data Sanitizer Sweep Process

1. sanitizeLog
  entry: a string representing a log entry
  disallowedCharacters: an array of single-character strings representing the characters to replace
  return: modified entry
  Note: The objective of this function is to replace a disallow character within a string with #.

2. cleanLogs:
  logs: an array of string representing log entry
  disallowedCharacters:
  loop: iterate over log
    if logs contain ($) stop and return `Sanitizing stopped. Failure Reason: Fatal character occurred`.
    if log start with `/`, this should not be sanitize. I would keep a count of an entry

```js
function sanitizeLog(entry, disallowedCharacters) {
    let result = "";
    for (let i = 0; i < entry.length; i++) {
        if (disallowedCharacters.includes(entry[i])) {
        result = result +  "#";
    } else {
        result = result + entry[i];
    }
    
    }
    return result;  
}

function cleanLogs(logs,disallowedCharacters) {
  let sanitizedCount = 0;
  let infoCount = 0;
  for (let i = 0; i < logs.length; i ++) {
    if (logs[i].includes("$")) {
      return "Sanitizing stopped. Failure Reason: Fatal character occurred.";
    } else if (logs[i].startsWith("/")) {
      infoCount++;
    } else {
      sanitizedCount++;
      sanitizeLog(logs[i], disallowedCharacters);
    }
  }
  return `Total Entry Count: ${logs.length}. Sanitized Entry Count: ${sanitizedCount}. Informational Entry Count: ${infoCount}. Finished sanitizing logs.`;;
}
```

#### Build a Space Mission Roaster
```js
const squad = [];

const firstAstronaut = {
  id: 1,
  name: "Andy",
  role: "Commander",
  isEVAEligible: true,
  priority: 3
};

function addCrewMember(crew, astronaut) {
  for (let i = 0; i < crew.length; i++) {
    if (crew[i].id === astronaut.id) {
      console.log("Duplicate ID: " + astronaut.id);
      return;
    }
  }
  crew.push(astronaut);
}

addCrewMember(squad, firstAstronaut);

const remainingCrew = [
  { id: 2, name: "Bart", role: "Pilot", isEVAEligible: false, priority: 8 },
  { id: 3, name: "Caroline", role: "Engineer", isEVAEligible: true, priority: 4 },
  { id: 4, name: "Diego", role: "Scientist", isEVAEligible: false, priority: 1 },
  { id: 5, name: "Elise", role: "Medic", isEVAEligible: true, priority: 7 },
  { id: 6, name: "Felix", role: "Navigator", isEVAEligible: true, priority: 6 },
  { id: 7, name: "Gertrude", role: "Communications", isEVAEligible: false, priority: 4 },
  { id: 8, name: "Hank", role: "Mechanic", isEVAEligible: true, priority: 2 },
  { id: 9, name: "Irene", role: "Specialist", isEVAEligible: true, priority: 5 },
  { id: 10, name: "Joan", role: "Technician", isEVAEligible: false, priority: 1 },
];

for (let i = 0; i < remainingCrew.length; i++) {
  addCrewMember(squad, remainingCrew[i]);
}

function swapCrewMembers(crew, fromIndex, toIndex) {
  if (
    fromIndex < 0 || 
    toIndex < 0 ||
    fromIndex >= crew.length ||
    toIndex >= crew.length
  ) {
    console.log("Invalid crew indices");
    return;
  }

  const updatedCrew = crew.slice();
  updatedCrew[fromIndex] = updatedCrew.splice(toIndex, 1, updatedCrew[fromIndex])[0];

  return updatedCrew; 
}

const updatedSquad = swapCrewMembers(squad, 2, 5);

function sortByPriorityDescending(crew) {
  for (let i = 0; i < crew.length - 1; i++) {
    for (let j = 0; j < crew.length - 1 - i; j++) {
      if (crew[j].priority < crew[j + 1].priority) {
        const temp = crew[j];
        crew[j] = crew[j + 1];
        crew[j + 1] = temp;
      }
    }
  }
}

function getEVAReadyCrew(crew) {
  const eligible = [];
  for (const astronaut of crew) {
    if (astronaut.isEVAEligible) eligible.push(astronaut);
  }
  sortByPriorityDescending(eligible); 

  return eligible;
}

const EVAReadySquad = getEVAReadyCrew(updatedSquad);

function chunkCrew(crew, size) {
  if (size < 1) {
    console.log("Chunk size must be >= 1");
    return;
  }

  const chunks = [];
  for (let i = 0; i < crew.length; i += size) {
    chunks.push(crew.slice(i, i + size));
  }

  return chunks;
}

const EVAChunks = chunkCrew(EVAReadySquad, 3);

function printCrewSummary(crew) {
  const sorted = crew.slice();
  sortByPriorityDescending(sorted); 
  for (const astronaut of sorted) {
    console.log(astronaut.name);
  }
}

printCrewSummary(updatedSquad);

```
#### Implement the Chunky Monkey Algorithm
```js
function chunkArrayInGroups(arr, num) {
  let arrNum =[];
  for (let i = 0; i < arr.length; i += num) {
    arrNum.push(arr.slice(i, [i + num]));
  }
  return arrNum;
}
```

#### Build a Device Loan Ledger
// My role as the software dev deloping ledger program application with manage IT hardwre 

// function  checkoutDevice(ledger, assetTag, borrower)


// function checkinDevice(ledger, assetTag)


// function listOverdueDevices(ledger, today) 

#################################
## JavaScript Fundamentals Review
### Working with Types and Objects
#### What is String Object, and How does it Differ from String Primitive?

```js
// String Primitive
const greeting = "Hello World!";

// String Object
const greetingObject = new String("Hello, World!");
console.log(typeof greetingObject); // "object" Note: string object use string constructor object
```

What is the different between a string primitive ans a string object in JavaScript?
  -> String primitive are lighter and more efficient, while string objects provide additional properties and methods.

#### What is the toString Method, and How Does It Work?