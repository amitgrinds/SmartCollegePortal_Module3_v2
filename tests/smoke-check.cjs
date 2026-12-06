const assert = require("node:assert/strict");
const { calculateAttendance, searchPortal } = require("../search.js");

const recovery = calculateAttendance(100, 80, 85);
assert.equal(recovery.percentage, 80);
assert.equal(recovery.achieved, false);
assert.equal(recovery.required, 34);

const reached = calculateAttendance(100, 80, 75);
assert.equal(reached.achieved, true);
assert.equal(reached.required, 0);
assert.equal(reached.missable, 6);

assert.equal(calculateAttendance(10, 10, 100).required, 0);
assert.equal(calculateAttendance(10, 9, 100).required, Infinity);
assert.throws(() => calculateAttendance(10, 11, 75), /whole class counts/i);
assert.throws(() => calculateAttendance("", 5, 75), /enter a number/i);
assert.ok(searchPortal("attendance calculator").some((item) => item.url.includes("attendance-calculator")));

console.log("Passed 7 JavaScript checks.");
