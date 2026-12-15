import fs from 'fs';
import path from 'path';

const outDir = path.resolve('dist');
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

// ============================================================
// THEME & PORTAL CONFIG (Master Portal Template — Niche #6)
// ============================================================
const THEME = {
  siteName: 'VitalBio Review',
  siteUrl: 'https://vitalbio-review.pages.dev',
  tagline: 'Independent Dietary Supplement Reviews, Ingredient Overviews & Buyer Guides (US)',
  adsenseId: 'ca-pub-9496112845527598',
  indexNowKey: '4f8a2c9e1b7d3a6f5e0c8d2a9b4e7f1c',
  colors: {
    primary: '#0f766e',
    primaryDark: '#115e59',
    secondary: '#0f172a',
    accent: '#d97706',
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#0f172a',
    muted: '#475569',
    border: '#e2e8f0',
    success: '#0d9488',
    highlight: '#f0fdfa'
  }
};

const CATEGORIES = [
  'All',
  'Cellular & Energy',
  'Brain, Vision & Balance',
  'Metabolic & Thyroid',
  'Nerve, Joint & Immunity',
  'Men\'s Vitality'
];

const PRODUCTS = [
  {
    slug: 'advanced-mitochondrial-formula-review',
    name: 'Advanced Mitochondrial Formula',
    category: 'Cellular & Energy',
    badge: 'Editor Pick',
    format: 'Capsules · Cellular Energy',
    image: 'https://www.digistore24-app.com/pb/img/merchant_2005677/image/product/HTSSBU9E.png',
    summary: 'Dietary supplement formulated to support mitochondrial function, daily cellular energy production, and resilience against everyday fatigue.',
    highlights: ['Focuses on cellular mitochondrial support', 'Designed for adults seeking steady daily energy', 'Official manufacturer page lists full supplement facts and guarantee terms'],
    url: 'https://www.advancedbionutritionals.com/DS24/Advanced-Mitochondrial/Too-Tired-To-Enjoy-It/HD.htm#aff=EduardoRodrigues'
  },
  {
    slug: 'igenics-vision-review',
    name: 'iGenics',
    category: 'Brain, Vision & Balance',
    badge: 'AREDS-2 Focus',
    format: 'Capsules · Eye Health (55+)',
    image: 'https://www.digistore24-app.com/pb/img/merchant_1742473/image/product/3XSZ013Y.png',
    summary: 'Eye health and vision support supplement inspired by AREDS-2 nutritional research, designed primarily for adults aged 55 and older.',
    highlights: ['Built around AREDS-2 nutritional principles', 'Targeted toward mature adults prioritizing visual clarity', 'Verify official bottle packages and return policy on the vendor page'],
    url: 'https://clearvisionbreakthrough.com/tsl.php#aff=EduardoRodrigues'
  },
  {
    slug: 'thyrafemme-balance-review',
    name: 'Thyrafemme Balance',
    category: 'Metabolic & Thyroid',
    badge: 'Women\'s Support',
    format: 'Capsules · Thyroid & Energy',
    image: 'https://www.digistore24-app.com/pb/img/merchant_4869498/image/product/T8S6E10N.png',
    summary: 'Japanese-inspired daily supplement formulated for women seeking nutritional support for thyroid balance, energy, mental clarity, skin, and hair.',
    highlights: ['Tailored specifically for women\'s daily wellness', 'Addresses energy, brain fog, and hair/skin nutrition', 'Check official vendor page for complete ingredient label'],
    url: 'https://getthyrafemme.cc/dtc/#aff=EduardoRodrigues'
  },
  {
    slug: 'advanced-amino-formula-review',
    name: 'Advanced Amino Formula',
    category: 'Cellular & Energy',
    badge: '8 Essential Aminos',
    format: 'Tablets · Muscle & Recovery',
    image: 'https://www.digistore24-app.com/pb/img/merchant_2005677/image/product/L69W6Z7Q.png',
    summary: 'Essential amino acid blend featuring all 8 essential amino acids designed to support lean muscle maintenance, strength, and post-activity recovery.',
    highlights: ['Contains all 8 essential amino acids in balanced ratio', 'Formulated for high protein utilization efficiency', 'Popular among active adults and seniors maintaining muscle mass'],
    url: 'https://www.advancedbionutritionals.com/DS24/Advanced-Amino/Muscle-Mass-Loss/HD.htm#aff=EduardoRodrigues'
  },
  {
    slug: 'circo2-nitric-oxide-booster-review',
    name: 'CircO2 Nitric Oxide Booster',
    category: 'Cellular & Energy',
    badge: 'Circulation',
    format: 'Lozenges · Nitric Oxide',
    image: 'https://www.digistore24-app.com/pb/img/merchant_2005677/image/product/H4VEJAAT.gif',
    summary: 'Natural nitric oxide boosting formula crafted to support healthy blood flow, circulation, stamina, and daily vitality.',
    highlights: ['Targeted at natural nitric oxide pathway support', 'Designed for healthy circulation and stamina', 'Full usage instructions available on the official website'],
    url: 'https://www.advancedbionutritionals.com/DS24/Nitric-Oxide-Supplements/Superhuman-At-70/HD.htm#aff=EduardoRodrigues'
  },
  {
    slug: 'advanced-memory-formula-review',
    name: 'Advanced Memory Formula',
    category: 'Brain, Vision & Balance',
    badge: 'Cognitive Support',
    format: 'Tablets · Memory & Focus',
    image: 'https://www.digistore24-app.com/pb/img/merchant_2005677/image/product/Z7GY27KT.png',
    summary: 'Brain health supplement combining Bacopa Monnieri, Ginkgo Biloba, and phosphatidylserine to support memory recall, focus, and mental clarity.',
    highlights: ['Includes Bacopa Monnieri, Ginkgo Biloba, and phosphatidylserine', 'Designed for focus, recall, and everyday mental sharpness', 'Review official dosage and safety notes before use'],
    url: 'https://www.advancedbionutritionals.com/DS24/Advanced-Memory/Nobel-Prize-Winning-Memory-Breakthroughs/HD.htm#aff=EduardoRodrigues'
  },
  {
    slug: 'advanced-collagen-plus-review',
    name: 'Advanced Collagen Plus',
    category: 'Nerve, Joint & Immunity',
    badge: 'Skin & Joints',
    format: 'Powder/Formula · Collagen',
    image: 'https://www.digistore24-app.com/pb/img/merchant_2005677/image/product/KMVR2X92.gif',
    summary: 'Collagen supplement designed to nourish skin elasticity, hair, nails, joint comfort, and connective tissue wellness.',
    highlights: ['Supports skin appearance, hair, and joint comfort', 'Easy to integrate into a daily morning routine', 'Confirm serving size and ingredient profile on the official page'],
    url: 'https://www.advancedbionutritionals.com/DS24/Collagen/This-Simple-10-Second-Kitchen-Test/HD.htm#aff=EduardoRodrigues'
  },
  {
    slug: 'nerve-fresh-review',
    name: 'Nerve Fresh',
    category: 'Nerve, Joint & Immunity',
    badge: 'Nerve Comfort',
    format: 'Capsules · Nerve Health',
    image: 'https://www.digistore24-app.com/pb/img/merchant_907908/image/product/ILRWNJMV.png',
    summary: 'Botanical dietary supplement created to support peripheral nerve comfort, calmness, and everyday mobility.',
    highlights: ['Focused on nerve comfort and daily relaxation', 'Plant-based formulation sold directly via official portal', 'Consult a clinician if taking prescription nerve medications'],
    url: 'https://secure.nervefresh.com/index-nf-ds#aff=EduardoRodrigues'
  },
  {
    slug: 'vertigenics-balance-review',
    name: 'Vertigenics',
    category: 'Brain, Vision & Balance',
    badge: 'Balance Support',
    format: 'Capsules · Equilibrium',
    image: 'https://www.digistore24-app.com/pb/img/merchant_3726033/image/product/38BSEMJ3.png',
    summary: 'Daily nutritional formula designed to support inner balance, steadiness, and everyday cognitive confidence.',
    highlights: ['Created for adults looking for daily balance support', 'Direct-to-consumer bundles via official website', 'Check label and contraindications on vendor site'],
    url: 'https://getmyvertigenics24.com/text.php#aff=EduardoRodrigues'
  },
  {
    slug: 'tonicgreens-immunity-review',
    name: 'TonicGreens',
    category: 'Nerve, Joint & Immunity',
    badge: 'Immune Shake',
    format: 'Powder · Antioxidant Blend',
    image: 'https://www.digistore24-app.com/pb/img/merchant_2388327/image/product/WR782KJI.png',
    summary: 'Ready-to-mix antioxidant green powder formula combining phytonutrients and botanicals to support immune system resilience.',
    highlights: ['Convenient scoop-and-mix daily antioxidant shake', 'Combines botanical extracts and immune-supporting nutrients', 'Review full ingredient panel on the official order page'],
    url: 'https://tonicgreens.cc/vsl1/#aff=EduardoRodrigues'
  },
  {
    slug: 'moringa-leaf-capsules-review',
    name: 'Moringa Leaf Capsules',
    category: 'Nerve, Joint & Immunity',
    badge: 'US GMP Made',
    format: 'Veggie Capsules · Superfood',
    image: 'https://www.digistore24-app.com/pb/img/merchant_2246005/image/product/5FKOSIVJ.png',
    summary: 'Pure Moringa oleifera leaf vegetable capsules manufactured in the United States in a GMP-registered facility for daily green superfood nutrition.',
    highlights: ['100% pure Moringa oleifera leaf in veggie capsules', 'Manufactured in a US GMP-compliant facility', 'Simple single-ingredient botanical superfood profile'],
    url: 'https://moringa-by-fernwyn.com/#aff=EduardoRodrigues'
  },
  {
    slug: 'keyslim-drops-review',
    name: 'Keyslim Drops',
    category: 'Metabolic & Thyroid',
    badge: 'Liquid Formula',
    format: 'Liquid Drops · Metabolic',
    image: 'https://www.digistore24-app.com/pb/img/merchant_3328630/image/product/ANFZS5P1.png',
    summary: 'Liquid drop supplement formulated to complement a balanced diet and active routine for metabolic and weight management support.',
    highlights: ['Liquid dropper format for easy daily dosing', 'Designed to pair with healthy nutrition and activity', 'Check official vendor page for usage directions and pricing'],
    url: 'https://getkeyslimdrops.cc/vsl1/#aff=EduardoRodrigues'
  },
  {
    slug: 'alpha-drive-24-review',
    name: 'Alpha Drive 24',
    category: 'Men\'s Vitality',
    badge: 'Top Rated',
    format: 'Capsules · Men\'s Energy',
    image: 'https://www.digistore24-app.com/pb/img/merchant_3603439/image/product/BNIHEUF3.png',
    summary: 'Men\'s vitality supplement formulated to support daily drive, stamina, energy levels, and physical confidence.',
    highlights: ['Formulated specifically for adult men\'s vitality', 'Supports daily stamina and energy routines', 'Available directly through the official website'],
    url: 'https://alphadrive24.com/landing-page--v2#aff=EduardoRodrigues'
  },
  {
    slug: 'goliath-xl-10-review',
    name: 'Goliath XL 10',
    category: 'Men\'s Vitality',
    badge: 'Men\'s Formula',
    format: 'Capsules · Performance',
    image: 'https://www.digistore24-app.com/pb/img/merchant_4038747/image/product/VK5DCQEA.png',
    summary: 'Natural men\'s vitality and performance supplement crafted for daily vigor, circulation support, and stamina.',
    highlights: ['Botanical blend tailored for adult men', 'Focused on stamina and everyday vitality', 'Verify ingredients and guarantee on the official page'],
    url: 'https://getgoliathxl10.com/read#aff=EduardoRodrigues'
  },
  {
    slug: 'prime-perform-supplement-review',
    name: 'Prime Perform Supplement',
    category: 'Men\'s Vitality',
    badge: 'Vitality Support',
    format: 'Capsules · Men\'s Wellness',
    image: 'https://www.digistore24-app.com/pb/img/merchant_3470493/image/product/IKKHVZ94.png',
    summary: 'Natural dietary supplement designed to support men\'s energy, performance, and overall wellness.',
    highlights: ['Daily capsule routine for adult male vitality', 'Direct manufacturer checkout and customer support', 'Review full supplement facts on the vendor page'],
    url: 'https://primeperformpro.com/welcome/#aff=EduardoRodrigues'
  }
];

const UPDATED_AT = new Date().toISOString().split('T')[0];
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const extraArticles = fs.existsSync('articles.json') ? JSON.parse(fs.readFileSync('articles.json', 'utf8')) : [];

const cssVars = `:root{
  --color-primary:${THEME.colors.primary};
  --color-primary-dark:${THEME.colors.primaryDark};
  --color-secondary:${THEME.colors.secondary};
  --color-accent:${THEME.colors.accent};
  --color-background:${THEME.colors.background};
  --color-surface:${THEME.colors.surface};
  --color-text:${THEME.colors.text};
  --color-muted:${THEME.colors.muted};
  --color-border:${THEME.colors.border};
  --color-success:${THEME.colors.success};
  --color-highlight:${THEME.colors.highlight};
}`;

const layout = (title, desc, canonical, bodyHtml, extraSchema = '') => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:type" content="website" />
  <meta name="p:domain_verify" content="a6828acd65335c6022b7104037225c99" />
  <meta name="google-site-verification" content="ykKJG_ia--MXlgVjE9WdEIVYh3yw3YnrN5ENlqCPX0E" />
  <meta name="msvalidate.01" content="088DE7E39F115B8D192E6809D85F0D91" />
  <link rel="canonical" href="${THEME.siteUrl}${canonical === '/' ? '/' : canonical.replace(/\.html$/, '')}" />
  <link rel="alternate" type="application/rss+xml" title="${esc(THEME.siteName)} RSS" href="${THEME.siteUrl}/rss.xml" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: THEME.siteName,
    url: THEME.siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${THEME.siteUrl}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  })}</script>
  ${extraSchema}
  <style>
    ${cssVars}
    body { background:var(--color-background); color:var(--color-text); font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif; }
    .btn-primary { background:var(--color-primary); color:#fff; transition:background .2s,transform .2s; }
    .btn-primary:hover { background:var(--color-primary-dark); transform:translateY(-1px); }
    .cat-pill.active { background:var(--color-primary); color:#fff; border-color:var(--color-primary); }
  </style>
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-C40CK4476Q"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-C40CK4476Q');</script>
</head>
<body class="antialiased">
  <header class="sticky top-0 z-50 bg-[var(--color-surface)] border-b border-[var(--color-border)] shadow-sm">
    <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
      <a href="/" class="font-extrabold text-xl tracking-tight text-[var(--color-primary)]">🔬 ${esc(THEME.siteName)}</a>
      <div class="hidden md:flex flex-1 max-w-md relative">
        <input id="searchBox" type="search" placeholder="Search supplements, ingredients, guides..." class="w-full pl-4 pr-4 py-2 text-sm border border-[var(--color-border)] rounded-full bg-[var(--color-background)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
      </div>
      <nav class="flex items-center gap-4 text-xs font-semibold text-[var(--color-muted)]">
        <a href="/#catalog" class="hover:text-[var(--color-primary)]">Reviews</a>
        <a href="/#guides" class="hover:text-[var(--color-primary)]">Buying Guides</a>
        <a href="/disclosure" class="hover:text-[var(--color-primary)]">Disclosure</a>
      </nav>
    </div>
    <div class="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div class="max-w-7xl mx-auto px-4 py-2 flex gap-2 overflow-x-auto text-xs font-semibold">
        ${CATEGORIES.map((c, i) => `<button onclick="filterCat('${esc(c).replace(/'/g, "\\'")}', this)" class="cat-pill ${i === 0 ? 'active' : ''} whitespace-nowrap px-3 py-1.5 rounded-full border border-[var(--color-border)]">${esc(c)}</button>`).join('')}
      </div>
    </div>
  </header>

  <main class="max-w-7xl mx-auto px-4 py-6">${bodyHtml}</main>

  <footer class="bg-[var(--color-surface)] border-t border-[var(--color-border)] mt-12 py-10 text-xs text-[var(--color-muted)]">
    <div class="max-w-7xl mx-auto px-4 grid sm:grid-cols-3 gap-8">
      <div>
        <strong class="text-sm text-[var(--color-text)]">${esc(THEME.siteName)}</strong>
        <p class="mt-2 leading-relaxed">${esc(THEME.tagline)}. Informational content only — statements have not been evaluated by the FDA and are not intended to diagnose, treat, cure, or prevent any disease.</p>
      </div>
      <div>
        <strong class="text-sm text-[var(--color-text)]">Categories</strong>
        <ul class="mt-2 space-y-1">${CATEGORIES.slice(1).map((c) => `<li><a href="/#catalog" class="hover:text-[var(--color-primary)]">${esc(c)}</a></li>`).join('')}</ul>
      </div>
      <div>
        <strong class="text-sm text-[var(--color-text)]">Transparency &amp; Legal</strong>
        <ul class="mt-2 space-y-1">
          <li><a href="/disclosure">Affiliate Disclosure</a></li>
          <li><a href="/privacy">Privacy Policy</a></li>
          <li><a href="/terms">Terms of Use</a></li>
          <li><a href="/rss.xml">RSS Feed</a></li>
        </ul>
      </div>
    </div>
    <div class="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-[var(--color-border)] text-center">© 2026 ${esc(THEME.siteName)} · Independent Editorial Portal · Updated ${UPDATED_AT}</div>
  </footer>

  <script>
    let activeCat = 'All';
    function filterCat(c, btn) {
      activeCat = c;
      document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      if (btn) btn.classList.add('active');
      applyFilters();
    }
    function applyFilters() {
      const q = (document.getElementById('searchBox')?.value || '').toLowerCase();
      document.querySelectorAll('.prod-card').forEach(card => {
        const okC = activeCat === 'All' || card.dataset.cat === activeCat;
        const okQ = !q || card.dataset.name.includes(q);
        card.style.display = okC && okQ ? '' : 'none';
      });
    }
    document.getElementById('searchBox')?.addEventListener('input', applyFilters);
  </script>
</body>
</html>`;

const guidesSection = extraArticles.length ? `
  <section id="guides" class="mb-10">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-extrabold border-l-4 border-[var(--color-accent)] pl-3">Editorial Buying Guides &amp; Supplement Research</h2>
    </div>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      ${extraArticles.slice(0, 9).map((a) => `
      <a href="/${esc(a.slug)}" class="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-5 shadow-sm hover:border-[var(--color-primary)] transition flex flex-col justify-between">
        <div>
          <span class="text-[11px] font-bold uppercase text-[var(--color-accent)]">Buying Guide · ${esc(a.publishedAt)}</span>
          <h3 class="text-base font-bold mt-1 mb-2 text-[var(--color-text)]">${esc(a.title)}</h3>
          <p class="text-xs text-[var(--color-muted)] leading-relaxed">${esc(a.description)}</p>
        </div>
        <span class="mt-4 text-xs font-bold text-[var(--color-primary)]">Read full guide →</span>
      </a>`).join('')}
    </div>
  </section>` : '';

const homeHtml = `
  <section class="grid lg:grid-cols-3 gap-5 mb-10">
    <a href="/${PRODUCTS[0].slug}" class="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-md group min-h-[300px] flex items-end bg-slate-900">
      <img src="${PRODUCTS[0].image}" alt="${esc(PRODUCTS[0].name)}" class="absolute inset-0 w-full h-full object-contain p-8 opacity-90 group-hover:scale-105 transition duration-500" />
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-transparent"></div>
      <div class="relative p-6 text-white">
        <span class="inline-block bg-[var(--color-primary)] text-xs font-bold px-2.5 py-1 rounded mb-2">${esc(PRODUCTS[0].category)}</span>
        <h1 class="text-2xl sm:text-4xl font-extrabold mb-2">US Dietary Supplement Reviews &amp; Buyer Guides (2026)</h1>
        <p class="text-sm text-slate-200 max-w-xl">Structured overviews of top-searched US wellness formulas — verify official labels, formats, and manufacturer pages before you buy.</p>
      </div>
    </a>
    <div class="grid gap-4">
      ${PRODUCTS.slice(1, 3).map((p) => `
      <a href="/${p.slug}" class="relative rounded-2xl overflow-hidden shadow-sm group min-h-[140px] flex items-end bg-slate-900">
        <img src="${p.image}" alt="${esc(p.name)}" loading="lazy" class="absolute inset-0 w-full h-full object-contain p-4 opacity-90 group-hover:scale-105 transition duration-500" />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-transparent"></div>
        <div class="relative p-4 text-white">
          <span class="text-[11px] font-bold uppercase text-teal-300">${esc(p.badge)} · ${esc(p.category)}</span>
          <h2 class="text-lg font-bold">${esc(p.name)} Review</h2>
        </div>
      </a>`).join('')}
    </div>
  </section>

  <section id="catalog" class="mb-10">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-extrabold border-l-4 border-[var(--color-primary)] pl-3">Featured Supplement Reviews (${PRODUCTS.length} Verified Formulas)</h2>
    </div>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      ${PRODUCTS.map((p) => `
      <article class="prod-card bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between" data-cat="${esc(p.category)}" data-name="${esc((p.name + ' ' + p.category + ' ' + p.format + ' ' + p.summary).toLowerCase())}">
        <div>
          <div class="h-48 overflow-hidden relative bg-white p-4 flex items-center justify-center border-b border-[var(--color-border)]">
            <img src="${p.image}" alt="${esc(p.name)}" loading="lazy" class="w-full h-full object-contain" />
            <span class="absolute top-3 left-3 bg-[var(--color-primary)] text-white text-[11px] font-bold px-2.5 py-1 rounded-full">${esc(p.badge)}</span>
          </div>
          <div class="p-5">
            <div class="text-xs font-bold text-[var(--color-primary)] mb-1">${esc(p.category)} · ${esc(p.format)}</div>
            <h3 class="text-lg font-bold mb-2">${esc(p.name)}</h3>
            <p class="text-sm text-[var(--color-muted)] leading-relaxed">${esc(p.summary)}</p>
          </div>
        </div>
        <div class="px-5 pb-5 flex gap-2">
          <a href="/${p.slug}" class="flex-1 text-center border border-[var(--color-border)] text-sm font-semibold py-2 rounded-lg hover:bg-slate-50">Read Review</a>
          <a href="${esc(p.url)}" rel="nofollow sponsored" target="_blank" class="flex-1 text-center btn-primary text-sm font-semibold py-2 rounded-lg">Official Site →</a>
        </div>
      </article>`).join('')}
    </div>
  </section>
  ${guidesSection}`;

fs.writeFileSync(path.join(outDir, 'index.html'), layout(`${THEME.siteName} — US Supplement Reviews & Buyer Guides (2026)`, THEME.tagline, '/', homeHtml));

for (const p of PRODUCTS) {
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 3);
  const schema = `<script type="application/ld+json">${JSON.stringify([
    { '@context': 'https://schema.org', '@type': 'Product', name: p.name, category: p.category, image: p.image, description: p.summary },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${THEME.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: p.category, item: `${THEME.siteUrl}/#catalog` },
      { '@type': 'ListItem', position: 3, name: p.name, item: `${THEME.siteUrl}/${p.slug}` }
    ]},
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: `What is ${p.name} formulated for?`, acceptedAnswer: { '@type': 'Answer', text: p.summary } },
      { '@type': 'Question', name: `Where can I check current pricing, ingredients, and refund terms for ${p.name}?`, acceptedAnswer: { '@type': 'Answer', text: `Always check the official manufacturer page linked on this review for up-to-date supplement facts, bundle options, and return guarantees.` } },
      { '@type': 'Question', name: `Should I talk to a doctor before taking ${p.name}?`, acceptedAnswer: { '@type': 'Answer', text: `Yes. Dietary supplements are not intended to diagnose, treat, cure, or prevent any disease. Always consult a qualified healthcare professional before starting any new supplement.` } }
    ]}
  ])}</script>`;

  const detailHtml = `
    <nav class="text-xs text-[var(--color-muted)] mb-4"><a href="/" class="hover:text-[var(--color-primary)]">Home</a> › <span>${esc(p.category)}</span> › <strong>${esc(p.name)}</strong></nav>
    <article class="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto shadow-sm">
      <div class="grid md:grid-cols-2 gap-8 items-center mb-8">
        <div class="bg-white border border-[var(--color-border)] rounded-xl p-6 flex items-center justify-center h-64">
          <img src="${p.image}" alt="${esc(p.name)}" class="max-h-56 object-contain" />
        </div>
        <div>
          <span class="inline-block bg-[var(--color-highlight)] text-[var(--color-primary)] text-xs font-bold px-3 py-1 rounded-full mb-3">${esc(p.category)} · ${esc(p.format)}</span>
          <h1 class="text-3xl font-extrabold mb-3">${esc(p.name)} Review (2026)</h1>
          <p class="text-sm text-[var(--color-muted)] mb-5 leading-relaxed">${esc(p.summary)}</p>
          <a href="${esc(p.url)}" rel="nofollow sponsored" target="_blank" class="inline-block btn-primary font-bold px-6 py-3 rounded-lg">Visit Official Manufacturer Page →</a>
          <p class="text-[11px] text-slate-400 mt-2">Affiliate link: we may earn a commission at no extra cost to you.</p>
        </div>
      </div>

      <section class="mb-8">
        <h2 class="text-xl font-bold mb-3">Key Overview Highlights</h2>
        <ul class="list-disc pl-5 space-y-2 text-sm text-slate-700">
          ${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
        </ul>
      </section>

      <section class="mb-8 bg-slate-50 border border-[var(--color-border)] rounded-xl p-5">
        <h2 class="text-lg font-bold mb-2">Important Buyer &amp; Safety Checklist</h2>
        <p class="text-sm text-slate-600 leading-relaxed">Before purchasing any dietary supplement online, review the complete Supplement Facts panel, serving directions, allergen warnings, and refund policy directly on the official vendor website. This editorial overview is for informational purposes only and does not replace professional medical advice.</p>
      </section>

      <section class="mb-8">
        <h2 class="text-xl font-bold mb-3">Frequently Asked Questions</h2>
        <div class="space-y-3 text-sm">
          <details class="border border-[var(--color-border)] rounded-lg p-4" open>
            <summary class="font-bold cursor-pointer">What is ${esc(p.name)} formulated for?</summary>
            <p class="mt-2 text-slate-600">${esc(p.summary)}</p>
          </details>
          <details class="border border-[var(--color-border)] rounded-lg p-4">
            <summary class="font-bold cursor-pointer">Where can I verify ingredients and current pricing?</summary>
            <p class="mt-2 text-slate-600">Pricing, multi-bottle packages, and ingredient labels can change over time. Always verify the latest details directly on the official manufacturer page linked above.</p>
          </details>
          <details class="border border-[var(--color-border)] rounded-lg p-4">
            <summary class="font-bold cursor-pointer">Is this medical advice?</summary>
            <p class="mt-2 text-slate-600">No. Statements regarding dietary supplements have not been evaluated by the FDA and are not intended to diagnose, treat, cure, or prevent any disease.</p>
          </details>
        </div>
      </section>

      ${related.length ? `
      <section class="pt-6 border-t border-[var(--color-border)]">
        <h2 class="text-lg font-bold mb-4">More Formulas in ${esc(p.category)}</h2>
        <div class="grid sm:grid-cols-3 gap-4">
          ${related.map((r) => `
          <a href="/${r.slug}" class="border border-[var(--color-border)] rounded-xl p-4 hover:border-[var(--color-primary)] transition">
            <div class="text-xs font-bold text-[var(--color-primary)] mb-1">${esc(r.badge)}</div>
            <div class="font-bold text-sm mb-1">${esc(r.name)}</div>
            <div class="text-xs text-slate-500">Read review →</div>
          </a>`).join('')}
        </div>
      </section>` : ''}
    </article>`;

  fs.writeFileSync(path.join(outDir, `${p.slug}.html`), layout(`${p.name} Review (2026) — Overview & Official Info | ${THEME.siteName}`, p.summary, `/${p.slug}.html`, detailHtml, schema));
}

for (const a of extraArticles) {
  fs.writeFileSync(path.join(outDir, `${a.slug}.html`), layout(`${a.title} | ${THEME.siteName}`, a.description, `/${a.slug}.html`, `
    <nav class="text-xs text-[var(--color-muted)] mb-4"><a href="/" class="hover:text-[var(--color-primary)]">Home</a> › <a href="/#guides" class="hover:text-[var(--color-primary)]">Buying Guides</a> › <strong>${esc(a.title)}</strong></nav>
    <article class="bg-white border border-[var(--color-border)] rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto shadow-sm">
      <h1 class="text-3xl font-extrabold mb-3">${esc(a.title)}</h1>
      <p class="text-xs text-slate-400 mb-6">Published ${esc(a.publishedAt)} · Editorial Guide</p>
      <div class="space-y-4 text-slate-700 leading-relaxed">${a.html}</div>
      <div class="mt-8 pt-6 border-t border-[var(--color-border)]">
        <a href="/#catalog" class="inline-block btn-primary font-bold px-5 py-2.5 rounded-lg text-sm">Browse All ${PRODUCTS.length} Supplement Reviews →</a>
      </div>
    </article>`));
}

fs.writeFileSync(path.join(outDir, 'disclosure.html'), layout(`Affiliate Disclosure | ${THEME.siteName}`, 'Affiliate transparency disclosure', '/disclosure.html', `<section class="bg-white border rounded-2xl p-8 max-w-3xl mx-auto space-y-3"><h1 class="text-2xl font-bold">Affiliate Disclosure</h1><p class="text-slate-600 text-sm leading-relaxed">${esc(THEME.siteName)} participates in affiliate marketing programs (including Digistore24). When you click a link to an official manufacturer page and complete a purchase, we may earn a commission at no additional cost to you. We never invent prices, discounts, or clinical claims.</p></section>`));
fs.writeFileSync(path.join(outDir, 'privacy.html'), layout(`Privacy Policy | ${THEME.siteName}`, 'Privacy Policy', '/privacy.html', `<section class="bg-white border rounded-2xl p-8 max-w-3xl mx-auto"><h1 class="text-2xl font-bold mb-4">Privacy Policy</h1><p class="text-slate-600 text-sm">We respect visitor privacy and do not collect personal health data. External vendor sites operate under their own privacy policies.</p></section>`));
fs.writeFileSync(path.join(outDir, 'terms.html'), layout(`Terms of Use | ${THEME.siteName}`, 'Terms of Use', '/terms.html', `<section class="bg-white border rounded-2xl p-8 max-w-3xl mx-auto"><h1 class="text-2xl font-bold mb-4">Terms of Use</h1><p class="text-slate-600 text-sm">All content is informational only and does not constitute medical advice. Always consult a qualified healthcare professional before using dietary supplements.</p></section>`));

const urls = ['/', ...PRODUCTS.map((p) => `/${p.slug}`), ...extraArticles.map((a) => `/${a.slug}`), '/disclosure', '/privacy', '/terms'];
fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${THEME.siteUrl}${u}</loc><lastmod>${UPDATED_AT}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${THEME.siteUrl}/sitemap.xml\n`);
fs.writeFileSync(path.join(outDir, `${THEME.indexNowKey}.txt`), `${THEME.indexNowKey}\n`);
fs.writeFileSync(path.join(outDir, 'ads.txt'), `google.com, ${THEME.adsenseId.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`);
fs.writeFileSync(path.join(outDir, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(THEME.siteName)}</title><link>${THEME.siteUrl}/</link><description>${esc(THEME.tagline)}</description><language>en-us</language>${extraArticles.slice(0, 10).map((a) => `<item><title>${esc(a.title)}</title><link>${THEME.siteUrl}/${esc(a.slug)}</link><description>${esc(a.description)}</description></item>`).join('')}</channel></rss>\n`);
console.log(`VitalBio Review generated successfully (${urls.length} URLs)!`);
