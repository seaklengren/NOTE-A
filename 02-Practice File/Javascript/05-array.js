let hobbies = ["sport", "cooking", 25, true, {name: "backing"}, ["reading", "travelling"]]
console.log(hobbies);

for (hobbie of hobbies) {
    console.log(hobbie);
}

let mySport = ["Vollayball", "Bool", "Tenis"];

let mySportSubset = mySport.slice(0, 2);
console.log(mySportSubset);
// slice()--> take element from index 0 up to but not include index 2

let filterredHobbies = hobbies.filter((val) => val !== "sport");
console.log(filterredHobbies);

let updatedHobbies = hobbies.map((val) => "hobby:" + val);
console.log("updatedHobbies:", updatedHobbies);