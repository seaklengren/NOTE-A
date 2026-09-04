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