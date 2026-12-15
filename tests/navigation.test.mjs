import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const require = createRequire(import.meta.url);
const source = readFileSync(new URL("../src/components/layout/header.tsx", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
});

// Render the shared header without a running router or database.
function renderHeader(user, variant) {
  const mocks = {
    "@tanstack/react-router": {
      Link: ({ to, children }) => createElement("a", { href: to }, children),
      useRouter: () => ({}),
    },
    "../../hooks/use-auth": { useAuth: () => user },
    "../../server/functions/auth": {},
    "../../lib/utils": { cn: (...values) => values.filter(Boolean).join(" ") },
  };
  const exports = {};
  new Function("exports", "require", outputText)(exports, id => mocks[id] ?? require(id));
  return renderToStaticMarkup(createElement(exports.Header, { variant }));
}

for (const variant of ["transparent", "default"]) {
  for (const role of [null, "guest", "admin"]) {
    test(variant + " header for " + (role ?? "visitors"), () => {
      const html = renderHeader(role && { role, name: "Test" }, variant);
      assert.match(html, /JZ Vacation Stays/);
      assert.doesNotMatch(html, /auth\/login|log in/i);
      for (const control of ['href="/admin"', 'href="/account"', "Log out"]) {
        assert.equal(html.includes(control), role === "admin");
      }
    });
  }
}
