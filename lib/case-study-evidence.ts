export type CaseStudyComparison = {
  metric: string;
  baseline: string;
  result: string;
};

export type CaseStudyEvidence = {
  period: string;
  periodLabel: string;
  campaignContext: string;
  baseline: string;
  measurement: string;
  comparisons: CaseStudyComparison[];
};

const unpublishedCount = "Starting absolute count was not published with this case study.";

export const caseStudyEvidence: Record<string, CaseStudyEvidence> = {
  "house-of-aari": {
    period: "90 days in 2026",
    periodLabel: "90 days · 2026",
    campaignContext:
      "House of Aari is an occasion-wear boutique in Rohtak. The published brief was festive stock, Instagram photos, and a half-empty Google Business Profile. Ads House rebuilt Maps, wrote collection pages for occasions that had inventory, ran search ads only on those lines, and moved booking to WhatsApp.",
    baseline:
      "Walk-ins were relatives, not buyers who had already chosen a collection. The Google Business Profile was half-empty. Price questions arrived as Instagram DMs rather than named appointments. " +
      unpublishedCount,
    measurement:
      "Primary result is store appointments over 90 days, compared as a multiple of the pre-engagement appointment rate (2.1x). Supporting figures are Maps calls (+48%) and paid ROAS (3.4x). Ads were paused when a colour was out of stock. The case study does not publish the raw appointment ledger.",
    comparisons: [
      {
        metric: "Store appointments",
        baseline: "Pre-engagement appointment rate. Absolute starting count not published.",
        result: "2.1x in 90 days",
      },
      {
        metric: "Maps calls",
        baseline: "Pre-engagement Maps call volume. Absolute starting count not published.",
        result: "+48%",
      },
      {
        metric: "Paid ROAS",
        baseline: "Pre-engagement paid ROAS not published.",
        result: "3.4x",
      },
    ],
  },
  "malik-dental-care": {
    period: "2026 engagement. A day-count window was not published.",
    periodLabel: "2026",
    campaignContext:
      "Malik Dental Care is a clinic in Sonipat. Patients arrived through word of mouth. Search listed three other clinics first. The old site hid fees and the treatment names parents type. Ads House published treatment pages and fee ranges, ran Google Ads around implants, braces, and kids' dentistry, and gave the front desk same-day WhatsApp forms. Ads paused on Sundays when the chair was closed.",
    baseline:
      "New patients arrived through neighbour referrals. Search visibility sat behind three other clinics. The site did not answer fee or treatment questions before the call. " +
      unpublishedCount,
    measurement:
      "Primary result is new-patient enquiries (+64%) against the pre-engagement enquiry rate. Supporting figures are Maps calls (+31%) and form-to-visit (41%). The comparison window in days was not published. The case study does not publish the clinic diary.",
    comparisons: [
      {
        metric: "New-patient enquiries",
        baseline: "Pre-engagement enquiry rate. Absolute starting count not published.",
        result: "+64%",
      },
      {
        metric: "Calls from Maps",
        baseline: "Pre-engagement Maps call volume. Absolute starting count not published.",
        result: "+31%",
      },
      {
        metric: "Form-to-visit",
        baseline: "Prior form-to-visit rate not published.",
        result: "41%",
      },
    ],
  },
  "grain-and-glow-kitchen": {
    period: "2026 engagement. A day-count window was not published.",
    periodLabel: "2026",
    campaignContext:
      "Grain & Glow Kitchen is a D2C pantry brand in Gurugram. Trial packs were selling and repeat was not. Broad Meta ads trained buyers to wait for 40% off. Ads House narrowed audiences, rebuilt the offer around a 7-day pantry trial, and sent first-time buyers a sequence aimed at a second jar without another coupon.",
    baseline:
      "Repeat purchase was weak. Discount days were the main conversion lever. Broad Meta audiences were buying trial packs and waiting for the next 40% off. Prior repeat rate, CAC, and discount-day counts were not published as absolute figures.",
    measurement:
      "Primary result is repeat order rate at 38% after the offer rebuild. Supporting figures are CAC (−22%) and discount days (−40%). Repeat rate is a share of orders, not a lift multiple. The case study does not publish order-level exports.",
    comparisons: [
      {
        metric: "Repeat order rate",
        baseline: "Prior repeat rate not published as an absolute figure.",
        result: "38%",
      },
      {
        metric: "CAC",
        baseline: "Pre-engagement CAC. Absolute starting figure not published.",
        result: "−22%",
      },
      {
        metric: "Discount days",
        baseline: "Pre-engagement discount-day count. Absolute starting figure not published.",
        result: "−40%",
      },
    ],
  },
  "yadav-buildtech": {
    period: "Monthly run-rate in 2026. A start and end date were not published.",
    periodLabel: "Monthly · 2026",
    campaignContext:
      "Yadav Buildtech sells housing projects in Faridabad. The website behaved like a PDF. Ads sent people to a home page with every tower at once, and sales still asked which project on every call. Ads House built one page per project, matched inventory to the site, and ran walk-in campaigns with a form the CRM opened. Spend followed towers that still had inventory.",
    baseline:
      "Leads arrived without a project name. The site did not separate towers. Sales treated site-visit volume as a guess. Prior monthly site-visit count, cost per visit, and form-quality score were not published.",
    measurement:
      "Primary result is about 41 qualified site visits a month from search and local ads. Supporting figures are cost per visit (−27%) and form quality (+35%). A qualified visit is a named lead with project and preferred time, not a brochure download. The case study does not publish the CRM export.",
    comparisons: [
      {
        metric: "Qualified site visits",
        baseline: "Prior monthly visit count not published.",
        result: "41 / month",
      },
      {
        metric: "Cost per visit",
        baseline: "Pre-engagement cost per visit. Absolute starting figure not published.",
        result: "−27%",
      },
      {
        metric: "Form quality",
        baseline: "Pre-engagement form-quality score not published.",
        result: "+35%",
      },
    ],
  },
  "brightpath-coaching": {
    period: "Peak exam window in 2026. Exact open and close dates were not published.",
    periodLabel: "Peak window · 2026",
    campaignContext:
      "BrightPath Coaching is a centre in Panipat. Parents search in a panic before boards and entrance exams. The centre was buying competitor keywords across Haryana and still missing the courses it actually runs. Ads House built a page per course, timed ads to board and entrance calendars, and used a counselling form that asked class and target exam up front. Ads ramped before forms opened and cooled when batches were full.",
    baseline:
      "Spend covered competitor keywords the centre did not need. Enquiries arrived without class or target exam. Prior form-fill count, show-up rate, and wasted-keyword share were not published as absolute figures.",
    measurement:
      "Primary result is counselling form fills up 72% in the peak window without doubling spend. Supporting figures are show-up rate (68%) and wasted keywords (−51%). The case study does not publish the counsellor calendar.",
    comparisons: [
      {
        metric: "Counselling form fills",
        baseline: "Pre-peak form-fill rate. Absolute starting count not published.",
        result: "+72% in the peak window",
      },
      {
        metric: "Show-up rate",
        baseline: "Prior show-up rate not published.",
        result: "68%",
      },
      {
        metric: "Wasted keywords",
        baseline: "Pre-engagement wasted-keyword share. Absolute starting figure not published.",
        result: "−51%",
      },
    ],
  },
  "oven-and-oak": {
    period: "2026 engagement. A day-count window was not published.",
    periodLabel: "2026",
    campaignContext:
      "Oven & Oak is a restaurant in Ghaziabad. Weekends swung between feast and empty. Influencer blasts filled the kitchen on the wrong night. Maps photos were dark and three years old. Ads House replaced the photography, published an offer calendar the kitchen could cook, and used Maps plus search. Creator posts ran only when the pass could take the load.",
    baseline:
      "Weekend covers depended on luck and one-off creator spikes. Maps photos did not match the current room or menu. Prior weekend cover counts, Maps photo views, and offer no-show rate were not published.",
    measurement:
      "Primary result is weekend covers up 29%. Supporting figures are Maps photo views (3.1x) and no-shows on offers (−18%). Covers are counted on weekend service, not weekday lunch. The case study does not publish the POS export.",
    comparisons: [
      {
        metric: "Weekend covers",
        baseline: "Pre-engagement weekend cover rate. Absolute starting count not published.",
        result: "+29%",
      },
      {
        metric: "Maps photo views",
        baseline: "Pre-engagement Maps photo views. Absolute starting count not published.",
        result: "3.1x",
      },
      {
        metric: "No-shows on offers",
        baseline: "Pre-engagement offer no-show rate. Absolute starting figure not published.",
        result: "−18%",
      },
    ],
  },
  "niva-botanics": {
    period: "Monthly comparison in 2026. Exact months were not published.",
    periodLabel: "Monthly · 2026",
    campaignContext:
      "Niva Botanics is a skincare D2C brand in Noida. Revenue existed because of discounts. Margin and repeat did not. The site led with a sale banner. Ads House rebuilt the brand story, ran proof-led ads, and made the product page explain the routine. Search carried high-intent buyers. Meta stopped leading with strikethrough prices. Coupons became a win-back, not the homepage.",
    baseline:
      "Full-price demand was weak. Discount days carried revenue. Repeat was not funding the next order. Prior monthly revenue, repeat rate, and discount-day counts were not published as absolute figures.",
    measurement:
      "Primary result is monthly revenue up 54% with fewer discount days. Supporting figures are repeat (+21%) and discount days (−36%). Revenue is the published commercial result for that engagement, not a forecast. The case study does not publish the store ledger.",
    comparisons: [
      {
        metric: "Monthly revenue",
        baseline: "Pre-engagement monthly revenue. Absolute starting figure not published.",
        result: "+54%",
      },
      {
        metric: "Repeat",
        baseline: "Pre-engagement repeat rate. Absolute starting figure not published.",
        result: "+21%",
      },
      {
        metric: "Discount days",
        baseline: "Pre-engagement discount-day count. Absolute starting figure not published.",
        result: "−36%",
      },
    ],
  },
  "hooda-autohaus": {
    period: "Monthly run-rate in 2026. A start and end date were not published.",
    periodLabel: "Monthly · 2026",
    campaignContext:
      "Hooda Autohaus is a car yard in Bahadurgarh. Buyers compare three yards. Listings were thin. The site was a phone number on a white page. Walk-ins asked for cars that had already sold. Ads House published live stock pages, ran service-camp ads, and used a form that captured model and timeline before the yard called back. Inventory was synced weekly.",
    baseline:
      "Enquiries arrived as 'price?' on WhatsApp. Ads and listings could show cars that had already sold. Prior monthly test-drive count, wrong-stock calls, and listing clicks were not published.",
    measurement:
      "Primary result is about 18 extra test-drives a month from search and listings. Supporting figures are wrong-stock calls (−44%) and listing clicks (+62%). A test-drive counts when the buyer named a model. The case study does not publish the yard diary.",
    comparisons: [
      {
        metric: "Test-drives",
        baseline: "Prior monthly test-drive count not published. Result is the extra volume after the work.",
        result: "+18 / month",
      },
      {
        metric: "Wrong-stock calls",
        baseline: "Pre-engagement wrong-stock call volume. Absolute starting count not published.",
        result: "−44%",
      },
      {
        metric: "Listing clicks",
        baseline: "Pre-engagement listing clicks. Absolute starting count not published.",
        result: "+62%",
      },
    ],
  },
  "papertrail-co": {
    period: "2026 engagement. A day-count window was not published.",
    periodLabel: "2026",
    campaignContext:
      "Papertrail Co. is a stationery D2C brand in Greater Noida. Collection pages crawled. Brand and catalogue campaigns sat in one messy ad set. Ads House split brand from catalogue, compressed images, and rebuilt collection filters so a teacher could find notebooks in two taps. Catalogue ads pointed at in-stock SKUs.",
    baseline:
      "Mobile shoppers bounced on slow collection grids. Brand and catalogue spend were mixed, so ROAS could not be read cleanly. Prior Meta ROAS, mobile bounce, and AOV were not published as absolute figures.",
    measurement:
      "Primary result is 3.8x blended Meta ROAS after the funnel stopped leaking. Supporting figures are mobile bounce (−24%) and AOV (+17%). Blended ROAS is Meta revenue divided by Meta spend for the published engagement. The case study does not publish the ads-manager export.",
    comparisons: [
      {
        metric: "Blended Meta ROAS",
        baseline: "Pre-engagement Meta ROAS not published.",
        result: "3.8x",
      },
      {
        metric: "Mobile bounce",
        baseline: "Pre-engagement mobile bounce rate. Absolute starting figure not published.",
        result: "−24%",
      },
      {
        metric: "Average order value",
        baseline: "Pre-engagement AOV. Absolute starting figure not published.",
        result: "+17%",
      },
    ],
  },
  "fitlane-studio": {
    period: "First month of local ads in 2026",
    periodLabel: "Month one · 2026",
    campaignContext:
      "FitLane Studio is a gym in Jhajjar. The brief asked for reach. The commercial need was trials from people who could drive over after work. Ads House ran pin-drop ads in a 4 km radius, a one-screen landing page, and same-day WhatsApp scripts for the front desk. Delhi interest targeting was excluded.",
    baseline:
      "The gym did not have a local trial engine. Prior monthly trial count was not published. The published result is the first month of local ads, not a lift against a named starting count.",
    measurement:
      "Primary result is 47 trial bookings in the first month of local ads. Supporting figures are show-up (61%) and trial-to-member (34%). A trial counts when the booking is named and local. The case study does not publish the front-desk sheet.",
    comparisons: [
      {
        metric: "Trial bookings",
        baseline: "Prior monthly trial count not published.",
        result: "47 in month one",
      },
      {
        metric: "Show-up",
        baseline: "Prior show-up rate not published.",
        result: "61%",
      },
      {
        metric: "Trial to member",
        baseline: "Prior trial-to-member rate not published.",
        result: "34%",
      },
    ],
  },
  "dahiya-atelier": {
    period: "Quarterly run-rate in 2026. Exact quarter dates were not published.",
    periodLabel: "Quarter · 2026",
    campaignContext:
      "Dahiya Atelier is an interiors studio in Rewari. Leads were relatives of relatives. The portfolio lived on a Drive link. Ads House published project stories with rooms, budgets, and Rewari / Dharuhera context, and rebuilt the site so it loaded as a magazine rather than a PDF. Ads only amplified finished projects.",
    baseline:
      "Inbound briefs were referral-only. Homeowners could not see rooms, budgets, or local context before they called. Prior quarterly brief count, close rate, and organic visits were not published.",
    measurement:
      "Primary result is nine inbound project briefs a quarter from people who already understood the style. Supporting figures are close rate (+19 points) and organic visits (2.4x). A brief counts when the homeowner arrived with a room in mind. The case study does not publish the studio inbox.",
    comparisons: [
      {
        metric: "Inbound project briefs",
        baseline: "Prior quarterly brief count not published.",
        result: "9 / quarter",
      },
      {
        metric: "Close rate",
        baseline: "Pre-engagement close rate. Absolute starting figure not published.",
        result: "+19 points",
      },
      {
        metric: "Organic visits",
        baseline: "Pre-engagement organic visits. Absolute starting count not published.",
        result: "2.4x",
      },
    ],
  },
  "routepack-freight": {
    period: "60 days in 2026",
    periodLabel: "60 days · 2026",
    campaignContext:
      "RoutePack Freight is a logistics operator in Palwal. The fleet sat idle while LinkedIn and Google sent intern applications. Pages talked about end-to-end solutions and said nothing a procurement manager could use. Ads House published lane pages and honest coverage, then aimed search and LinkedIn at shippers who already move freight through Palwal and the Yamuna Expressway.",
    baseline:
      "Inbound messages were job applications, not RFQs. Pages did not name lanes, tonnage, or coverage. Prior RFQ count, junk-application share, and first-reply time were not published.",
    measurement:
      "Primary result is 14 sales-ready RFQs in 60 days. Supporting figures are junk applications (−70%) and time to first reply (under 4 hours). A sales-ready RFQ includes tonnage and destination. The case study does not publish the sales inbox.",
    comparisons: [
      {
        metric: "Sales-ready RFQs",
        baseline: "Prior RFQ count not published.",
        result: "14 in 60 days",
      },
      {
        metric: "Junk applications",
        baseline: "Pre-engagement junk-application share. Absolute starting figure not published.",
        result: "−70%",
      },
      {
        metric: "Time to first reply",
        baseline: "Prior first-reply time not published.",
        result: "Under 4 hours",
      },
    ],
  },
  "little-loom": {
    period: "2026 engagement. A day-count window was not published.",
    periodLabel: "2026",
    campaignContext:
      "Little Loom is a kidswear brand in Meerut. Photos were fine and size guides were not. Celebrity-style creators drove orders the unit could not stitch on time. Ads House published honest size charts, retargeted without nagging, and used local parent creators in Meerut and nearby towns. Ads paused when the cutting table was behind.",
    baseline:
      "COD returns from wrong sizes were eating first orders. Creators were not local parents. Fulfilment lagged the promise on the ad. Prior checkout rate, size-return rate, and fulfilment lag were not published as absolute figures.",
    measurement:
      "Primary result is first-time checkout rate up 81% with fewer returns from wrong sizes. Supporting figures are size returns (−33%) and fulfilment lag (−2.5 days). Checkout rate is first-time buyers who completed purchase. The case study does not publish the order export.",
    comparisons: [
      {
        metric: "First-time checkout rate",
        baseline: "Pre-engagement checkout rate. Absolute starting figure not published.",
        result: "+81%",
      },
      {
        metric: "Size returns",
        baseline: "Pre-engagement size-return rate. Absolute starting figure not published.",
        result: "−33%",
      },
      {
        metric: "Fulfilment lag",
        baseline: "Pre-engagement fulfilment lag. Absolute starting figure not published.",
        result: "−2.5 days",
      },
    ],
  },
  "verma-associates": {
    period: "2026 engagement. A day-count window was not published.",
    periodLabel: "2026",
    campaignContext:
      "Verma Associates is a CA firm in Bhiwadi. Founders who needed GST and startup filings could not tell the firm apart from a print ad. Every call started with the basics. Ads House published service pages for GST, company formation, and MSME filings, and ran quiet search ads for Bhiwadi and the industrial belt.",
    baseline:
      "The firm looked like a visiting card online. Callers did not know which service they were buying. Search demand defaulted to Delhi firms. Prior enquiry count, qualified-call count, and intro-call length were not published.",
    measurement:
      "Primary result is retained client enquiries up 33%, with callers who already knew the service. Supporting figures are qualified calls (+28%) and time per intro call (−12 minutes). The case study does not publish the partner diary.",
    comparisons: [
      {
        metric: "Retained client enquiries",
        baseline: "Pre-engagement enquiry rate. Absolute starting count not published.",
        result: "+33%",
      },
      {
        metric: "Qualified calls",
        baseline: "Pre-engagement qualified-call rate. Absolute starting count not published.",
        result: "+28%",
      },
      {
        metric: "Time per intro call",
        baseline: "Prior intro-call length not published.",
        result: "−12 minutes",
      },
    ],
  },
  sipstreet: {
    period: "4 months in 2026",
    periodLabel: "4 months · 2026",
    campaignContext:
      "SipStreet is a beverage brand in Manesar. The drink died in distributor decks. Retailers had no story to repeat. The website did not take wholesale enquiries. Ads House wrote a brand line retailers could say in one breath, added a wholesale form, and ran city-wise ads that filled Manesar and Gurugram tasting counters first. Ads followed counters that already had stock.",
    baseline:
      "Retail counters were not repeating a story. Wholesale demand had no form. Prior counter count, wholesale leads, and tasting sell-through were not published.",
    measurement:
      "Primary result is 22 new retail counters in four months without a national blitz. Supporting figures are wholesale leads (31) and tasting sell-through (+44%). A new counter counts when the store took stock. The case study does not publish the distributor sheet.",
    comparisons: [
      {
        metric: "New retail counters",
        baseline: "Prior counter count not published. Result is new counters opened in the window.",
        result: "22 in 4 months",
      },
      {
        metric: "Wholesale leads",
        baseline: "Prior wholesale-lead count not published.",
        result: "31",
      },
      {
        metric: "Tasting sell-through",
        baseline: "Pre-engagement tasting sell-through. Absolute starting figure not published.",
        result: "+44%",
      },
    ],
  },
};

export const emptyCaseStudyEvidence: CaseStudyEvidence = {
  period: "",
  periodLabel: "",
  campaignContext: "",
  baseline: "",
  measurement: "",
  comparisons: [],
};

export function evidenceForSlug(slug: string): CaseStudyEvidence {
  return caseStudyEvidence[slug] ?? emptyCaseStudyEvidence;
}

export function parseComparisons(value: unknown): CaseStudyComparison[] {
  if (typeof value === "string") {
    return value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [metric, baseline, ...rest] = line.split("|");
        return {
          metric: (metric || "").trim(),
          baseline: (baseline || "").trim(),
          result: rest.join("|").trim(),
        };
      })
      .filter((row) => row.metric && row.result);
  }
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      const row = item as { metric?: string; baseline?: string; result?: string };
      return {
        metric: String(row.metric ?? "").trim(),
        baseline: String(row.baseline ?? "").trim(),
        result: String(row.result ?? "").trim(),
      };
    })
    .filter((row) => row.metric && row.result);
}

export function comparisonsToText(rows: CaseStudyComparison[]) {
  return rows.map((row) => `${row.metric}|${row.baseline}|${row.result}`).join("\n");
}

export const measurementMethodology = {
  title: "How Ads House measures a published case study",
  intro:
    "A published Ads House case study names the client, the city, the campaign, the time period, the starting condition, and the result. The figures describe that engagement. They are not a forecast for the next brand.",
  rules: [
    {
      title: "Name the commercial number",
      body: "Each case study leads with one number the business can feel: appointments, enquiries, site visits, covers, repeat orders, RFQs, test-drives, or ROAS. Reach, likes, and impressions stay off the headline.",
    },
    {
      title: "Publish the campaign context",
      body: "The page states who the client is, where they sell, what was broken, which services ran, and which lever moved. A boutique that needed walk-ins is a different job from a clinic that needed booked appointments.",
    },
    {
      title: "Publish the time period",
      body: "Where the engagement had a stated window — 90 days, 60 days, month one, a quarter, four months, or a peak exam window — that window is printed on the case study. Where only the year 2026 was published, the page says so rather than inventing dates.",
    },
    {
      title: "Publish the baseline",
      body: "The baseline is the starting commercial condition: referral walk-ins, coupon-led repeat, brochure downloads, or intern applications. Absolute starting counts are printed only when they were part of the published record. If the raw ledger was not published, the page says the starting count was not published.",
    },
    {
      title: "Publish measurable results",
      body: "Results are the same metric after the work: a multiple, a percentage lift, a monthly count, or a rate. Supporting stats sit beside the headline so a reader can see Maps calls, show-up, CAC, or wasted keywords, not only the lead number.",
    },
    {
      title: "Keep the source honest",
      body: "Appointment books, clinic diaries, CRM forms, POS covers, ads-manager ROAS, and sales inboxes are the sources behind these metrics. Raw exports are not posted on the public site. A live account review can walk through the same definitions.",
    },
    {
      title: "Do not treat a case study as a guarantee",
      body: "A 2.1x appointment result in Rohtak does not promise the same multiple in another city, category, or media budget. Rankings cannot be sold. The next brief starts with the number that has to move.",
    },
  ],
  definitions: [
    { term: "Store appointment", meaning: "A named booking for a boutique visit, not a price DM." },
    { term: "New-patient enquiry", meaning: "A clinic enquiry from a person who was not already on the diary." },
    { term: "Qualified site visit", meaning: "A housing lead with a name, project, and preferred time." },
    { term: "Counselling form fill", meaning: "A coaching enquiry that named class and target exam." },
    { term: "Weekend cover", meaning: "A restaurant guest counted on weekend service." },
    { term: "Repeat order rate", meaning: "The share of orders that are a second or later purchase." },
    { term: "Sales-ready RFQ", meaning: "A freight enquiry that includes tonnage and destination." },
    { term: "Blended Meta ROAS", meaning: "Meta-attributed revenue divided by Meta spend for the published window." },
    { term: "Trial booking", meaning: "A named gym trial from the local radius, not a reach impression." },
    { term: "Inbound project brief", meaning: "An interiors enquiry from a homeowner who already understood the style." },
  ],
} as const;
