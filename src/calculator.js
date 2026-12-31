#!/usr/bin/env node

// Supports addition (+), subtraction (-), multiplication (*), division (/),
// modulo (%), exponentiation (^/**), and square root (sqrt).
const operations = {
  "+": (left, right) => left + right,
  "-": (left, right) => left - right,
  "*": (left, right) => left * right,
  "/": (left, right) => left / right,
  "%": (left, right) => left % right,
  "^": (left, right) => left ** right,
  "**": (left, right) => left ** right,
};

function calculate(left, operator, right) {
  if (!Number.isFinite(left)) {
    throw new Error("Operands must be finite numbers.");
  }

  if (operator !== "sqrt" && operator !== "√" && !Number.isFinite(right)) {
    throw new Error("Operands must be finite numbers.");
  }

  if (!Object.hasOwn(operations, operator)) {
    if (operator === "sqrt" || operator === "√") {
      return squareRoot(left);
    }

    throw new Error(
      'Unsupported operator. Use "+", "-", "*", "/", "%", "^", "**", or "sqrt".',
    );
  }

  if (operator === "/" && right === 0) {
    throw new Error("Cannot divide by zero.");
  }

  if (operator === "%" && right === 0) {
    throw new Error("Cannot calculate modulo with zero.");
  }

  const result = operations[operator](left, right);
  if (!Number.isFinite(result)) {
    throw new Error("The result is outside the supported numeric range.");
  }

  return result;
}

function modulo(left, right) {
  return calculate(left, "%", right);
}

function power(base, exponent) {
  return calculate(base, "^", exponent);
}

function squareRoot(number) {
  if (!Number.isFinite(number)) {
    throw new Error("Operands must be finite numbers.");
  }

  if (number < 0) {
    throw new Error("Cannot calculate the square root of a negative number.");
  }

  const result = Math.sqrt(number);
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
  if (args.length === 2 && (args[1].toLowerCase() === "sqrt" || args[1] === "√")) {
    try {
      console.log(squareRoot(parseOperand(args[0])));
    } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    }
    return;
  }

  if (args.length === 2 && (args[0].toLowerCase() === "sqrt" || args[0] === "√")) {
    try {
      console.log(squareRoot(parseOperand(args[1])));
    } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    }
    return;
  }

  if (args.length !== 3) {
    console.error(
      'Usage: node src/calculator.js <number> <+|-|*|/|%|^|**> <number>\n'
      + "       node src/calculator.js <number> sqrt",
    );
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

module.exports = { calculate, modulo, power, squareRoot };
