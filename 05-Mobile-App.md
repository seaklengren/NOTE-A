# Mobile App Note



## Day 1: 24/08/2026

### Section 1: Getting Start

#### 1. Welcome Section
#### 2. What is React Native?
- React Native is used to build mobile app for iOS and Android.
- It allows developers to use the same codebase for iOS and Android development
- How React Native different from React JS?
    - React Native is used for mobile apps while React JS is used for web apps.
#### 3. React Native CLI vs Expo
- Expo: a user friendly framwork built specifically for React Native.It simplified the development process of cross-platform mobile developemt application.
- React Native CLI: CLI means Command Line Interfaces. It takes more time to set up. Main advantage is full over controll the code. 

- Question: what is the main disadvantage of using Expo when creating React Native apps?
- Ans: It may not be able to meet your needs when it comes to more advanced features or customizations.
#### 4. Resource
---
### Section 2: Getting Start on MacOS

#### 5. (macOS) How to Setup local Developemt Enviroment for iOS React Native Apps
I skip this part because I do not use macOS. I will return to section once I change the developement evironment.
#### 6. (macOS) How to Setup Local Develoment Enviroment for Android React Native Apps

I skip this part because I will use Window for this learning and I will come back later.

---

### Section 3: Getting Start on Window

Step 1: React Native Documentation
- Go to reactnative.dev
- Development Tap
- Guide 
- Enviroment setup
- Set up your Environment

Step 2: Installing Dependecies
- Node
- React Native Command line interface
- JDK
- Android Studio (This is not the dependency)

Step 3: Installing Node & JDK
- The documentation recommends to install Node via Cocolatey with a version higher than 18 
- JDK version is 17. A higher version may encounter problems.
- We can use multiple Node Verions use nvm (Node Version Manager) allow us to swith between them. 

Step 4: Cocolatey
- Go to cocolatey
- Individual
- PowerShell (adminisrator)
    - Get-ExecutionPolicy (if it is restricted) then run 
        - Set-ExecutionPolicy AllSigned
        - Y press A
        - Run Get-ExecutionPolicy again.
            - Everything is signed.
    - Set-ExecutionPolicy AllSigned or Set-ExecutionPolicy Bypass -Scope Process 
    - ==> Then we can see the chocolatety
- Now Cholately is installed. We can now install node.
    - choco install -y nodejs-lts microsoft-openjdk17 (cmd run as admin)

Step 5: Install Android Studio
- Go to android studio and download, Install, Next and accpet all the components
- Install the Android SDK
    - Follow the documentation

- Create the first Project
    - cmd desktop
    - npx @react-native-community/cli init AwesomeProject
    - npx react-native run-android

**Important Note**
**How to run every dependency React Native needs on Window**
 - Open cmd
 - run `node -v` // check Node.js version. Need version 18+
 - run `java --version` // check java version. Need JDK 17
 - run `npm -v` // check Node Package Mananger
 - run `adb devices` // Android debug Bridge/ This confrims Android SDK platform-tools
 - run `git --version`  // check git version
 - run `echo ANDROID_HOME=%ANDROID_HOME%`, `echo ANDROID_SDK_ROOT=%ANDROID_SDK_ROOT%`, `echo JAVA_HOME=%JAVA_HOME%`
 - run `dir "%LOCALAPPDATA%\Android\Sdk\ndk"`. I should see 26.1.10909125 in the list. If I only see 27.1.12297006. I need to add 26.1.10909125 in the sdkmnager before creating the project.
 - run `dir "%LOCALAPPDATA%\Android\Sdk\cmake"`. cmake is installed in Android SDK. it used by React Native's native build (C/C++ code) to generate build file. cmake is install via SDK manager or cmd line `"cmake;3.22.1" "ndk;26.1.10909125"`

**How to run every dependency React Native needs on Window**
- run `npx @react-native-community/cli@latest init ToDoList --version 0.79.0`. I need to use React-Native 0.79 rather than the current version.
- if there is not error good. if errors, I need to:
    - `android/build.gradle` --> `buildscript --> ndkVersion = "26.1.10909125"`
    - `cd android rmdir /s /q app\.cxx`, `rmdir /s /q .gradle`
    - cd ..
    - npx react-native run-android

**Understanding Erro Message**
- `std::format errors during C++ compilation`. This means we are on on RN 0.81+ (e.g., 0.87) without NDK 27. The fix is the opposite — remove the NDK 26 pin and use NDK 27. For RN 0.79, this should not happen.
- `SDK XML version mismatch warning`: `Warning: SDK processing. This version only understands SDK XML versions up to 3 but an SDK XML file of version 4 was encountered.`. This is a warning, not an error. It is safe to ignore. It happends when Android Studio and command-line tools versions are slightly out of sync. It does not stop the build 

Reactive is run base on javascript while node allow javascript to run outside the browser.

nvm documentation
[https://github.com/coreybutler/nvm-windows]

## Day2
### Section 4: Creating the first App

#### 13. Code Editor
 - Visual Studio Code (Free)
 - Webstorm
 - Others

 Extention for Vs Code.
  - ESLint
  - Prettier

  ESLint: tool that helps developers to idenity and fix error, as well as enforce code quality and consistency in the code base. While prettier is a code formater.
#### 14. Addtional Note about Eslint
#### 15. What is JSX? (JavaScript XML)
Write HTML-like elements in JavaScript
#### 16. Creating Hellow Word App
- Go to reactnative.dev
- Get Startwith ReactNative
- `Can I use React Native without a Framework?`
- ` get started without a framework.`
-`npx @react-native-community/cli@X.XX.X init AwesomeProject --version X.XX.X`
    -All to Y
    - Do you want to install CooaPods now?
        -This only happend with ios--. Press Yes if use, IOS. 
        -If window user see this -->Press No

What is the purpose of the SafeAreaView component in React Native?
 - To create a layout that is not obscured by the device's camara
 - To provide a safe area for the app's content

## Day 3
### Section 5: JavaScript Bootcamp
#### 18 Introduction
#### 19 Little bit of JavaScript
#### 20 JavaSript BootCamp
#### 21 Let & Const variable
Let: keyword to declare variable that we can update the value later.
const: keyword to declare varaibel that we cannot update the value later.
#### Arrow Functions
- Allow use to write a function with a cleaner code.
- syntax `const myArrowFunction = (a, b) => {}; // a,b is the parameters.`
#### 23. Object Propterties & Method
- Object: One of the most important concept in JS. 
- Syntax: `const object = {propertyName: 'propertyValueHere};`
const person {
    name = "Leng"
    age = "20"
}
 - What is the difference between the "this" keyword in arrow functions and traditional functions in JavaScript?
 - "this" in arrow functions refer to the global scope while "this" in the tranditional functions refers to the object
 #### 24. Array & Array Methods
 Method use with array
  - slice()
  - map(): return a new array that is derived from the original array.
#### 25. Array, Objects and Reference Type
Reference Type
 - Understanding difference between primitive and reference types is important
 - Objects & Arrays are reference types
 - Changing a constant arrary is possible without breaking constant restriction
 - eg `const array = ["some element"]`
 - Reference types only store an address point ot the memory location where the array is stored.
 - When we change an array, the address points to the same location in memory.
 - When editing an array we are not actually editing the variable value, but the value its point to. see `06-const-array.js`.

 Question:
  - 1. What are objects and arrays in JavaScript considered as? ans: Reference Type
  - 2. What is the outcome if we push a new element to an array stored in a constant using the push method? ans: The constant still points to the same memory location in memory, therefore the new element is added without any errors.
  - 3. What happends if we try to add a new attribute to an object declared as const? ans: The const still point to the same location in memory, therefore the new attribute is added without any errors.
  - 4. What happends if we assign a number of a const any try to reassign it to a different value? ans: An error saying that we are trying to assign something else to a const variable.

  #### 26. Spread Operator & Rest Operators
  Rest Operator
   - To add an element in an array without editing the original array you have to create a new array with old values.
   - This pattern called immutability - not edting the existing values but replace them with the new copy. Maybe adding some new elements to it as well.
   - For this you might need to copy an array with slice operator or create a new array with square brackets and add the elements. Might result in a nested array.
   ```js
   const originalArray = [1, 2, 3, 4, 5];

   // Creating a new array using slice method
   const nestedArray = [OriginalArray.slice()];
   console.log(originalArray);
   cosole.log(nestedArray);
   ```
   Rest operator
   - is also same as spread operator where it represented by three dots.
   - Used to gather or collect the remaining elements of an array or object, but it can also be used for other purposes such as
        - converting the arguments object to an array inside a fuction
        - destructuring
        - combining arrays
        - removing the elements from an arry
    Question:
     - 1. What is the purpose of the sread operator in[...array]? ans: To copy an array without editing the original array.
     - 2. How is the rest operator represent in JavaScript? ans: By three dots.

#### 27. Destructing
see `09-destructing.js`. It is powerful way to work with object and array in JavaScript. It is a way of extracting data from arrays, objects, maps, and sets into distinct variable. it is helpful because it avoid repetetive and confusing code by allowing to extract data from complex data structure in a concise and organised manner.
#### 28. Perface for APIs.

Need to watch the video. "What is a Server" & "What is API" lectures located inside the section "Servers, APIs, NodeJS & Express

#### 29. Async, Await & Promise - Working with APIs
Promises
- an object that represents the eventual completion or failture of an asynchronous operation.
- An asynchronous operation is a type of operation that does not block the program's execution and allows other code to run while it's being processed.

- Promises can be used to handle the results of asynchronous operation, such as network request or a file read. that take some time to completed.

Promises have 3 possible states
 - Pending - starts in a pending state.
 - Fulfilled - if the asynchronouse operation successds
 - Rejected - if it fails

Promise Provide a way to handle asynchronouse results in a manaaeable and predictbale manner.

Async
 - Async keyword is used to create asynchronous functions in JS
 - When we declare a function async keyword we can use the await keyword inside the function to wait for the results of an asynchronous operation

 ```js
 const asyncfunction = async() + {
    let result = await SomeAsynchronousCall();
    // next lines only exectute after the above one is finised getting the results
 }
 ```
 Question: What is the difference between using the await keyword and using the promise keyword in JavaScript? ans: The await keyword is used to retrieve the result of an asynchonous operation while the promise keyword is used to create asynchronous functions.

 #### 30. Summary
 ### Section 6: Styling Bootcamp
 #### 31.Introduction
 #### 32. border.

```js
import { Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
      <Text style={{
        borderLeftWidth:10, 
        borderRightWidth: 5,
        borderTopWidth: 10,
        borderBottomWidth:8, 
        // borderRadius: 50,
        borderTopLeftRadius: 50,
        borderTopRightRadius: 30,
        borderBottomRightRadius: 80,
        borderColor: 'red',
        borderWidth : 1,
        borderStyle: 'solid',
        borderStyle: 'dashed'
        }}> 
        Hello World
        </Text>
    </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;
```
--- 
## Day: 4
#### 33. Margins

```js
import { Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
      <Text style= {{ margin: 100, backgroundColor: 'red',}}>Hello World</Text>
      <Text style= {{backgroundColor: 'red',}}>Hello World2</Text>
      <Text style= {{marginLeft:100, backgroundColor: 'red',}}>Hello World3</Text>
    </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;
```
 - What is the purpose of margins in React Native? ans: To create space around elements in app desing.
- How can margin be specified in React Native? ans: By using only a single margin propery or different margin properties for each side of the element.
#### 34. Padding
- Padding are used for spacing inside the component and margin are used outside of it.
- Are there properties padding in a simplified way in React Native? ans: Yes, such as padding vertical and
 padding horizontal.

 ```tsx
import { Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Text 
          style= {{
            backgroundColor: 'red',
            marginLeft:30,
            marginRight: 10,
            marginTop: 10,
            marginBottom: 10,
            textAlign: 'right',
            paddingTop:10,
            padddingbuttom: 10
            }}>Hello World</Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;

 ```
 #### 35. Position: Relative, Absolute & zindex
By default react native has the relative position, 

```js
import { Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from 'react-native/Libraries/NewAppScreen';

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{backgroundColor:'green'}}>
        <Text 
          style= {{
            backgroundColor: 'blue',
            color: 'white',
            textAlign: 'right',
            marginLeft: 32,
            marginRight: 32,
            paddingVertical: 100,
            padding: 10,
            position: 'relative',
            zIndex: 2
            }}>Hello World
          </Text>

          <Text style = {{
            backgroundColor: 'red',
            position: 'absolute',
            left: 50,
            right: 100,
            top: 100,
            bottom: 100,
            zIndex: 3

          }}>
            Hello World2
          </Text>


      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;

```
- What are the two main positioning in React Native? ans: Relative & absolute
- What are the default positioning in React Native? ans: Relative
- What is the purpose of relative positioning in React Native? ans: To position elements relative in their parent element
- What is the purpose of absolute positioning in React Native? ans: To place elements anywhere on the screen regardless of their parement
- What propterties help you align absolute positioned elements exactly where you want them to be? ans: top
---
## Day 5
#### 35. Text style
```js
import { Text } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
      <Text
        style = {{
          fontSize: 40,
          color: 'red',
          fontFamily: 'Arial',
          fontStyle: 'italic',
          fontWeight: '900', // bold increment ny 100
          lineHeight: 70,
          backgroundColor: 'green',
          textAlign: 'center'
        }}>
          Hello World!
        </Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;

```
### Section 7. React & React Native Basics
#### 38. Introduction
#### 39. Component
 - A piece of UI
 - A building blog to created a larger UI
 - Use to orgainsed different section in the application.

 - Process
    - Create a new folder `component`--> `MyText` -->MyText.tsx\
    ```js
    import React from 'react';
    import { Text } from 'react-native';

    const MyText = () => {
      return <Text>Hello World</Text>;
};

    export default MyText;
    ```
    
    The updated App.tsx

    ```js
    import MyText from './component/MyText/MyText';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <MyText/>
        <MyText/>
        <MyText/>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
    ```
---
## Day 6
#### 40. Stylessheet
 - Style sheet in react native is a way to create and later appy to the componet. It works similare to CSS in Web Development. In contras with CSS style sheet is a javascript objec that contains a set of ....

 ```js
 //App.tsx
 import MyText from './component/MyText/MyText';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <MyText/>
        <MyText/>
        <MyText/>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
 ```
 ```js
 style.ts
 import { StyleSheet } from 'react-native';
const style = StyleSheet.create({
    text: {fontSize: 20, color: 'red'},
    leng: {fontFamily: 'Arial', fontWeight: 900},
});

export default style;

 ```

 ```js
 import { Text } from 'react-native';
import style from './style';

const MyText = () => {
    return <Text style={[style.text, style.leng]}>Hello World</Text>;
};

export default MyText;

 ```

 Question:
  - What are stylesheets in reactive native? ans: A way to apply a set of style to componet, A way to create a consistent look and feel for the app. A way to make the app responsive to different device and screen.
  - How do stylesheets in React Native work? ans: By using JaveScript objects that contain set of properties and values that define the styles for the component.
  - What are disadvantages of using inline styles in React Native? ans: They make code less readable and harder to maintian, They can lead to performance issues if used excessively. They can be applied to a specific compenet.
  - How do you apply stlyes from a stylesheet in React Native? ans: By importing it into the component file and applying the styles to the component using system prop

#### 41. View Component
- view component in react-naive is used for creating a layout of an app and appying styles to the layout.

#### 42. What is Prop?
 - What are props in React Native? ans: A way to pass data from a parent component to a child component.
- How can styles be applied to the layout using the View component in React Native? ans: Using the propt style.


#### 43. Event Handling
rm -rf chat-app

## Section 8: Deep Dive in React Hooks 
#### 45. Introduction
#### 46. What are react Native hook
- What is react-native hook? ans: To manage state and lifecycle features in functional component.
- What is state in react-native? ans: it is data and variable that change within component.
- Before the introduction of hooks, where could state and lifecycle mehthods be accessed?
- What makes hooks usefuls in React Native? ans: They enable the use of state and other React features in functional components.
- How do hooks contribute to code organisation and maintianability? ans: By making it easier ot test componets as hooks are plain JavaScript functions.

```js
import { useState } from 'react';
import { Text } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

function App() {
  const [content, handleContent] = useState('Hello World');
  const [howManytimeDidYouClickIt, updateClickCount] = useState(0);
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Text onPress={()=> {
          handleContent('Hello World,My name is Leng!');
          updateClickCount(currentValue => currentValue + 1);
          }}
          >
          {content} {howManytimeDidYouClickIt}
          </Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;

```
- What is the purpose of the useState hook in React Native? To manage state variables in functional components.
- Why useState is important for managing data in React Native? ans: it allows you to build dynamic and interactive applications.
- How do you declare a state variable using useState? ans: Const [state, setState] = useState();
- What happend if you pass the initial value to useState? it assings the initial value to the state variable.

#### 48. Understanding useEffect
- What is the purpose of the useEffect hook in React Native? ans: To perform side effects and manage subscriptions
- How to import useEffect hook in React Native? import {useEffect} from 'react';
- How do you specify when the useEffect hook should run? By passing a specific dependency value in the dependecy array 
- What can you inside the useEffect hook's callback function? To subscribe to event and perform side effect.

#### 49. Understanding the useRef
- Use Ref means use reference mostly refer to component.
