// ============================
// 🔧 FUNCTION 1: NORMALIZE UNITS
// ============================
// PURPOSE:
// Convert weight to kilograms without mutating the original object
//
// MENTAL MODEL:
// Read → Decide → Return new object

function normalizeUnits(manifest) {
  // 🧠 Temporary variable to store the final weight
  // We don't modify manifest.weight directly (immutability)
  let newWeight;

  // 🧠 If unit is pounds, convert to kilograms
  if (manifest.unit === "lb") {
    newWeight = manifest.weight * 0.45;
  } else {
    // Otherwise keep the original weight
    newWeight = manifest.weight;
  }

  // 🧠 Return a NEW object:
  // - spread copies all original properties
  // - override weight + unit
  return {
    ...manifest,
    weight: newWeight,
    unit: "kg"
  };
}

// ============================
// 🔍 FUNCTION 2: VALIDATE MANIFEST
// ============================
// PURPOSE:
// Check each property and collect errors
//
// OUTPUT:
// {} → valid
// { field: "Missing"/"Invalid" } → invalid fields
//
// MENTAL MODEL:
// For each property:
//   1. Does it exist? → Missing
//   2. Is it valid? → Invalid

function validateManifest(manifest) {
  // 🧠 Error collector (starts empty)
  // We only add properties if something is wrong
  let error = {};

  // ============================
  // 📦 containerId (ID → integer > 0)
  // ============================
  if (manifest.containerId === undefined || manifest.containerId === null) {
    error.containerId = "Missing";
  } else if (
    !Number.isInteger(manifest.containerId) || // must be whole number
    Number.isNaN(manifest.containerId) ||     // must not be NaN
    manifest.containerId <= 0                 // must be positive
  ) {
    error.containerId = "Invalid";
  }

  // ============================
  // 📝 destination (text → non-empty string)
  // ============================
  if (manifest.destination === undefined || manifest.destination === null) {
    error.destination = "Missing";
  } else if (
    typeof manifest.destination !== "string" || // must be string
    manifest.destination.trim() === ""          // must not be empty
  ) {
    error.destination = "Invalid";
  }

  // ============================
  // ⚖️ weight (measurement → number > 0)
  // ============================
  if (manifest.weight === undefined || manifest.weight === null) {
    error.weight = "Missing";
  } else if (
    typeof manifest.weight !== "number" || // must be number
    Number.isNaN(manifest.weight) ||       // must not be NaN
    manifest.weight <= 0                   // must be positive
  ) {
    error.weight = "Invalid";
  }

  // ============================
  // 🎛 unit (enum → "lb" or "kg")
  // ============================
  if (manifest.unit === undefined || manifest.unit === null) {
    error.unit = "Missing";
  } else if (
    manifest.unit !== "lb" && manifest.unit !== "kg" // must match allowed values
  ) {
    error.unit = "Invalid";
  }

  // ============================
  // 🔘 hazmat (boolean → true/false)
  // ============================
  if (manifest.hazmat === undefined || manifest.hazmat === null) {
    error.hazmat = "Missing";
  } else if (
    typeof manifest.hazmat !== "boolean" // must be boolean
  ) {
    error.hazmat = "Invalid";
  }

  // 🧠 Return the error report
  // Empty object = no issues
  return error;
}

// ============================
// 🎮 FUNCTION 3: PROCESS MANIFEST (Controller)
// ============================
// PURPOSE:
// Coordinate validation + transformation + output
//
// MENTAL MODEL:
// Validate → Decide → Act
//
// IMPORTANT:
// - This function doesn't return anything
// - It performs actions (console.log)

function processManifest(manifest) {
  // 🧠 Step 1: Validate input
  // Store result so we can reuse it
  let error = validateManifest(manifest);

  // 🧠 Step 2: Check if object has any errors
  // Object.keys(error) → array of error fields
  // length === 0 → valid
  if (Object.keys(error).length === 0) {

    // ============================
    // ✅ SUCCESS PATH
    // ============================

    // 🧠 Log success message using original manifest
    console.log(`Validation success: ${manifest.containerId}`);

    // 🧠 Transform data (normalize units)
    // normalizeUnits returns a NEW object
    let normalizedUnits = normalizeUnits(manifest);

    // 🧠 Log transformed result
    console.log(`Total weight: ${normalizedUnits.weight} kg`);

  } else {

    // ============================
    // ❌ ERROR PATH
    // ============================

    // 🧠 Log error message (even if containerId is undefined)
    console.log(`Validation error: ${manifest.containerId}`);

    // 🧠 Log the full error object
    console.log(error);
  }
}