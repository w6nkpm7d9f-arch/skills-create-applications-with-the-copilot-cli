const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const path = require("node:path");
const { describe, it } = require("node:test");
const { calculate } = require("../calculator");

const calculatorPath = path.join(__dirname, "..", "calculator.js");

const examples = [
  [2, "+", 3, 5],
  [10, "-", 4, 6],
  [45, "*", 2, 90],
  [20, "/", 5, 4],
];

function runCalculator(args) {
  return spawnSync(process.execPath, [calculatorPath, ...args], {
    encoding: "utf8",
  });
}

describe("calculate", () => {
  for (const [left, operator, right, expected] of examples) {
    it(`calculates ${left} ${operator} ${right}`, () => {
      assert.equal(calculate(left, operator, right), expected);
    });
  }

  it("supports decimal and negative operands", () => {
    assert.equal(calculate(-1.5, "+", 0.5), -1);
    assert.equal(calculate(7, "-", 10), -3);
    assert.equal(calculate(-4, "*", 2.5), -10);
    assert.equal(calculate(7, "/", -2), -3.5);
  });

  it("rejects division by zero", () => {
    assert.throws(() => calculate(20, "/", 0), {
      message: "Cannot divide by zero.",
    });
    assert.throws(() => calculate(20, "/", -0), {
      message: "Cannot divide by zero.",
    });
  });

  it("rejects operators other than the four supported operations", () => {
    assert.throws(() => calculate(5, "%", 2), {
      message: 'Unsupported operator. Use "+", "-", "*", or "/".',
    });
  });

  it("rejects non-finite operands", () => {
    for (const operand of [Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
      assert.throws(() => calculate(operand, "+", 1), {
        message: "Operands must be finite numbers.",
      });
    }
  });

  it("rejects results outside the supported numeric range", () => {
    assert.throws(() => calculate(Number.MAX_VALUE, "*", 2), {
      message: "The result is outside the supported numeric range.",
    });
  });
});

describe("calculator CLI", () => {
  for (const [left, operator, right, expected] of examples) {
    it(`prints the result for ${left} ${operator} ${right}`, () => {
      const result = runCalculator([String(left), operator, String(right)]);

      assert.equal(result.status, 0, result.stderr);
      assert.equal(result.stdout.trim(), String(expected));
      assert.equal(result.stderr, "");
    });
  }

  it("reports invalid operands", () => {
    const result = runCalculator(["not-a-number", "+", "1"]);

    assert.equal(result.status, 1);
    assert.match(result.stderr, /Operands must be finite numbers/);
  });

  it("prints usage when arguments are missing", () => {
    const result = runCalculator(["1", "+"]);

    assert.equal(result.status, 1);
    assert.match(result.stderr, /Usage:/);
  });

  it("reports division by zero", () => {
    const result = runCalculator(["1", "/", "0"]);

    assert.equal(result.status, 1);
    assert.match(result.stderr, /Cannot divide by zero/);
  });
});
