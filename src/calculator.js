#!/usr/bin/env node

// Supports addition (+), subtraction (-), multiplication (*), and division (/).
const operations = {
  "+": (left, right) => left + right,
  "-": (left, right) => left - right,
  "*": (left, right) => left * right,
  "/": (left, right) => left / right,
};

function calculate(left, operator, right) {
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new Error("Operands must be finite numbers.");
  }

  if (!Object.hasOwn(operations, operator)) {
    throw new Error('Unsupported operator. Use "+", "-", "*", or "/".');
  }

  if (operator === "/" && right === 0) {
    throw new Error("Cannot divide by zero.");
  }

  const result = operations[operator](left, right);
  if (!Number.isFinite(result)) {
    throw new Error("The result is outside the supported numeric range.");
  }

  return result;
}

function parseOperand(value) {
  if (value.trim() === "") {
    throw new Error("Operands must be finite numbers.");
  }

  const number = Number(value);
  if (!Number.isFinite(number)) {
    throw new Error("Operands must be finite numbers.");
  }

  return number;
}

function main(args) {
  if (args.length !== 3) {
    console.error('Usage: node src/calculator.js <number> <+|-|*|/> <number>');
    process.exitCode = 1;
    return;
  }

  try {
    const result = calculate(
      parseOperand(args[0]),
      args[1],
      parseOperand(args[2]),
    );
    console.log(result);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { calculate };
