const { inspect } = require('util');
const { expect } = require('chai');
const { calculate } = require('../calculator');

describe('calculate function', () => {
  describe('valid behaviour', () => {
    const cases = [
      { operation: 'add', a: 5, b: 3, result: 8 },
      { operation: 'subtract', a: 4, b: 10, result: -6 },
      { operation: 'multiply', a: 6, b: 7, result: 42 },
      { operation: 'divide', a: 7, b: 2, result: 3.5 }
    ];

    cases.forEach(({ operation, a, b, result }) => {
      it(`${operation}: ${a} and ${b} gives ${result}`, () => {
        expect(calculate(operation, a, b)).to.deep.equal({
          status: 200,
          body: { operation, a, b, result }
        });
      });
    });

    it('converts number strings from a URL into numbers', () => {
      expect(calculate('add', '5', '3').body.result).to.equal(8);
    });
  });

  describe('invalid behaviour', () => {
    const badValues = ['abc', '5abc', '', '   ', undefined, null, true, [5], NaN];

    badValues.forEach((value) => {
      it(`rejects ${inspect(value)} as a number`, () => {
        const { status, body } = calculate('add', value, 3);
        expect(status).to.equal(400);
        expect(body).to.deep.equal({ error: 'Please provide two valid numbers a and b' });
      });
    });

    it('rejects an invalid second number', () => {
      expect(calculate('add', 3, 'abc').status).to.equal(400);
    });

    it('rejects dividing by zero', () => {
      const { status, body } = calculate('divide', 10, 0);
      expect(status).to.equal(400);
      expect(body).to.deep.equal({ error: 'Cannot divide by zero' });
    });
  });

  describe('edge cases', () => {
    it('allows zero divided by a number', () => {
      const { status, body } = calculate('divide', 0, 5);
      expect(status).to.equal(200);
      expect(body.result).to.equal(0);
    });

    it('adds decimals to within rounding error', () => {
      expect(calculate('add', 0.1, 0.2).body.result).to.be.closeTo(0.3, 1e-10);
    });

    it('rejects a result that is too large to store', () => {
      const { status, body } = calculate('multiply', 1e308, 10);
      expect(status).to.equal(400);
      expect(body).to.deep.equal({ error: 'Result is too large' });
    });
  });
});
