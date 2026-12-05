# POSINEXT blog plan

The daily blog task reads this file, writes the first unchecked topic as a CMS post in `content/posts/<slug>.json`,
ticks it, and adds a line to the log. Edit freely: reorder, add or remove topics. Posts can also be written by hand in
https://posinext.com/admin/.

Goal: bring restaurant owners and managers in India (fine dine, QSR, cafés, cloud kitchens, bakeries, tiffin services)
from Google, Bing and AI assistants to posinext.com, and give them a reason to book a demo or start the free trial.
Each post goes deep on one channel or problem and links back to the pillar guide
`/blog/restaurant-marketing-channels-india/`.

## Rules for every post

- One search intent per post. Title under 70 characters with the main keyword near the start; meta description
  140–160 characters; slug short, lowercase, hyphenated, unique.
- 1,500–2,500 words of original, practical content an owner can act on this week: steps, checklists, a table, a worked
  example with ₹ figures clearly marked as illustrative.
- Every statistic, rate, rule or platform programme comes from a source found and read that day (prefer government,
  regulator, platform help pages, NCAER/NRAI/Redseer, major business press). Name the source in the text and list it
  under a final "Sources" heading with links. Never invent numbers, quotes, case studies or customer stories.
- Say when something varies by city, contract or date. Tax, legal and food-safety topics: point to the official source
  (GST: cbic.gov.in, FSSAI: fssai.gov.in) and add a one-line "general information, not legal/tax advice" note.
- 3–6 internal links where they genuinely help: the pillar guide, related posts, and product pages (/qsr-pos/,
  /fine-dine-pos/, /table-qr-ordering/, /captain-app/, /cloud-kitchen-software/, /online-ordering-website/,
  /app-ordering/, /food-delivery-app/, /swiggy-zomato-integration/, /features/, /pricing/, /book-a-demo/).
  Mention POSINEXT once or twice where it fits; the post must be useful even to someone who never buys.
- 4–6 FAQs answering real follow-up questions in 1–3 sentences each.
- Add `image_prompt` and `image_alt` to the post's JSON. Covers are flat diagram-style illustrations (no people),
  made with `python site/tools/blog_images.py` in the house style from `site/src/blog_meta.py`. `image_prompt` is one
  or two sentences naming 3-6 objects and how they connect to show the post's idea, e.g. "a POS terminal in the
  centre linked by arrows to a phone, a kitchen printer and a delivery bag, with a rising bar chart beside it".
  Use objects, icons, arrows, coins, bar charts and pie charts; no people, words, numbers, labels, logos, brand
  names or screens with content (the free image model turns any lettering into gibberish). `image_alt` is a short
  plain description of the picture.
- Allowed HTML in body_html: p h2 h3 ul ol li strong em blockquote table thead tbody tr th td a br. No h1, images,
  classes, scripts or inline styles.

## Writing style (read before drafting, check again before committing)

Write the way an experienced person from the POSINEXT team would explain this to a restaurant owner they know:
direct, specific and a little opinionated. The test is "would a busy owner in Pune or Kolkata read this to the end?"

- Open with the owner's actual situation or problem in the first two sentences. No warm-up, no definitions of things
  they already know, no "In today's fast-paced restaurant industry".
- Vary rhythm: mix short sentences (four or five words) with longer ones; vary paragraph length too, including some
  one-line paragraphs. Don't give every section the same shape (intro line, three bullets, wrap-up line).
- Be concrete: real menu items, real Indian cities and outlet types, ₹ figures (illustrative ones labelled), exact
  menu paths or settings, what goes wrong at 9 pm on a Saturday. Prefer one sharp example over three general ones.
- Take positions where the evidence supports them ("skip this if you do under 30 orders a day", "most owners
  overpay here") and say plainly when something depends on the city, platform or contract.
- Plain Indian English as owners speak it: "outlet", "billing counter", "KOT", "aggregator", "lakh". Contractions
  are fine. Use "we" for the POSINEXT team and "you" for the owner.
- Avoid stock AI phrasing and padding: delve, crucial, landscape, seamless, robust, leverage, unlock, elevate,
  streamline, game-changer, navigate (figuratively), "it's important to note", "whether you're X or Y",
  "not just X but Y", "here's the thing", "let's dive in", "in conclusion", "in short", "at the end of the day",
  rhetorical question openers, groups of three adjectives, and summary paragraphs that repeat the section above.
  Use em dashes sparingly (at most a few per post).
- Headings should read like what an owner would search or ask ("What Swiggy actually deducts from a ₹500 order"),
  not labels ("Overview", "Key Benefits", "Conclusion"). End on a useful next step, not a recap.
- Honesty still comes first: no invented personal anecdotes, customers, staff, quotes or "when I ran a restaurant"
  stories, and no fake named author. Specificity comes from research, product knowledge and labelled illustrative
  examples, not from made-up experience.
- Final edit pass: read the draft top to bottom once more, cut 10% (filler sentences, repeated points, hedges like
  "can help to"), and rewrite any sentence that sounds like a template.

## Topic queue (channel → post)

- [x] Pillar: How to get more restaurant customers in India, 8 channels compared — restaurant-marketing-channels-india (2026-11-19)
- [x] Google Business Profile for restaurants in India: step-by-step setup and ranking checklist — google-business-profile-for-restaurants-india (2026-11-19)
- [x] How to get more Google reviews for your restaurant (and reply to bad ones) without breaking the rules — get-more-google-reviews-restaurant (2026-11-20)
- [x] Swiggy and Zomato commission explained: calculate your real cost and margin per order — swiggy-zomato-commission-india (2026-11-21)
- [x] Direct online ordering for restaurants in India: website vs app vs aggregator — direct-online-ordering-restaurants-india (2026-11-22)
- [x] WhatsApp ordering and marketing for restaurants: opt-ins, broadcasts and reorders — whatsapp-ordering-marketing-restaurants (2026-11-23)
- [x] ONDC for restaurants: how to join, costs, and what results to expect — ondc-for-restaurants-india (2026-11-24)
- [x] Instagram and reels marketing for restaurants and cafés in India — instagram-marketing-restaurants-india (2026-11-25)
- [x] Working with local food influencers and creators: briefs, pricing and tracking — food-influencer-marketing-restaurants-india (2026-11-26)
- [x] Restaurant loyalty programs that work in India (points, cashback, memberships) — restaurant-loyalty-program-india (2026-12-01)
- [x] Table QR ordering: does it increase average order value and table turns? — qr-code-table-ordering-restaurants (2026-12-02)
- [x] Corporate and office lunch orders: how restaurants win bulk and recurring B2B orders — corporate-lunch-orders-restaurants-india (2026-12-03)
- [x] Catering and party orders: pricing, menus and a simple booking process — catering-party-orders-restaurants-india (2026-12-04)
- [x] Local SEO for restaurant websites: menu pages, schema and near-me keywords — local-seo-restaurant-website-india (2026-12-05)
- [ ] How restaurants show up in ChatGPT, Gemini and Google AI answers
- [ ] Festival marketing calendar for Indian restaurants (Diwali, Eid, Christmas, regional festivals)
- [ ] Menu engineering: price and place dishes to lift profit
- [ ] Delivery packaging that brings repeat orders (inserts, QR codes, branding)
- [ ] Zomato and Swiggy ads: when they pay back and how to measure ROI
- [ ] Customer data and CRM for restaurants: what to collect and how to use it (with consent)
- [ ] Cloud kitchen marketing: launching a new delivery brand
- [ ] Restaurant opening checklist in India: licences, POS, menu and launch marketing
- [ ] FSSAI licence and registration for restaurants: types, fees and renewal
- [ ] Food cost percentage: how to calculate and control it
- [ ] Reduce restaurant staff turnover and train new staff faster
- [ ] Kitchen display system vs printed KOTs: which is right for your kitchen?
- [ ] Captain app for waiters: faster orders, fewer mistakes
- [ ] UPI, card and wallet payments at restaurants: costs and reconciliation
- [ ] Peak-hour service: cut wait times at the counter and in the kitchen
- [ ] Multi-outlet restaurant management: menus, prices and reports across branches
- [ ] Why restaurants need a POS that works offline (internet outages and billing)
- [ ] Restaurant analytics: the 10 numbers to check every week
- [ ] Tiffin and meal subscription business: getting customers and managing daily orders
- [ ] Bakery and sweet shop marketing: festival pre-orders and walk-in growth

When the queue has fewer than 10 unchecked topics, the daily task adds 10 new ones (new channels, seasonal topics,
questions restaurant owners search for) before writing.

## Log

- 2026-11-19 restaurant-marketing-channels-india — pillar guide (written in chat)
- 2026-11-19 google-business-profile-for-restaurants-india — setup, verification, menu/order links, photos, reviews and a 30-day checklist, sourced from Google help pages
- 2026-11-20 get-more-google-reviews-restaurant — review QR/link, staff script, reply templates, reporting and appeals, review rules and IS 19000, sourced from Google help/policy pages and PIB
- 2026-11-21 swiggy-zomato-commission-india — fee buckets, reported rates and new fees, GST/TDS treatment, ₹420 illustrative margin example, pricing formula and weekly check, sourced from CBIC, Business Standard, Inc42 and others
- 2026-11-22 direct-online-ordering-restaurants-india — website vs app vs aggregator comparison table, ₹450 illustrative cost-per-order example, ways to move regulars direct and a 30-day plan, sourced from Redseer/Business Today, Business Standard, YourStory, Inc42, ONDC, Razorpay, Apple, Google Play and Shiprocket
- 2026-11-23 whatsapp-ordering-marketing-restaurants — Business app vs Platform table, India per-message rates from Oct 2026, 7-step ordering setup, opt-in rules (WhatsApp policy, DPDP Rules) with sample wording, ₹ cost-per-reorder example and 30-day plan, sourced from Meta developer docs, WhatsApp policy, FPJ, IBTimes, TechCrunch, PIB and India Briefing
- 2026-11-24 ondc-for-restaurants-india — how ONDC works, 6-step seller-app joining route and question checklist, cost table, ₹400 illustrative order (aggregator vs ONDC with/without restaurant-paid delivery), 2026 status (Flipkart, Ownly) and 30-day tracking, sourced from ONDC, PIB, state EoDB guides, Inc42, Business Standard, Business Today, Outlook Business and TechCrunch
- 2026-11-25 instagram-marketing-restaurants-india — what Instagram ranks (watch time, likes, sends, originality, trial reels), profile setup, reels content table, ASCI creator disclosure rules, ₹3,000 illustrative boost example and POS code tracking, sourced from NapoleonCat, Meta Newsroom, Social Media Today, SEJ, TechCrunch and ASCI
- 2026-11-26 food-influencer-marketing-restaurants-india — finding local creators, published ₹ fee estimates table, barter/fee/bonus models, ASCI and Consumer Affairs disclosure rules, Section 194R TDS, one-page brief, per-code tracking, ₹12,600 illustrative 3-creator example and 30-day plan, sourced from Kofluence (MediaInfoline), Outlook Business, IBTimes, PIB/Consumer Affairs, ASCI and Income Tax Department
- 2026-11-30 restaurant-pos-hardware-india — expanded existing article (no new URL); hardware selection, printer interfaces, kitchen routing, UPS and networking, ₹16,000 illustrative first-year worksheet, acceptance checklist, six FAQs; original independent cover; sources: Microsoft, Epson India, Schneider Electric India.
- 2026-12-01 restaurant-loyalty-program-india — points vs stamps vs cashback vs tiers vs paid membership table, reward pricing at food cost, ₹12,560 illustrative café break-even (48 extra visits), DPDP Rules consent, TRAI SMS rules, GST on loyalty discounts (Circular 92), monthly metrics and 30-day plan, sourced from KPMG India, Restaurant India/ThePrint (Starbucks Rewards), Outlook Business, PIB, India Briefing, TRAI and CBIC
- 2026-12-02 qr-code-table-ordering-restaurants — QR menu vs ordering vs pay-at-table, Tan & Netessine 66-restaurant study (meals ~10% shorter, checks ~1% higher), vendor claims and guest surveys in context, illustrative 20-table ₹ example, 4-week pilot with metrics table, FSSAI display rules, UPI MDR status and DPDP consent, sourced from INFORMS/Management Science, Restaurant Dive, Hospitality Net, Square, Lightspeed, Toast, Hospitality Technology, Restaurant India, FSSAI, Inc42, Outlook Money and PIB
- 2026-12-03 corporate-lunch-orders-restaurants-india — five corporate order types table, what office buyers need, corporate menu steps, ₹99,000/month illustrative recurring account, GST/e-invoice/TDS (194C→393)/MSME 45-day notes, finding accounts, meal-card acceptance and 30-day plan, sourced from JLL, Business Standard, Yahoo Finance/Financial Express, EazyDiner, TaxGuru, Tally, Income Tax Department, Taxmann and Pluxee
- 2026-12-04 catering-party-orders-restaurants-india — five party-order types table, package menus, cost-plus per-plate pricing, ₹36,000 illustrative 80-guest buffet with 50% advance and minimum-count rule, portion planning, GST (TN AAR outdoor catering 5%), service charge (Delhi HC 2025), FSSAI holding temperatures and 2026 licence thresholds, 7-step booking process, sourced from Business Today/CAIT, Business Standard, YourStory, Inc42, VenueLook, Toast, WebstaurantStore, Taxscan, Taxmann, News On AIR and FSSAI
- 2026-12-05 local-seo-restaurant-website-india — how Google ranks local results (relevance, distance, prominence), text menu and outlet pages, title patterns table, "near me" without keyword stuffing or doorway pages, Restaurant schema properties table, profile/website consistency, Core Web Vitals, ₹450 illustrative direct-order example, Search Console tracking and 30-day plan, sourced from Google Business Profile Help, Google Search Central, Search Console Help, Whitespark 2026, Business Today (IAMAI), Search Engine Roundtable, Google India blog and Microsoft Support
