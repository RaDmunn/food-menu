import dotenv from "dotenv";
import mongoose from "mongoose";
import { existsSync } from "node:fs";
import path from "node:path";
import { venues } from "./demo-content.mjs";

dotenv.config({ path: ".env.local", quiet: true });
if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is missing from .env.local");

// Validate every image reference before any database writes.
const usedImages = new Set();
function validateImage(image) {
  if (usedImages.has(image)) throw new Error(`Image is reused in demo data: ${image}`);
  if (!existsSync(path.join(process.cwd(), "public", image.slice(1)))) throw new Error(`Missing demo image: ${image}`);
  usedImages.add(image);
}
for (const venue of venues) {
  venue.images.forEach(validateImage);
  for (const entry of venue.menus) {
    validateImage(entry.coverImage);
    for (const section of entry.sections) {
      for (const category of section.categories) {
        for (const item of category.items) item.images.forEach(validateImage);
      }
    }
  }
}

await mongoose.connect(process.env.MONGODB_URI);
try {
  const db = mongoose.connection.db;
  const refresh = process.argv.includes("--refresh");
  const emailArg = process.argv.find((arg) => arg.startsWith("--owner="))?.slice(8);
  const owners = await db.collection("users").find(emailArg ? { role: "RESTAURANT_OWNER", email: emailArg } : { role: "RESTAURANT_OWNER" }).toArray();
  if (owners.length !== 1) throw new Error("Specify exactly one existing owner with --owner=email@example.com");
  const owner = owners[0]._id;
  const now = new Date();
  const plans = [];

  // Resolve existing documents and legacy demo slugs before writing. Refresh
  // migrates the original test restaurant/menu in place and preserves their IDs.
  for (const venue of venues) {
    const { menus, oldSlug, ...venueFields } = venue;
    const acceptedSlugs = oldSlug ? [venue.slug, oldSlug] : [venue.slug];
    const matches = await db.collection("restaurants").find({ slug: { $in: acceptedSlugs } }, { projection: { _id: 1, slug: 1, owner: 1 } }).toArray();
    if (matches.length > 1 || matches.some((item) => String(item.owner) !== String(owner))) {
      throw new Error(`Restaurant slug conflict: ${venue.slug}`);
    }
    const existing = matches[0];
    if (existing && existing.slug !== venue.slug && !refresh) {
      console.log(`Skipping legacy restaurant ${existing.slug}; use --refresh to migrate it.`);
      continue;
    }
    const restaurantId = existing?._id ?? new mongoose.Types.ObjectId();
    const restaurant = { ...venueFields, owner, status: "active", updatedAt: now };
    const menuPlans = [];
    for (const entry of menus) {
      const { oldSlug: previousSlug, ...menuFields } = entry;
      const acceptedMenuSlugs = previousSlug ? [entry.slug, previousSlug] : [entry.slug];
      const menuMatches = await db.collection("menus").find({ restaurant: restaurantId, slug: { $in: acceptedMenuSlugs } }, { projection: { _id: 1 } }).toArray();
      if (menuMatches.length > 1) throw new Error(`Menu slug conflict: ${entry.slug}`);
      menuPlans.push({
        id: menuMatches[0]?._id ?? new mongoose.Types.ObjectId(),
        fields: { ...menuFields, restaurant: restaurantId, currency: "EUR", isActive: true, lastUpdated: now, updatedAt: now },
      });
    }
    plans.push({ id: restaurantId, fields: restaurant, menus: menuPlans });
  }

  let createdRestaurants = 0;
  let createdMenus = 0;
  const update = (fields) => refresh
    ? { $set: fields, $setOnInsert: { createdAt: now } }
    : { $setOnInsert: { ...fields, createdAt: now } };
  for (const plan of plans) {
    const result = await db.collection("restaurants").updateOne({ _id: plan.id, owner }, update(plan.fields), { upsert: true });
    createdRestaurants += result.upsertedCount;
    await db.collection("users").updateOne({ _id: owner }, { $addToSet: { restaurants: plan.id } });
    for (const entry of plan.menus) {
      const updated = await db.collection("menus").updateOne({ _id: entry.id, restaurant: plan.id }, update(entry.fields), { upsert: true });
      createdMenus += updated.upsertedCount;
    }
  }
  console.log(`Demo data ready: ${createdRestaurants} restaurants and ${createdMenus} menus created${refresh ? " or refreshed" : ""}; ${usedImages.size} distinct image references.`);
} finally { await mongoose.disconnect(); }
