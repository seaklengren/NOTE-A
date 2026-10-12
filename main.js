// function normalizeUnits(manifest) {
//   const normalized = { ...manifest };

//   if (normalized.unit === "lb") {
//     normalized.weight *= 0.45;
//   }

//   normalized.unit = "kg";
//   return normalized;
// }

// function validateManifest(manifest) {
//   const errors = {};

//   const requiredProperties = [
//     "containerId",
//     "destination",
//     "weight",
//     "unit",
//     "hazmat"
//   ];

//   for (const property of requiredProperties) {
//     if (!Object.hasOwn(manifest, property)) {
//       errors[property] = "Missing";
//     }
//   }

//   if (Object.hasOwn(manifest, "containerId") &&
//       (!Number.isInteger(manifest.containerId) || manifest.containerId <= 0)) {
//     errors.containerId = "Invalid";
//   }

//   if (Object.hasOwn(manifest, "destination") &&
//       (typeof manifest.destination !== "string" || manifest.destination.trim() === "")) {
//     errors.destination = "Invalid";
//   }

//   if (Object.hasOwn(manifest, "weight") &&
//       (typeof manifest.weight !== "number" || Number.isNaN(manifest.weight) || manifest.weight <= 0)) {
//     errors.weight = "Invalid";
//   }

//   if (Object.hasOwn(manifest, "unit") &&
//       manifest.unit !== "kg" && manifest.unit !== "lb") {
//     errors.unit = "Invalid";
//   }

//   if (Object.hasOwn(manifest, "hazmat") &&
//       typeof manifest.hazmat !== "boolean") {
//     errors.hazmat = "Invalid";
//   }

//   return errors;
// }

// function processManifest(manifest) {
//   const errors = validateManifest(manifest);

//   if (Object.keys(errors).length === 0) {
//     console.log(`Validation success: ${manifest.containerId}`);

//     const normalized = normalizeUnits(manifest);
//     console.log(`Total weight: ${normalized.weight} kg`);
//   } else {
//     console.log(`Validation error: ${manifest.containerId}`);
//     console.log(errors);
//   }
// }

//==============================================================

const manifest = {containerId: 68, destination: "Salinas", weight: 101, unit: "lb", hazmat: true };

let normalizeUnits = (manifest ) => {
  if(manifest.unit === "lb") {
    let update =  {...manifest};
    update.weight = update.weight * 0.45;
    update.unit = "kg"
    return update;
};
return {...manifest, unit: "kg"};
};

let validateManifest = (manifest) => {
  if (manifest)
};



console.log(normalizeUnits(manifest));