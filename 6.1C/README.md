# 6.1C – Testing Your Code

SIT725 Applied Software Engineering, Task 6.1C.

The Express calculator from Task 2.2P, with tests written in Mocha and Chai.

## How to run

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
cd 6.1C
npm install
npm test
```

`npm test` runs every `.test.js` file in the `test` folder. The API tests start the app on a free port, so the server does not need to be running. To use the calculator page, run `npm start` and open <http://localhost:3000>.

On Windows PowerShell, if `npm` is blocked by the script execution policy, use `npm.cmd` instead.

## What is tested

| Feature | Test file | Valid | Invalid | Edge cases |
|---------|-----------|-------|---------|------------|
| `calculate` function | `test/calculator.test.js` | All four operations, number strings | Values that are not numbers, dividing by zero | Zero divided by a number, decimal rounding, result too large |
| `POST /calculate` endpoint | `test/calculate.api.test.js` | 200 with the result | Unknown operation, missing number, dividing by zero, broken JSON | Empty body, `constructor` as the operation, negative decimals |

## Bugs found by the tests

The tests failed on the original 2.2P code, so these were fixed here:

- `"5abc"` and `[5]` were accepted as the number 5.
- A result that was too large returned 200 instead of an error.
- `constructor` was accepted as an operation.
