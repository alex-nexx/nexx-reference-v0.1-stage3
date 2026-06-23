// One-off generator: parse the sample-data HTML mockups and emit a typed
// data module at src/lib/horeca.ts. Run: node scripts/gen-horeca.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SAMPLE = resolve(root, "docs/sample data");

// Slice a balanced [...]/{...} literal starting at `const NAME = `.
function sliceLiteral(src, decl) {
  const start = src.indexOf(decl);
  if (start < 0) throw new Error(`not found: ${decl}`);
  // first `[` or `{` at/after the declaration is the literal's opener
  const ab = src.indexOf("[", start);
  const cb = src.indexOf("{", start);
  let i = ab >= 0 && (cb < 0 || ab < cb) ? ab : cb;
  const open = src[i];
  const close = open === "[" ? "]" : "}";
  let depth = 0, inStr = null;
  for (let j = i; j < src.length; j++) {
    const ch = src[j], prev = src[j - 1];
    if (inStr) { if (ch === inStr && prev !== "\\") inStr = null; continue; }
    if (ch === "'" || ch === '"' || ch === "`") { inStr = ch; continue; }
    if (ch === open) depth++;
    else if (ch === close) { depth--; if (depth === 0) return src.slice(i, j + 1); }
  }
  throw new Error(`unbalanced literal for ${decl}`);
}

const supHtml = readFileSync(resolve(SAMPLE, "nexx_horeca_suppliers_v0.1.html"), "utf8");
const catHtml = readFileSync(resolve(SAMPLE, "nexx_horeca_categories_v0.1.html"), "utf8");

// eslint-disable-next-line no-eval
const SUPPLIERS = eval("(" + sliceLiteral(supHtml, "const SUPPLIERS = [") + ")");
// eslint-disable-next-line no-eval
const TREE = eval("(" + sliceLiteral(catHtml, "const TREE = [") + ")");

const j = (v) => JSON.stringify(v);

const out = `// AUTO-GENERATED from docs/sample data/*.html by scripts/gen-horeca.mjs.
// Real HoReCa reference data: Latvian suppliers + the category tree.
// Regenerate after editing the source mockups; do not hand-edit.

export type Lang = "lv" | "en" | "ru";
export type Localized = Record<Lang, string>;

export type Supplier = {
  slug: string;
  name: string;
  regNumber: string | null;
  legalAddress: string | null;
  legalPostal: string | null;
  legalCity: string | null;
  website: string | null;
  publicPhone: string | null;
  publicEmail: string | null;
  tier: 1 | 2 | 3;
  wave: 1 | 2;
  verified: boolean;
  categories: string[]; // group slugs
  edi: string[];
  erp: string | null;
  notes: string;
};

export type Subgroup = { slug: string; name: Localized; suppliers: string[] };
export type CategoryGroup = { slug: string; icon: string; name: Localized; subgroups: Subgroup[] };

export const SUPPLIERS: Supplier[] = ${j(
  SUPPLIERS.map((s) => ({
    slug: s.slug,
    name: s.name,
    regNumber: s.reg_number ?? null,
    legalAddress: s.legal_address ?? null,
    legalPostal: s.legal_postal ?? null,
    legalCity: s.legal_city ?? null,
    website: s.website ?? null,
    publicPhone: s.public_phone ?? null,
    publicEmail: s.public_email ?? null,
    tier: s.tier,
    wave: s.wave,
    verified: !!s.verified,
    categories: s.categories ?? [],
    edi: s.edi ?? [],
    erp: s.erp ?? null,
    notes: s.notes ?? "",
  }))
)};

export const CATEGORY_TREE: CategoryGroup[] = ${j(
  TREE.map((g) => ({
    slug: g.slug,
    icon: g.icon,
    name: g.name,
    subgroups: g.subgroups.map((s) => ({ slug: s.slug, name: s.name, suppliers: s.suppliers ?? [] })),
  }))
)};

// ---- lookups & helpers ----
export const SUPPLIERS_BY_SLUG: Record<string, Supplier> = Object.fromEntries(
  SUPPLIERS.map((s) => [s.slug, s])
);
export const GROUP_BY_SLUG: Record<string, CategoryGroup> = Object.fromEntries(
  CATEGORY_TREE.map((g) => [g.slug, g])
);

export const catName = (n: Localized, lang: Lang = "ru") => n[lang];

export const suppliersForSubgroup = (slugs: string[]): Supplier[] =>
  slugs.map((s) => SUPPLIERS_BY_SLUG[s]).filter(Boolean);

export const suppliersForGroup = (groupSlug: string): Supplier[] =>
  SUPPLIERS.filter((s) => s.categories.includes(groupSlug));

// Unique supplier count reachable from a group via its subgroups.
export const groupSupplierCount = (g: CategoryGroup): number => {
  const set = new Set<string>();
  for (const sub of g.subgroups) for (const s of sub.suppliers) set.add(s);
  return set.size;
};
`;

mkdirSync(resolve(root, "src/lib"), { recursive: true });
writeFileSync(resolve(root, "src/lib/horeca.ts"), out);
console.log(
  `Wrote src/lib/horeca.ts — ${SUPPLIERS.length} suppliers, ${TREE.length} groups, ` +
    `${TREE.reduce((n, g) => n + g.subgroups.length, 0)} subgroups.`
);
