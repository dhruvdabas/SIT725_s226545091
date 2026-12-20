function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return a / b; }

const operations = { add, subtract, multiply, divide };

function toNumber(value) {
  if (typeof value === 'string' && value.trim() !== '') return Number(value);
  return typeof value === 'number' ? value : NaN;
}

function parseNumbers(a, b) {
  const num1 = toNumber(a);
  const num2 = toNumber(b);
  if (!Number.isFinite(num1) || !Number.isFinite(num2)) return null;
  return { num1, num2 };
}

function calculate(operation, a, b) {
  const nums = parseNumbers(a, b);
  if (!nums) {
    return { status: 400, body: { error: 'Please provide two valid numbers a and b' } };
  }
  if (operation === 'divide' && nums.num2 === 0) {
    return { status: 400, body: { error: 'Cannot divide by zero' } };
  }
  const result = operations[operation](nums.num1, nums.num2);
  if (!Number.isFinite(result)) {
    return { status: 400, body: { error: 'Result is too large' } };
  }
  return { status: 200, body: { operation, a: nums.num1, b: nums.num2, result } };
}

module.exports = { operations, calculate };
