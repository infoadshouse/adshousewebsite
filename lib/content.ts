import mongoose from "mongoose";
import { evidenceForSlug, parseComparisons } from "@/lib/case-study-evidence";
import {
  caseStudies as staticCaseStudies,
  insights as staticInsights,
  publicYear,
  testimonials as staticTestimonials,
  type CaseStudy,
  type Insight,
  type Testimonial,
} from "@/lib/data";
import { slugify } from "@/lib/marketplace/constants";
import { tryConnectDb } from "@/lib/db";
import { localImageFromUnsplash } from "@/lib/unsplash";
import { CaseStudy as CaseStudyModel } from "@/models/CaseStudy";
import { Insight as InsightModel } from "@/models/Insight";
import { Testimonial as TestimonialModel } from "@/models/Testimonial";

const refreshedStockImages = new Set([
  "/images/about-team.png",
  "/images/service-performance.png",
  "/images/service-web.png",
  "/images/insight-seo.png",
  "/images/insight-brand.png",
  "/images/insight-performance.png",
  "/images/work-fintech.png",
]);

function asInsight(doc: Record<string, unknown>): Insight & { id?: string; published?: boolean } {
  const slug = String(doc.slug ?? "");
  const storedImage = String(doc.image || "");
  const staticImage = staticInsights.find((item) => item.slug === slug)?.image;
  const image = localImageFromUnsplash(
    !storedImage || refreshedStockImages.has(storedImage)
      ? staticImage || "/images/insight-seo.jpg"
      : storedImage,
  );

  return {
    id: String(doc._id ?? ""),
    slug,
    title: String(doc.title ?? ""),
    excerpt: String(doc.excerpt ?? ""),
    seoDescription: String(doc.seoDescription ?? ""),
    date: String(doc.date ?? ""),
    readTime: String(doc.readTime ?? "5 min"),
    category: String(doc.category ?? "Insights"),
    image,
    content: Array.isArray(doc.content) ? doc.content.map(String) : [],
    published: doc.published !== false,
  };
}

function asCaseStudy(doc: Record<string, unknown>): CaseStudy & { id?: string; published?: boolean } {
  const stats = Array.isArray(doc.stats)
    ? doc.stats.map((item) => {
        const row = item as { label?: string; value?: string };
        return { label: String(row.label ?? ""), value: String(row.value ?? "") };
      })
    : [];
  const slug = String(doc.slug ?? "");
  const fallback = evidenceForSlug(slug);
  const storedComparisons = parseComparisons(doc.comparisons);
  return {
    id: String(doc._id ?? ""),
    slug,
    client: String(doc.client ?? ""),
    industry: String(doc.industry ?? ""),
    location: String(doc.location ?? ""),
    title: String(doc.title ?? ""),
    challenge: String(doc.challenge ?? ""),
    solution: String(doc.solution ?? ""),
    result: String(doc.result ?? ""),
    metric: String(doc.metric ?? ""),
    metricLabel: String(doc.metricLabel ?? ""),
    image: localImageFromUnsplash(String(doc.image || "/images/work-fashion.jpg")),
    year: publicYear(doc.year),
    services: Array.isArray(doc.services) ? doc.services.map(String) : [],
    stats,
    story: Array.isArray(doc.story) ? doc.story.map(String) : [],
    period: String(doc.period || fallback.period),
    periodLabel: String(doc.periodLabel || fallback.periodLabel),
    campaignContext: String(doc.campaignContext || fallback.campaignContext),
    baseline: String(doc.baseline || fallback.baseline),
    measurement: String(doc.measurement || fallback.measurement),
    comparisons: storedComparisons.length ? storedComparisons : fallback.comparisons,
    published: doc.published !== false,
  };
}

function asTestimonial(doc: Record<string, unknown>): Testimonial & {
  id?: string;
  published?: boolean;
  sortOrder?: number;
} {
  return {
    id: String(doc._id ?? ""),
    name: String(doc.name ?? ""),
    role: String(doc.role ?? ""),
    company: String(doc.company ?? ""),
    location: String(doc.location ?? ""),
    quote: String(doc.quote ?? ""),
    result: String(doc.result ?? ""),
    year: publicYear(doc.year),
    image: localImageFromUnsplash(String(doc.image || "/images/testimonial-kirti.jpg")),
    published: doc.published !== false,
    sortOrder: Number(doc.sortOrder ?? 0),
  };
}

function isDuplicateKeyError(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && (error as { code?: number }).code === 11000;
}

const seedLocks = new Map<string, Promise<void>>();

function runSeed(key: string, fn: () => Promise<void>) {
  const pending = seedLocks.get(key) ?? Promise.resolve();
  const next = pending.then(fn, fn);
  seedLocks.set(key, next);
  return next;
}

async function insertIfEmpty(count: () => Promise<number>, insert: () => Promise<unknown>) {
  if ((await count()) > 0) return;
  try {
    await insert();
  } catch (error) {
    if (!isDuplicateKeyError(error)) throw error;
  }
}

async function seedInsightsIfEmpty() {
  await runSeed("insights", () =>
    insertIfEmpty(
      () => InsightModel.countDocuments(),
      () => InsightModel.insertMany(staticInsights.map((item) => ({ ...item, published: true })), { ordered: false }),
    ),
  );
}

async function backfillCaseStudyEvidence() {
  for (const item of staticCaseStudies) {
    await CaseStudyModel.updateOne(
      {
        slug: item.slug,
        $or: [{ period: { $exists: false } }, { period: "" }, { period: null }],
      },
      {
        $set: {
          period: item.period,
          periodLabel: item.periodLabel,
          campaignContext: item.campaignContext,
          baseline: item.baseline,
          measurement: item.measurement,
          comparisons: item.comparisons,
        },
      },
    );
    await CaseStudyModel.updateOne(
      {
        slug: item.slug,
        $or: [{ periodLabel: { $exists: false } }, { periodLabel: "" }, { periodLabel: null }],
      },
      { $set: { periodLabel: item.periodLabel } },
    );
  }
}

async function seedCaseStudiesIfEmpty() {
  await runSeed("work", async () => {
    await insertIfEmpty(
      () => CaseStudyModel.countDocuments(),
      () =>
        CaseStudyModel.insertMany(
          staticCaseStudies.map((item) => ({ ...item, year: publicYear(item.year), published: true })),
          { ordered: false },
        ),
    );
    await CaseStudyModel.updateMany(
      { $or: [{ year: { $exists: false } }, { year: "" }, { year: { $lt: "2026" } }] },
      { $set: { year: "2026" } },
    );
    await backfillCaseStudyEvidence();
  });
}

async function seedTestimonialsIfEmpty() {
  await runSeed("testimonials", async () => {
    await insertIfEmpty(
      () => TestimonialModel.countDocuments(),
      () =>
        TestimonialModel.insertMany(
          staticTestimonials.map((item, index) => ({
            ...item,
            year: publicYear(item.year),
            published: true,
            sortOrder: index,
          })),
          { ordered: false },
        ),
    );

    const latestCount = await TestimonialModel.countDocuments();
    if (latestCount <= staticTestimonials.length) return;

    const dupes = await TestimonialModel.aggregate<{ ids: mongoose.Types.ObjectId[] }>([
      { $sort: { createdAt: 1 } },
      {
        $group: {
          _id: { name: "$name", company: "$company" },
          ids: { $push: "$_id" },
          n: { $sum: 1 },
        },
      },
      { $match: { n: { $gt: 1 } } },
    ]);
    const extra = dupes.flatMap((group) => group.ids.slice(1));
    if (extra.length) await TestimonialModel.deleteMany({ _id: { $in: extra } });
    await TestimonialModel.updateMany(
      { $or: [{ year: { $exists: false } }, { year: "" }, { year: { $lt: "2026" } }] },
      { $set: { year: "2026" } },
    );
  });
}

export async function listInsights(options: { includeDrafts?: boolean } = {}): Promise<(Insight & { id?: string; published?: boolean })[]> {
  if (!(await tryConnectDb())) return staticInsights;
  await seedInsightsIfEmpty();
  const filter = options.includeDrafts ? {} : { published: true };
  const docs = await InsightModel.find(filter).sort({ date: -1 }).lean();
  return docs.map((doc) => asInsight(doc as Record<string, unknown>));
}

export async function getInsightBySlug(slug: string) {
  if (!(await tryConnectDb())) return staticInsights.find((item) => item.slug === slug) ?? null;
  await seedInsightsIfEmpty();
  const doc = await InsightModel.findOne({ slug, published: true }).lean();
  return doc ? asInsight(doc as Record<string, unknown>) : null;
}

export async function getInsightById(id: string) {
  if (!(await tryConnectDb())) return null;
  const doc = await InsightModel.findById(id).lean();
  return doc ? asInsight(doc as Record<string, unknown>) : null;
}

export async function listCaseStudies(options: { includeDrafts?: boolean } = {}): Promise<(CaseStudy & { id?: string; published?: boolean })[]> {
  if (!(await tryConnectDb())) return staticCaseStudies.map((item) => ({ ...item, year: publicYear(item.year) }));
  await seedCaseStudiesIfEmpty();
  const filter = options.includeDrafts ? {} : { published: true };
  const docs = await CaseStudyModel.find(filter).sort({ createdAt: -1 }).lean();
  return docs.map((doc) => asCaseStudy(doc as Record<string, unknown>));
}

export async function getCaseStudyBySlug(slug: string) {
  if (!(await tryConnectDb())) {
    const item = staticCaseStudies.find((entry) => entry.slug === slug);
    return item ? { ...item, year: publicYear(item.year) } : null;
  }
  await seedCaseStudiesIfEmpty();
  const doc = await CaseStudyModel.findOne({ slug, published: true }).lean();
  return doc ? asCaseStudy(doc as Record<string, unknown>) : null;
}

export async function getCaseStudyById(id: string) {
  if (!(await tryConnectDb())) return null;
  const doc = await CaseStudyModel.findById(id).lean();
  return doc ? asCaseStudy(doc as Record<string, unknown>) : null;
}

export async function listTestimonials(options: { includeDrafts?: boolean } = {}): Promise<(Testimonial & { id?: string; published?: boolean; sortOrder?: number })[]> {
  if (!(await tryConnectDb())) return staticTestimonials.map((item) => ({ ...item, year: publicYear(item.year) }));
  await seedTestimonialsIfEmpty();
  const filter = options.includeDrafts ? {} : { published: true };
  const docs = await TestimonialModel.find(filter).sort({ sortOrder: 1, createdAt: 1 }).lean();
  return docs.map((doc) => asTestimonial(doc as Record<string, unknown>));
}

export async function getTestimonialById(id: string) {
  if (!(await tryConnectDb())) return null;
  const doc = await TestimonialModel.findById(id).lean();
  return doc ? asTestimonial(doc as Record<string, unknown>) : null;
}

export function paragraphsFromText(value: string) {
  return value
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

export function textFromParagraphs(value: string[]) {
  return value.join("\n\n");
}

export function estimateReadTime(paragraphs: string[]) {
  const words = paragraphs.join(" ").split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 220))} min`;
}

export async function uniqueContentSlug(
  Model: { exists: (filter: object) => Promise<unknown> },
  base: string,
  exceptId?: string,
) {
  const root = slugify(base) || "item";
  let candidate = root;
  let i = 0;
  const except =
    exceptId && mongoose.Types.ObjectId.isValid(exceptId)
      ? { _id: { $ne: new mongoose.Types.ObjectId(exceptId) } }
      : {};
  while (await Model.exists({ slug: candidate, ...except })) {
    i += 1;
    candidate = `${root}-${i}`;
  }
  return candidate;
}
