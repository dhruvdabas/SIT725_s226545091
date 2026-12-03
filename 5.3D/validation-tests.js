/**
 * SIT725 – 5.3D Validation Tests (MANDATORY TEMPLATE)
 *
 * HOW TO RUN: (Node.js 18+ is required)
 *   1. Start MongoDB
 *   2. Start your server (npm start)
 *   3. node validation-tests.js
 *
 * DO NOT MODIFY:
 *   - Output format (TEST|, SUMMARY|, COVERAGE|)
 *   - test() function signature
 *   - Exit behaviour
 *   - coverageTracker object
 *   - Logging structure
 *
 * YOU MUST:
 *   - Modify makeValidBook() to satisfy your schema rules
 *   - Add sufficient tests to meet coverage requirements
 */

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const API_BASE = "/api/books";

// =============================
// INTERNAL STATE (DO NOT MODIFY)
// =============================

const results = [];

const coverageTracker = {
  CREATE_FAIL: 0,
  UPDATE_FAIL: 0,
  TYPE: 0,
  REQUIRED: 0,
  BOUNDARY: 0,
  LENGTH: 0,
  TEMPORAL: 0,
  UNKNOWN_CREATE: 0,
  UNKNOWN_UPDATE: 0,
  IMMUTABLE: 0,
};

// =============================
// OUTPUTS FORMAT (DO NOT MODIFY)
// =============================

function logHeader(uniqueId) {
  console.log("SIT725_VALIDATION_TESTS");
  console.log(`BASE_URL=${BASE_URL}`);
  console.log(`API_BASE=${API_BASE}`);
  console.log(`INFO|Generated uniqueId=${uniqueId}`);
}

function logResult(r) {
  console.log(
    `TEST|${r.id}|${r.name}|${r.method}|${r.path}|expected=${r.expected}|actual=${r.actual}|pass=${r.pass ? "Y" : "N"}`
  );
}

function logSummary() {
  const failed = results.filter(r => !r.pass).length;
  console.log(
    `SUMMARY|pass=${failed === 0 ? "Y" : "N"}|failed=${failed}|total=${results.length}`
  );
  return failed === 0;
}

function logCoverage() {
  console.log(
    `COVERAGE|CREATE_FAIL=${coverageTracker.CREATE_FAIL}` +
    `|UPDATE_FAIL=${coverageTracker.UPDATE_FAIL}` +
    `|TYPE=${coverageTracker.TYPE}` +
    `|REQUIRED=${coverageTracker.REQUIRED}` +
    `|BOUNDARY=${coverageTracker.BOUNDARY}` +
    `|LENGTH=${coverageTracker.LENGTH}` +
    `|TEMPORAL=${coverageTracker.TEMPORAL}` +
    `|UNKNOWN_CREATE=${coverageTracker.UNKNOWN_CREATE}` +
    `|UNKNOWN_UPDATE=${coverageTracker.UNKNOWN_UPDATE}` +
    `|IMMUTABLE=${coverageTracker.IMMUTABLE}`
  );
}

// =============================
// HTTP HELPER
// =============================

async function http(method, path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  return { status: res.status, text };
}

// =============================
// TEST REGISTRATION FUNCTION
// =============================

async function test({ id, name, method, path, expected, body, tags }) {

  const { status } = await http(method, path, body);
  const pass = status === expected;

  const result = { id, name, method, path, expected, actual: status, pass };
  results.push(result);
  logResult(result);

  // treat missing or invalid tags as []
  const safeTags = Array.isArray(tags) ? tags : [];

  safeTags.forEach(tag => {
    if (Object.prototype.hasOwnProperty.call(coverageTracker, tag)) {
      coverageTracker[tag]++;
    }
  });
}

// =============================
// STUDENT MUST MODIFY THESE
// =============================

function makeValidBook(id) {
  return {
    id,
    title: "The Hobbit",
    author: "J. R. R. Tolkien",
    year: 1937,
    genre: "Fantasy",
    summary: "Bilbo Baggins leaves home to help thirteen dwarves win back their treasure.",
    price: "24.99"
  };
}

function makeValidUpdate() {
  return {
    title: "The Hobbit (Revised)",
    author: "J. R. R. Tolkien",
    year: 1951,
    genre: "Classic",
    summary: "The second edition, with a rewritten riddle game between Bilbo and Gollum.",
    price: "26.50"
  };
}

// =============================
// REQUIRED BASE TESTS (DO NOT REMOVE)
// =============================

async function run() {

  const uniqueId = `b${Date.now()}`;
  logHeader(uniqueId);

  const createPath = API_BASE;
  const updatePath = (id) => `${API_BASE}/${id}`;

  // ---- T01 Valid CREATE ----
  await test({
    id: "T01",
    name: "Valid create",
    method: "POST",
    path: createPath,
    expected: 201,
    body: makeValidBook(uniqueId),
    tags: []
  });

  // ---- T02 Duplicate ID ----
  await test({
    id: "T02",
    name: "Duplicate ID",
    method: "POST",
    path: createPath,
    expected: 409,
    body: makeValidBook(uniqueId),
    tags: ["CREATE_FAIL"]
  });

  // ---- T03 Immutable ID ----
  await test({
    id: "T03",
    name: "Immutable ID on update",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), id: "b999" },
    tags: ["UPDATE_FAIL", "IMMUTABLE"]
  });

  // ---- T04 Unknown field CREATE ----
  await test({
    id: "T04",
    name: "Unknown field CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()+1}`), hack: true },
    tags: ["CREATE_FAIL", "UNKNOWN_CREATE"]
  });

  // ---- T05 Unknown field UPDATE ----
  await test({
    id: "T05",
    name: "Unknown field UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), hack: true },
    tags: ["UPDATE_FAIL", "UNKNOWN_UPDATE"]
  });

  // =====================================
  // STUDENTS MUST ADD ADDITIONAL TESTS
  // =====================================
  //
  // Add tests covering:
  // - REQUIRED
  // - TYPE
  // - BOUNDARY
  // - LENGTH
  // - TEMPORAL
  // - UPDATE_FAIL
  //
  // Each test must include appropriate tags.
  //

  const nextYear = new Date().getFullYear() + 1;
  let testNumber = 5;
  const nextId = () => `T${String(++testNumber).padStart(2, "0")}`;

  // ---- Field rules: each one is sent to CREATE and to UPDATE ----
  // Only the named field is changed, so nothing else can cause the 400.
  // (undefined removes the field from the JSON body)
  const invalidFields = [
    ["title missing", { title: undefined }, ["REQUIRED"]],
    ["title only spaces", { title: "   " }, ["REQUIRED"]],
    ["title not a string", { title: 123 }, ["TYPE"]],
    ["title 201 characters", { title: "a".repeat(201) }, ["LENGTH", "BOUNDARY"]],

    ["author missing", { author: undefined }, ["REQUIRED"]],
    ["author not a string", { author: { $gt: "" } }, ["TYPE"]],
    ["author 1 character", { author: "a" }, ["LENGTH", "BOUNDARY"]],
    ["author 101 characters", { author: "a".repeat(101) }, ["LENGTH", "BOUNDARY"]],
    ["author with digits", { author: "Auth0r 99" }, []],

    ["year missing", { year: undefined }, ["REQUIRED"]],
    ["year not a number", { year: "1937" }, ["TYPE"]],
    ["year not a whole number", { year: 1937.5 }, ["TYPE"]],
    ["year 1449 (below minimum)", { year: 1449 }, ["BOUNDARY"]],
    ["year in the future", { year: nextYear }, ["TEMPORAL", "BOUNDARY"]],

    ["genre missing", { genre: undefined }, ["REQUIRED"]],
    ["genre not a string", { genre: ["Fantasy"] }, ["TYPE"]],
    ["genre not in the list", { genre: "Cooking Show" }, []],

    ["summary missing", { summary: undefined }, ["REQUIRED"]],
    ["summary not a string", { summary: true }, ["TYPE"]],
    ["summary 9 characters", { summary: "a".repeat(9) }, ["LENGTH", "BOUNDARY"]],
    ["summary 1001 characters", { summary: "a".repeat(1001) }, ["LENGTH", "BOUNDARY"]],

    ["price missing", { price: undefined }, ["REQUIRED"]],
    ["price not a number", { price: "free" }, ["TYPE"]],
    ["price with 3 decimals", { price: "9.999" }, []],
    ["price 0 (below minimum)", { price: "0" }, ["BOUNDARY"]],
    ["price 1000.01 (above maximum)", { price: "1000.01" }, ["BOUNDARY"]]
  ];

  for (const [name, change, tags] of invalidFields) {
    await test({
      id: nextId(),
      name: `CREATE ${name}`,
      method: "POST",
      path: createPath,
      expected: 400,
      body: { ...makeValidBook(`b${Date.now()}`), ...change },
      tags: ["CREATE_FAIL", ...tags]
    });
    await test({
      id: nextId(),
      name: `UPDATE ${name}`,
      method: "PUT",
      path: updatePath(uniqueId),
      expected: 400,
      body: { ...makeValidUpdate(), ...change },
      tags: ["UPDATE_FAIL", ...tags]
    });
  }

  // ---- id rules (CREATE only, because id cannot be changed on UPDATE) ----
  const invalidIds = [
    ["id missing", undefined, ["REQUIRED"]],
    ["id not a string", 12345, ["TYPE"]],
    ["id in the wrong format", "book-1", []],
    ["id with 16 digits", "b" + "1".repeat(16), ["LENGTH", "BOUNDARY"]]
  ];

  for (const [name, id, tags] of invalidIds) {
    await test({
      id: nextId(),
      name: `CREATE ${name}`,
      method: "POST",
      path: createPath,
      expected: 400,
      body: makeValidBook(id),
      tags: ["CREATE_FAIL", ...tags]
    });
  }

  // ---- Database fields and operators are refused too ----
  await test({
    id: nextId(),
    name: "CREATE with _id",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()}`), _id: "64b000000000000000000001" },
    tags: ["CREATE_FAIL", "UNKNOWN_CREATE"]
  });
  await test({
    id: nextId(),
    name: "UPDATE with $set",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), $set: { id: "b999" } },
    tags: ["UPDATE_FAIL", "UNKNOWN_UPDATE"]
  });

  // ---- Update a book that does not exist ----
  await test({
    id: nextId(),
    name: "UPDATE book not found",
    method: "PUT",
    path: updatePath("b0"),
    expected: 404,
    body: makeValidUpdate(),
    tags: ["UPDATE_FAIL"]
  });

  // ---- Values exactly on the limits are accepted ----
  await test({
    id: nextId(),
    name: "UPDATE all fields at minimum",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 200,
    body: { title: "a", author: "ab", year: 1450, genre: "Other", summary: "a".repeat(10), price: "0.01" },
    tags: ["BOUNDARY"]
  });
  await test({
    id: nextId(),
    name: "UPDATE all fields at maximum",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 200,
    body: {
      title: "a".repeat(200), author: "a".repeat(100), year: nextYear - 1,
      genre: "Other", summary: "a".repeat(1000), price: "1000"
    },
    tags: ["BOUNDARY"]
  });

  // ---- Valid update ----
  await test({
    id: nextId(),
    name: "Valid update",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 200,
    body: makeValidUpdate(),
    tags: []
  });

  const pass = logSummary();
  logCoverage();

  process.exit(pass ? 0 : 1);
}

run().catch(err => {
  console.error("ERROR", err);
  process.exit(2);
});
