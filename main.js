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