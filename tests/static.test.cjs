const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
test("all pages use existing local classic scripts and stylesheet without build", () => {
  for (const page of [
    "index",
    "products",
    "product",
    "publish",
    "rfq",
    "my-rfq",
    "inbox",
    "supplier",
    "buyer-auth",
    "supplier-auth",
    "company",
  ]) {
    const html = fs.readFileSync(page + ".html", "utf8");
    assert.match(html, /name="viewport"/);
    assert.doesNotMatch(html, /type="module"/);
    for (const [, path] of html.matchAll(
      /(?:src|href)="((?:js|mock|assets)\/[^"?]+)(?:\?[^"\s]*)?"/g,
    ))
      assert.ok(fs.existsSync(path), page + ": " + path);
  }
});
test("seed JS equals JSON references and contains the expected catalog", () => {
  const c = { window: {} };
  vm.createContext(c);
  vm.runInContext(fs.readFileSync("mock/data.js", "utf8"), c);
  const d = JSON.parse(JSON.stringify(c.window.MarineData));
  assert.deepEqual(
    d.products,
    JSON.parse(fs.readFileSync("mock/products.json")),
  );
  assert.deepEqual(
    d.categories,
    JSON.parse(fs.readFileSync("mock/categories.json")),
  );
  assert.deepEqual(
    d.products.filter((p) => p.category_id === "boats"),
    JSON.parse(fs.readFileSync("mock/yacht-products.json")),
  );
  assert.equal(d.products.length, 57);
  for (const cat of d.categories) {
    assert.equal(
      d.products.filter((p) => p.category_id === cat.id).length,
      cat.id === "boats" ? 45 : 4,
    );
    assert.ok(cat.subcategories.length);
    for (const f of cat.fields) assert.ok(f.label.zh && f.label.en);
  }
  for (const p of d.products)
    for (const file of p.media) assert.ok(fs.existsSync(file));
});
test("brochure boats stay quote-only and preserve missing source facts", () => {
  const c = { window: {} };
  vm.createContext(c);
  vm.runInContext(fs.readFileSync("mock/data.js", "utf8"), c);
  const boats = JSON.parse(
    JSON.stringify(c.window.MarineData.products),
  ).filter((p) => p.category_id === "boats");
  assert.equal(boats.length, 45);
  for (const p of boats) {
    assert.equal(p.trade, undefined, p.id);
    assert.deepEqual(p.certifications, [], p.id);
    assert.equal(p.supplier.verified, null, p.id);
    assert.ok(p.parameters.specs.length >= 2, p.id);
    assert.ok(p.media.every((file) => file.startsWith("assets/media/yachts/")));
  }
  assert.equal(boats.find((p) => p.id === "ow-53").parameters.speed, null);
  assert.equal(
    boats.find((p) => p.id === "haifa-dz1600-45").parameters.power,
    null,
  );
  assert.equal(
    boats.find((p) => p.id === "poseidon-customs").parameters.length,
    null,
  );
  assert.equal(
    boats.find((p) => p.id === "gospel-house-boat").parameters.length,
    null,
  );
});
test("every boat gallery keeps the complete set of brochure images", () => {
  const c = { window: {} };
  vm.createContext(c);
  vm.runInContext(fs.readFileSync("mock/data.js", "utf8"), c);
  const boats = JSON.parse(
    JSON.stringify(c.window.MarineData.products),
  ).filter((p) => p.category_id === "boats");
  const expected = {
    "ow-s60": 54,
    "ow-x62": 16,
    "ow-53": 16,
    "haifa-w230": 3,
    "haifa-w300": 3,
    "haifa-w340a": 3,
    "haifa-w370": 3,
    "haifa-w420b": 3,
    "haifa-w420e-io": 3,
    "haifa-w420e-ob": 3,
    "haifa-w450d": 3,
    "haifa-dz1600-45": 3,
    "haifa-dz1600-405": 3,
    "haifa-dz2100": 3,
    "haifa-dz2400": 3,
    "gospel-easy-craft-625": 7,
    "gospel-easy-craft-750": 6,
    "gospel-easy-craft-900": 10,
    "gospel-profisher-625": 7,
    "gospel-profisher-750": 5,
    "gospel-center-cabin-625": 8,
    "gospel-center-cabin-750": 8,
    "gospel-center-cabin-1100": 7,
    "gospel-cuddy-cabin": 9,
    "gospel-lifestyle-900": 12,
    "gospel-lifestyle-1100": 10,
    "gospel-catamaran-790": 5,
    "gospel-catamaran-880": 4,
    "gospel-landing-craft-790": 5,
    "gospel-landing-craft-1000": 3,
    "gospel-landing-craft-1100": 6,
    "gospel-pontoon-580": 2,
    "gospel-pontoon-700": 3,
    "gospel-house-boat": 6,
    "poseidon-fishing": 5,
    "poseidon-pontoon": 4,
    "poseidon-house": 4,
    "poseidon-passenger": 4,
    "poseidon-fire-rescue": 2,
    "poseidon-border-patrol": 4,
    "poseidon-maritime-enforcement": 2,
    "poseidon-customs": 4,
    "poseidon-fisheries": 2,
    "poseidon-landing-craft": 2,
    "poseidon-wind-om": 2,
  };
  for (const p of boats) {
    assert.equal(p.media.length, expected[p.id], p.id);
    assert.equal(new Set(p.media).size, expected[p.id], p.id);
    for (const file of p.media) assert.ok(fs.existsSync(file), file);
  }
});
test("boat introductions retain source copy and use idiomatic bilingual prose", () => {
  const boats = JSON.parse(
    fs.readFileSync("mock/yacht-products.json", "utf8"),
  );
  const byId = Object.fromEntries(boats.map((p) => [p.id, p]));
  const s60 = byId["ow-s60"].i18n;
  assert.equal(s60.en.description.split("\n\n").length, 5);
  assert.ok(s60.en.description.includes("Crafted to perfection"));
  assert.ok(s60.en.description.includes("unrivaled comfort and sophistication"));
  assert.ok(s60.zh.description.includes("动力双体游艇"));
  assert.ok(s60.zh.description.includes("主卧舱"));
  assert.ok(s60.zh.description.includes("沙龙区"));
  const x62 = byId["ow-x62"].i18n;
  assert.ok(x62.en.description.includes("nothing short of extraordinary"));
  assert.ok(x62.en.description.includes("effortlessly glides through the waters"));
  assert.ok(x62.zh.description.includes("非同凡响"));
  assert.ok(x62.zh.description.includes("操控表现"));
  const ow53 = byId["ow-53"].i18n;
  assert.ok(ow53.en.description.includes("ensures an unforgettable experience"));
  assert.ok(ow53.zh.description.includes("尽兴而归"));
  assert.ok(ow53.zh.description.includes("单台功率 440 马力"));
  for (const p of boats.filter((x) => x.supplier.id === "haifa")) {
    assert.ok(p.i18n.en.description.includes("All-Round Pioneer"), p.id);
    assert.ok(p.i18n.zh.description.includes("近海作业的全能先锋"), p.id);
  }
  assert.ok(
    byId["gospel-easy-craft-625"].i18n.en.description.includes(
      "multi-purpose aluminum fishing boat",
    ),
  );
  assert.ok(
    byId["gospel-easy-craft-625"].i18n.zh.description.includes(
      "6.25 m",
    ),
  );
  assert.ok(
    byId["gospel-center-cabin-1100"].i18n.en.description.includes(
      "hull length exceeds the printed overall length",
    ),
  );
  assert.ok(
    byId["poseidon-customs"].i18n.zh.description.includes(
      "不使用演示值",
    ),
  );
});
test("Gospel and Poseidon brochure facts remain traceable and distinct", () => {
  const boats = JSON.parse(
    fs.readFileSync("mock/yacht-products.json", "utf8"),
  );
  const byId = Object.fromEntries(boats.map((p) => [p.id, p]));
  const gospel = boats.filter((p) => p.supplier.id === "gospel");
  const poseidon = boats.filter((p) => p.supplier.id === "poseidon");
  assert.equal(gospel.length, 19);
  assert.equal(poseidon.length, 11);
  assert.equal(gospel[0].supplier.products_count, 19);
  assert.equal(poseidon[0].supplier.products_count, 11);
  for (const p of [...gospel, ...poseidon]) {
    assert.equal(p.parameters.material, "Aluminum", p.id);
    assert.equal(p.parameters.power, null, p.id);
    assert.equal(p.trade, undefined, p.id);
  }
  assert.equal(byId["gospel-easy-craft-750"].parameters.length, 7.7);
  assert.equal(byId["gospel-catamaran-880"].parameters.length, 8.8);
  assert.equal(byId["gospel-center-cabin-1100"].parameters.length, 11);
  assert.equal(byId["poseidon-border-patrol"].parameters.speed, 60);
  assert.equal(byId["gospel-house-boat"].parameters.length, null);
  assert.equal(byId["gospel-house-boat"].parameters.speed, null);
});
test("all centralized UI dictionary entries have Chinese and English", () => {
  const c = { window: {} };
  vm.createContext(c);
  vm.runInContext(fs.readFileSync("js/i18n.js", "utf8"), c);
  for (const [key, pair] of Object.entries(c.window.MarineI18n)) {
    assert.equal(pair.length, 2, key);
    assert.ok(
      pair.every((v) => typeof v === "string" && v.length > 0),
      key,
    );
  }
});
