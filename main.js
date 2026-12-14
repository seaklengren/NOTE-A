// let logs_1 = [
//   "INFO: Server started on port 3000",
//   "DEBUG: user=admin token=abc123 connected",
//   "WARN: High memory usage detected at 87%"
// ];

// let logs_2 = [
//   "FATAL: System overload detected, shutting down",
//   "DEBUG: token=def456$ refreshed for session",
//   "ERROR: Null pointer exception in module auth"
// ];

// let logs_3 = [
//   "ERROR: Failed to connect to db, retry=3",
//   "DEBUG: api_key=XYZ789 used in request",
//   "/INFO: Cache cleared successfully",
//   "WARN: Disk usage at 92%, threshold=90%",
//   "/INFO: Disk usage stabilized"
// ];


// function sanitizeLog(entry, disallowedCharacters) {
//     let result = "";
//     for (let i = 0; i < entry.length; i++) {
//         if (disallowedCharacters.includes(entry[i])) {
//             result = entry.replace()
//         }
//     }
//     return result;
// }



// let test1 = sanitizeLog("DEBUG: Server started on port 3000",["a", "S", "r", "t"]);
// console.log(test1);
// // let test2 = sanitizeLog("WARN: Disk usage at 92%, threshold=90%",["a", "A", "d", "e"]);
// // let test3 = sanitizeLog("TESTING: No Disallowed Characters", ["A", "b", "z", "Y"]);
// // let test4 = cleanLogs(logs_1, ["a", "A", "c", "T"]);


// let entry = "I love coding";
// let disallow = ["I", "o"];
// // replace disallow char with #

// let result = "";
// for (let i = 0; i < entry.length; i++) {

//   if (disallow.includes(entry[i])) {
//     result = result + "#"
//   } else {
//     result = result + entry[i];
//   }
//   }
// console.log(result);

let logs_2 = [
  "FATAL: System overload detected, shutting down",
  "DEBUG: token=def456$ refreshed for session",
  "ERROR: Null pointer exception in module auth"
];

let disallowedCharacters = ["a", "A", "c", "T"];

// return message: Sanitizing stopped. Failure Reason: Fatal character occurred.

function cleanLogs(logs,disallowedCharacters) {
  let result = "";
  for (let i = 0; i < logs.length; i ++) {
    if (disallowedCharacters.includes($)) {
      result = "Sanitizing stopped. Failure Reason: Fatal character occurred.";
    } else if (entry[0] === "/") {
      result = logs;
    } else {
      sanitizeLog
    }
  }
  return result;
}

function cleanLogs(logs, disallowedCharacters) {
  let informationalCount = 0;
  let sanitizedCount = 0;

  for (let i = 0; i < logs.length; i++) {
    if (logs[i].includes("$")) {
      return `Sanitizing stopped due to a fatal log at index ${i}.`;
    } else if (logs[i][0] === "/") {
      informationalCount++;
    } else {
      sanitizeLog(logs[i], disallowedCharacters);
      sanitizedCount++;
    }
  }

  return `Total logs processed: ${logs.length}. Sanitized: ${sanitizedCount}. Informational: ${informationalCount}.`;
}