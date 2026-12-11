const { test } = require("node:test");
const assert = require("node:assert/strict");
const swaggerDocument = require("../swagger");

test("OpenAPI documents every active endpoint and method", () => {
  const expected = {
    "/": ["get"],
    "/health": ["get"],
    "/api-docs.json": ["get"],
    "/participants": ["get", "post"],
    "/participants/{id}": ["put", "delete"],
    "/likes": ["get"],
    "/likes/submit": ["post"],
    "/likes/deleteAll": ["delete"],
    "/likes/{id}": ["delete"],
    "/matches": ["get", "delete"],
    "/matches/generate": ["post"],
  };
  const methods = ["get", "post", "put", "patch", "delete"];
  const actual = Object.fromEntries(
    Object.entries(swaggerDocument.paths).map(([path, operations]) => [
      path,
      Object.keys(operations)
        .filter((method) => methods.includes(method))
        .sort(),
    ]),
  );
  for (const path of Object.keys(expected)) expected[path].sort();
  assert.deepEqual(actual, expected);
});
