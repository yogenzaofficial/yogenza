// Copies the recorded-course catalogue from hariomonlineyogaclasses.com's database (READ ONLY) into Yogenza.
// Usage:  node C:/hariom-online-app/scripts/export-catalog.mjs C:/hariom-online-lms/hariom_online_lms_app-main/.env.local
// It reads MONGODB_URI from that env file (never printed), takes the PUBLISHED courses and writes:
//   src/catalog.json         for the Worker: lesson ids + S3 keys (filePath). The bucket is private and served only through
//                            CloudFront signed URLs (same as the old site), so a key on its own opens nothing.
//   public/app/catalog.json  for the app: the same without any S3 key.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const envFile = process.argv[2];
if (!envFile) { console.error("Pass the path of the old site's .env.local"); process.exit(1); }
const env = {};
for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
  const m = /^([A-Z0-9_]+)=(.*)$/.exec(line);
  if (m) env[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
}
const lmsDir = path.dirname(envFile);
const { MongoClient } = createRequire(path.join(lmsDir, "package.json"))("mongodb");
const client = new MongoClient(env.MONGODB_URI, { readPreference: "secondaryPreferred" });
await client.connect();
const db = client.db("hariom_lms"); // the old site's lib/db.ts connects with dbName "hariom_lms" (not the URI's default)
const teacherNames = {};
for (const t of await db.collection("teachers").find({}, { projection: { name: 1 } }).toArray()) teacherNames[String(t._id)] = t.name;
const courses = await db.collection("courses").find({ isPublished: true }).sort({ order: 1, createdAt: 1 }).toArray();
await client.close();

const byOrder = (a, b) => (a.order || 0) - (b.order || 0);
const server = [], pub = [];
for (const c of courses) {
  const base = {
    slug: c.slug, title: c.title, subtitle: c.subtitle || "", category: c.category || "yttc", level: c.level || "",
    durationLabel: c.durationLabel || "", priceUSD: c.priceUSD || 0, compareAtPriceUSD: c.compareAtPriceUSD || null,
    features: c.features || [], instructor: (c.instructor && c.instructor.name) || "",
    teachers: (c.teachers || []).map((t) => ({ name: teacherNames[String(t.teacherId)] || "", topic: t.topic || "" })),
  };
  const mods = [...(c.modules || [])].sort(byOrder).map((m) => ({
    title: m.title,
    lessons: [...(m.lessons || [])].sort(byOrder).map((l) => ({ id: String(l._id), title: l.title, sec: l.durationSec || 0, preview: !!l.isFreePreview, hasVideo: !!l.filePath, filePath: l.filePath || "" })),
  }));
  server.push({ ...base, modules: mods.map((m) => ({ title: m.title, lessons: m.lessons.map(({ id, preview, filePath }) => ({ id, preview, filePath })) })) });
  pub.push({ ...base, modules: mods.map((m) => ({ title: m.title, lessons: m.lessons.map(({ filePath, ...l }) => l) })) });
}
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const at = new Date().toISOString();
fs.writeFileSync(path.join(root, "src", "catalog.json"), JSON.stringify({ at, courses: server }));
fs.writeFileSync(path.join(root, "public", "app", "catalog.json"), JSON.stringify({ at, courses: pub }));
console.log(`${pub.length} published courses:`);
for (const c of pub) {
  const ls = c.modules.flatMap((m) => m.lessons);
  console.log(` - ${c.title} [${c.slug}] $${c.priceUSD} · ${c.modules.length} modules · ${ls.length} lessons · ${ls.filter((l) => l.hasVideo).length} with video · ${ls.filter((l) => l.preview).length} free previews · teachers: ${c.teachers.map((t) => t.name).join(", ") || c.instructor}`);
}
