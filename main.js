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

function showLunchMenue(menu) {
    if(menu.length === 0) {
        console.log("The menu is empty.");
    }
    let showMenue = menu.push();
    console.log(`Menue items: ${showMenue}`);
}

let test = showLunchMenue["Greens", "Corns", "Beans"];
console.log(test);