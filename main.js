// How to swap element in the array without mutating the original array.

const originalArray = [12, 97, 68, 55];
const copyArray = originalArray.slice(); // this copy the original array
console.log(copyArray);

copyArray[1] = copyArray.splice(3,1,copyArray[1])[0]; 
console.log(copyArray); // [12, 55, 68, 97]

// objective: we want to swape element at index1(97) with the element at index 3 (55)