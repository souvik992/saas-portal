"""/free-restaurant-pos/: the Free plan's landing page, written for people searching for a free restaurant POS or free
restaurant billing software in India. The Free plan (2026-11-29, modelled on Zoho POS's Free): one billing PC, for
businesses billing up to Rs 12 lakh a year (checked by PosiNext Cloud from the synced bills, hub/src/licences.ts
freeSales), with billing, kitchen tickets, tables (Fine Dine), stock, reports, payments, GST and Swiggy/Zomato. The
captain app, kitchen display, extra kitchen stations, Table QR, WhatsApp bills, purchases, recipes and a second owner
are paid (the apps refuse them on a Free key: quickPOS src/licence/plan.ts, DinePOS apps/server/src/licence/plan.ts).
Keep the claims here true to that."""
from kit import PORTAL, SITE, EMAIL, ico, img, btns, ticks, sec_head, cards, check_list, faq_section, crumbs, page

PATH = "/free-restaurant-pos/"
SIGNUP = PORTAL + "/register"
TITLE = "Free Restaurant POS Software India, Free Forever | POSINEXT"
LIMIT = "₹12 lakh"
DESC = ("Free restaurant POS & billing software for India: GST bills, KOT, tables, stock, reports, Swiggy & Zomato. "
        f"Free for businesses billing up to {LIMIT} a year. Works offline.")

INCLUDED = [
    ("receipt", "Free GST billing software", "GST bills with CGST and SGST, inclusive or exclusive prices, UPI QR on the bill, cash, card and split payments, held bills and discounts."),
    ("printer", "Free KOT printing", "Kitchen order tickets print in the kitchen as you send them, with change and cancel slips. 58 and 80 mm thermal printers."),
    ("utensils", "Tables and floor plan", "Fine Dine keeps the floor on the Free plan: tables by area, move and merge tables, split bills and per-cover sales."),
    ("bike", "Swiggy &amp; Zomato in the POS", "Online orders from Swiggy, Zomato, your website and your app on one screen, accepted with a tap and printed as KOTs."),
    ("package", "Free inventory", "Raw materials with opening stock, stock counts, wastage and low-stock alerts."),
    ("chart", "40+ free restaurant reports", "Daily sales, item-wise and category-wise sales, GST by rate, payment modes, cash register and day-end Z-report. Export to CSV."),
    ("shield", "Your staff", "One owner and as many cashiers and other staff as you need, each with their own name and PIN."),
    ("wifioff", "Free offline billing", "Billing runs on your own PC, so the internet going down never stops a bill. Backups every 15 minutes and at day end."),
    ("zap", "GST ready", "GSTIN and FSSAI on the bill, gap-free bill numbers per financial year and GST-by-rate reports."),
]

# What the paid plans add (the apps refuse these on a Free key)
PAID = ["Captain app for waiters", "Kitchen display (KDS)", "More than one kitchen station", "Table QR ordering",
        "Bills on WhatsApp", "Purchases and recipe-based stock", "More than one owner", "More billing PCs"]

WHO = [
    ("utensils", "Restaurants and dine-in", "Floor plan, tables, split bills and KOTs on one PC: the free fine dine POS.", "/fine-dine-pos/"),
    ("zap", "Cafés and QSRs", "Fast counter billing with a photo menu, tokens and held bills: the free QSR and café POS.", "/qsr-pos/"),
    ("layers", "Cloud kitchens", "Swiggy, Zomato and your own website orders on one screen: a free cloud kitchen POS.", "/cloud-kitchen-software/"),
    ("bag", "Bakeries, sweet shops and tiffin centres", "Quick billing by item or weight, GST bills and stock: free billing software for food shops.", "/qsr-pos/"),
    ("pin", "Dhabas and family restaurants", "Simple table billing, KOTs and day-end reports on one PC, offline when the internet is not.", "/fine-dine-pos/"),
    ("globe", "Food trucks and kiosks", "One PC or laptop, a thermal printer and UPI: a free POS that keeps working without the internet.", "/qsr-pos/"),
]

STEPS = [
    ("1. Sign up free", f'Create your account in a minute at <a class="pc" href="{SIGNUP}">portal.posinext.com</a> with your email and mobile. No card, no payment.'),
    ("2. Download the POS", "Download POSINEXT for Windows 10 or 11 from your account: Fine Dine for table service, QSR for counters, cafés and cloud kitchens."),
    ("3. Start billing", "Sign in inside the app, add your menu (or upload it from a spreadsheet), connect your printer and print your first GST bill."),
]

FAQ = [
    ("Is POSINEXT really a free restaurant POS?",
     f"Yes. The Free plan costs ₹0 and has no end date for businesses billing up to {LIMIT} a year: GST billing, KOTs, tables, stock, reports and Swiggy and Zomato orders on one billing PC. "
     "You start with a 30-day trial of every feature and then move to the Free plan by yourself; you never enter a card."),
    ("What does the Free plan leave out?",
     "The captain app, the kitchen display, more than one kitchen station, Table QR ordering, bills on WhatsApp, purchases and recipe-based stock, a second owner and more billing PCs are in the paid plans. "
     'What you set up during the trial keeps working; on the Free plan you cannot add to it. See <a href="/pricing/">pricing</a>.'),
    (f"Why is the Free plan for businesses up to {LIMIT} a year?",
     "So it stays free for the small cafés, counters and restaurants it is made for. PosiNext Cloud adds up the bills your POS sends it over the last 12 months; "
     f"above {LIMIT}, the Free plan is not renewed and you choose a paid plan. Your account in the portal shows the total."),
    ("Which is the best free restaurant POS software in India?",
     "Look for a free POS that prints GST-compliant bills, sends KOTs to the kitchen, keeps billing when the internet is down and takes Swiggy and Zomato orders. "
     "POSINEXT's Free plan does all four, with tables for dine-in."),
    ("Is there free restaurant billing software with GST?",
     "Yes. POSINEXT prints GST bills with CGST and SGST (or IGST), your GSTIN and FSSAI number, gap-free bill numbers per financial year and GST-by-rate reports, on the Free plan."),
    ("Can I download a free POS for Windows?",
     f'Yes. <a href="{SIGNUP}">Sign up free</a>, then download POSINEXT for Windows 10 or 11 from your account. It installs like any Windows app and works offline.'),
    ("Does the free POS work without internet?",
     "Yes. Billing, KOTs and reports run on your own PC, so bills keep printing when the internet is down. Online orders and online backups catch up when it is back."),
    ("Is it free for cafés, QSRs and cloud kitchens too?",
     'Yes. Choose QSR (quickPOS) for counters, cafés, bakeries and cloud kitchens, or Fine Dine (DinePOS) for table service. Both are on the Free plan, and you can use both.'),
    ("What hardware do I need?",
     "A Windows 10 or 11 PC or laptop and a 58 mm or 80 mm thermal receipt printer (USB, LAN, Wi-Fi or Bluetooth)."),
    ("What happens after the 30-day trial?",
     f"Press <b>Request free licence</b> in the app (Settings › Licence). We confirm it by email, and your POS keeps renewing the Free plan while the PC goes online now and then, as long as you bill up to {LIMIT} a year. "
     "You only pay if you want the paid features, more PCs or support."),
    ("Is POSINEXT a free alternative to Petpooja?",
     "POSINEXT has a free plan for one PC, and its paid plans cost half of Petpooja's published prices. "
     'See <a href="/compare/petpooja-alternative/">POSINEXT vs Petpooja</a>.'),
]

COMPARE = [  # (what, POSINEXT Free, what free POS apps often do)
    ("Price", f"₹0, no end date, up to {LIMIT} a year", "Free for a few weeks, then paid"),
    ("Bills and menu items", "No limits", "Capped bills or items"),
    ("KOT printing", "Included", "Paid add-on"),
    ("Tables (dine-in)", "Included", "Paid or missing"),
    ("Swiggy and Zomato orders", "Included", "Paid add-on"),
    ("Works without internet", "Yes, bills on your own PC", "Often online only"),
    ("Card needed to start", "No", "Often yes"),
]


def build(write):
    bc, bc_schema = crumbs([("Pricing", "/pricing/"), ("Free restaurant POS", PATH)])
    price_card = ('<div class="fz-card" aria-label="The Free plan"><div class="fz-top"><span class="fz-tag">Free plan</span>'
                  '<span class="fz-forever">forever</span></div>'
                  f'<p class="fz-price">₹0<small> / outlet / year</small></p><p class="fz-sub">One billing PC, for businesses billing up to {LIMIT} a year</p>'
                  + check_list(["GST billing, KOT &amp; UPI QR", "Tables and floor plan (Fine Dine)", "Swiggy &amp; Zomato orders",
                                "Stock &amp; 40+ reports", "Unlimited bills &amp; menu items"])
                  + f'<a class="btn btn-p" href="{SIGNUP}">Sign up free {ico("arrow")}</a>'
                  '<p class="fz-fine">No card. 30-day trial of every feature, then request the Free plan in the app.</p></div>')
    hero = (f'{bc}<section class="hero sm fz-hero"><div class="w"><div class="rel"><span class="ey ey-h">Free restaurant POS software · India</span>'
            '<h1>The <span class="pc">free restaurant POS</span> for small restaurants</h1>'
            f'<p class="lead">GST billing, KOT, tables, stock, reports and Swiggy &amp; Zomato orders, free on one PC for businesses billing up to {LIMIT} a year. '
            'No limits on bills or menu items, no card, and it keeps billing when the internet is down.</p>'
            + btns(("Sign up free", SIGNUP), ("Download for Windows", SIGNUP))
            + ticks(["₹0 forever on 1 PC", "No card needed", "Works offline", "GST ready"])
            + f'</div><div class="rel fz-vis"><div class="fr">{img("core-pos", "POSINEXT free restaurant POS showing tables and an open order", eager=True)}</div>'
            + price_card + "</div></div></section>")
    stats = ('<section class="st"><div class="w">' + "".join(f"<div><b>{a}</b><span>{b}</span></div>" for a, b in [
        ("₹0", "Free forever on one PC"), ("0", "Limits on bills or menu items"), (LIMIT, "Yearly billing it is free for"), ("2", "Products: Fine Dine and QSR")]) + "</div></section>")
    included = (f'<section class="sec" id="features"><div class="w">'
                + sec_head("What is included", "A free POS that is not a demo",
                           "Most free restaurant billing software stops at the bill. POSINEXT's Free plan runs a small restaurant on one PC: counter, kitchen tickets, tables and online orders.")
                + '<div class="mt14">' + cards(INCLUDED) + "</div></div></section>")
    who = (f'<section class="sec bs" id="who"><div class="w">'
           + sec_head("Made for every food business", "Free POS for restaurants, cafés and cloud kitchens",
                      "One free POS for every format, with a version made for table service and one made for the counter.")
           + '<div class="mt14">' + cards(WHO) + "</div></div></section>")
    steps = (f'<section class="sec" id="start"><div class="w">' + sec_head("Sign up and download", "Free POS in three steps", "Sign up, download and print your first GST bill the same day.")
             + '<ol class="fz-steps mt14">' + "".join(f'<li><h3>{t}</h3><p>{d}</p></li>' for t, d in STEPS) + "</ol>"
             + '<div class="ctas fz-c mt10">' + f'<a class="btn btn-p" href="{SIGNUP}">Sign up free {ico("arrow")}</a>'
             + f'<a class="btn btn-o" href="{SIGNUP}">{ico("download")} Download for Windows</a></div>'
             + '<p class="c mc mt4 fz-small">Windows 10 or 11 · 58/80 mm thermal printer</p></div></section>')
    table = ('<div class="tb fz-tb"><table><thead><tr><th>What you get</th><th>POSINEXT Free</th><th>Many “free” POS apps</th></tr></thead><tbody>'
             + "".join(f'<tr><td>{a}</td><td><b class="fz-yes">{ico("check")}{b}</b></td><td class="mc">{c}</td></tr>' for a, b, c in COMPARE)
             + "</tbody></table></div>")
    compare = (f'<section class="sec bs" id="compare"><div class="w">'
               + sec_head("No catch", "Free means free, not a trial that locks", "Compare what you get with the usual free POS offer.")
               + table + "</div></section>")
    plans = ('<section class="sec" id="plans"><div class="w">'
             + sec_head("When you grow", "Stay free, or add what you need", f"The Free plan runs one billing PC for businesses up to {LIMIT} a year. The paid plans add these, with visits and support.")
             + '<div class="fz-two mt14"><div class="cd"><span class="ti g">' + ico("check", "i5") + '</span><h3>Free · ₹0</h3>'
             + check_list(["One billing PC", f"For businesses billing up to {LIMIT} a year", "Unlimited bills and menu items", "Help centre and email support"])
             + f'</div><div class="cd"><span class="ti">{ico("trend", "i5")}</span><h3>Paid plans · from ₹6,000 / year</h3>'
             + check_list(PAID + ["Installation and training, online or on site", "Half the price of Petpooja's plans"])
             + f'<a class="ln mt6" href="/pricing/">Compare plans {ico("arrow")}</a></div></div></div></section>')
    fq, fq_schema = faq_section(FAQ, "Free restaurant POS: questions, answered", bg=" bs")
    band = ('<section class="cta big"><div class="w"><div class="bx"><h2>Start billing free today</h2>'
            '<p>Sign up free, download POSINEXT for Windows and print your first GST bill in minutes. No card, no limits on bills.</p>'
            + btns(("Sign up free", SIGNUP), ("Book a free demo", "/book-a-demo/"), light=True) + "</div></div></section>")
    body = hero + stats + included + who + steps + compare + plans + fq + band

    software = {"@type": "SoftwareApplication", "name": "POSINEXT Free Restaurant POS", "url": SITE + PATH, "description": DESC,
                "applicationCategory": "BusinessApplication", "applicationSubCategory": "Restaurant POS",
                "operatingSystem": "Windows 10, Windows 11, Android", "publisher": {"@id": SITE + "/#org"},
                "downloadUrl": SIGNUP, "isAccessibleForFree": True,
                "offers": {"@type": "Offer", "name": "Free plan", "price": "0", "priceCurrency": "INR", "url": SITE + PATH,
                           "availability": "https://schema.org/InStock", "category": "free"},
                "featureList": [t.replace("&amp;", "&") for _, t, _ in INCLUDED]}
    write(PATH, page(PATH, TITLE, DESC, body, [bc_schema, software, fq_schema], preload="core-pos"), "0.9")
