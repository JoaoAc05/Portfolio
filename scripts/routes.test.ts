import test from "node:test";
import assert from "node:assert/strict";
import {
  routePath,
  parseRoute,
  normalizeBase,
  withBase,
} from "../client/src/routes.ts";
test("localized routes and project detail", () => {
  assert.equal(
    routePath({ locale: "en", kind: "project", id: "orcontec" }),
    "/en/projects/orcontec/"
  );
  assert.equal(
    routePath({ locale: "pt", kind: "article", id: "art-001" }),
    "/pt/artigos/art-001/"
  );
  assert.deepEqual(parseRoute("/pt/artigos/art-001/"), {
    locale: "pt",
    kind: "article",
    id: "art-001",
  });
});
test("custom domain and repo path", () => {
  assert.equal(normalizeBase("/"), "/");
  assert.equal(normalizeBase("Portfolio"), "/Portfolio/");
  assert.equal(
    withBase("/en/projects/", "/Portfolio/"),
    "/Portfolio/en/projects/"
  );
  assert.deepEqual(
    parseRoute("/Portfolio/en/projects/orcontec/", "/Portfolio/"),
    { locale: "en", kind: "project", id: "orcontec" }
  );
});
test("legacy route and unknown path", () => {
  assert.deepEqual(parseRoute("/projetos/proj-001"), {
    locale: "pt",
    kind: "project",
    id: "proj-001",
  });
  assert.equal(parseRoute("/en/unknown/").kind, "notfound");
  assert.equal(parseRoute("/").locale, "en");
});
