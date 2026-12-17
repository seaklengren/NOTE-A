


// chunkArrayInGroups(["a", "b", "c", "d"], 2)
// chunkArrayInGroups([0, 1, 2, 3, 4, 5], 3) should return [[0, 1, 2], [3, 4, 5]]
// ([0, 1, 2, 3, 4, 5], 4)

function chunkArrayInGroups(arr, num) {

  let arrNum = [];
  for (let i = 0; i < arr.length; i+=num {
    arrNum.push(arr[i+num]);
  }
  return arrNum;
}

let test = chunkArrayInGroups(["a", "b", "c", "d"], 2);
console.log(test);