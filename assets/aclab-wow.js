/* ==========================================================================
   The AC Lab — Royal 3D Exhibition Showcase (Real Cutout Products + IP)
   - Uses REAL official AC Lab x SciSeelt product cutouts (assets/products/*.webp)
     with backgrounds cleanly removed to true alpha transparency!
   - Interactive 3D Multi-Plane Stage (mouse/touch 3D tilt, auto 3D orbit,
     dynamic directional 3D shadow, moving studio specular glare)
   - Embossed Ivory & Champagne-Gold Official Petty-Patent Certificate Visual
   - 3-Step Research (DOI) -> IP -> Product story curated by Nong Genome
   ========================================================================== */
(() => {
  'use strict';
  if (window.__ACLAB_SSG) return;
  if (window.__ACLAB_WOW_MOUNTED) return;
  window.__ACLAB_WOW_MOUNTED = true;

  const scriptSrc = document.currentScript?.src
    || document.querySelector('script[src*="aclab-wow.js"]')?.src
    || document.querySelector('script[src*="nong-genome.js"]')?.src
    || '';
  let rootURL;
  try {
    rootURL = scriptSrc ? new URL('../', scriptSrc).href : new URL('./', document.baseURI).href;
  } catch (_) {
    rootURL = './';
  }
  const siteURL = rel => {
    try { return new URL(rel, rootURL).href; }
    catch (_) { return rel; }
  };

  const getLang = () => (document.documentElement.lang || '').toLowerCase().startsWith('th') ? 'th' : 'en';
  const patentsPageURL = lang => siteURL(lang === 'th' ? 'th/patents/index.html' : 'en/patents/index.html');
  const portfolioURL = () => siteURL('portfolio/index.html');
  const shopURL = () => siteURL('shop/index.html');
  const genomeLogo = () => siteURL('assets/nong-genome-logo-128.png');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // All 8 REAL transparent-cutout products from official AC Lab x SciSeelt + verified IP & DOIs
  const EXHIBITS = [
    {
      id: 'wonwi',
      group: 'supplement',
      featured: true,
      cutout: 'assets/products/nat-wonwi.webp',
      sciseeitUrl: 'https://sciseeit.kku.ac.th/natwonwi/',
      tradeName: 'Nat WonWi',
      tradeSub: { th: 'ผลิตภัณฑ์เสริมอาหารสมุนไพรเสริมสร้างคอลลาเจน · 60 แคปซูล', en: 'Herbal Collagen-Support Dietary Supplement · 60 Capsules' },
      kind: 'granted',
      certKind: { th: 'อนุสิทธิบัตร', en: 'PETTY PATENT' },
      badge: { th: 'อนุสิทธิบัตร (ได้รับแล้ว)', en: 'Granted Petty Patent' },
      ipNo: '26211',
      ipDate: { th: '21 สิงหาคม 2568', en: '21 Aug 2025' },
      ipTitle: { th: 'สูตรสมุนไพรเสริมสร้างคอลลาเจน', en: 'Herbal collagen-support formula' },
      reg: 'อย. 20-1-13451-5-0110',
      research: {
        plant: { th: 'ลูกยอ (Morinda citrifolia) · ใบหม่อน · ใบบัวบก', en: 'Noni (Morinda citrifolia) · Mulberry · Centella' },
        detail: { th: 'วิจัยการแสดงออกของยีนสร้างคอลลาเจนชนิดที่ 2 ในเซลล์ไฟโบรบลาสต์มนุษย์ด้วย qRT-PCR', en: 'qRT-PCR gene-expression study confirming Type II collagen synthesis in human fibroblasts.' },
        doi: { label: 'HAYATI J. Biosci. (2023) · DOI ↗', url: 'https://doi.org/10.4308/hjb.30.6.1194-1200' }
      },
      genomeNote: {
        th: 'ผลงานชิ้นเอกที่เชื่อมเปเปอร์วิจัยยีนคอลลาเจนลูกยอปี 2023 ตรงสู่อนุสิทธิบัตรเลขที่ 26211 และผลิตภัณฑ์จริง Nat WonWi ค่ะ',
        en: 'A signature bench-to-shelf achievement connecting our 2023 collagen gene paper directly to Granted Petty Patent 26211 and Nat WonWi.'
      }
    },
    {
      id: 'olea',
      group: 'supplement',
      featured: true,
      cutout: 'assets/products/nat-olea.webp',
      sciseeitUrl: 'https://sciseeit.kku.ac.th/natolea/',
      tradeName: 'Nat OleA',
      tradeSub: { th: 'ผลิตภัณฑ์โอลีเอไมด์ในน้ำมันรำข้าว · 40 แคปซูล · ดูแลการนอนหลับลึก', en: 'Rice-Bran-Oil Oleamide Supplement · 40 Capsules · Deep Sleep' },
      kind: 'granted',
      certKind: { th: 'อนุสิทธิบัตร', en: 'PETTY PATENT' },
      badge: { th: 'อนุสิทธิบัตร (ได้รับแล้ว)', en: 'Granted Petty Patent' },
      ipNo: '19554',
      ipDate: { th: '30 มีนาคม 2565', en: '30 Mar 2022' },
      ipTitle: { th: 'ผลิตภัณฑ์โอลีเอไมด์ในน้ำมันรำข้าว', en: 'Rice-bran-oil oleamide product' },
      reg: 'อย. 20-1-13451-5-0086',
      research: {
        plant: { th: 'น้ำมันรำข้าวไทย (Oryza sativa) · สารโอลีเอไมด์ธรรมชาติ', en: 'Thai Rice Bran Oil (Oryza sativa) · Natural Oleamide' },
        detail: { th: 'สกัดและพัฒนาสูตรสารโอลีเอไมด์ธรรมชาติที่ช่วยดูแลสมองและส่งเสริมคุณภาพการนอนหลับลึก', en: 'Phytochemical extraction of natural oleamide supporting brain wellness & deep sleep.' },
        doi: null
      },
      genomeNote: {
        th: 'อนุสิทธิบัตรเลขที่ 19554 ที่ต่อยอดสารโอลีเอไมด์จากน้ำมันรำข้าวไทยสู่ผลิตภัณฑ์เสริมอาหาร Nat OleA ขึ้นทะเบียน อย. เรียบร้อยค่ะ',
        en: 'Granted Petty Patent 19554 translating natural Thai rice-bran oleamide into the FDA-registered Nat OleA supplement.'
      }
    },
    {
      id: 'hair-serum',
      group: 'cosmeceutical',
      featured: true,
      cutout: 'assets/products/nat-hair-serum.webp',
      sciseeitUrl: 'https://sciseeit.kku.ac.th/nathairserum/',
      tradeName: 'Nat Hair Serum',
      tradeSub: { th: 'ซีรั่มบำรุงเส้นผมและหนังศีรษะจากงานวิจัย KKU-SCI · 50 ml · ฿1,190', en: 'KKU-SCI Botanical Hair & Scalp Serum · 50 ml · ฿1,190' },
      kind: 'patent',
      certKind: { th: 'คำขอสิทธิบัตร', en: 'PATENT FILING' },
      badge: { th: 'คำขอสิทธิบัตรการประดิษฐ์', en: 'Patent Application' },
      ipNo: '2001000059',
      ipDate: { th: '15 พฤศจิกายน 2562', en: '15 Nov 2019' },
      ipTitle: { th: 'สูตรซีรั่มบำรุงเส้นผมและหนังศีรษะ', en: 'Hair and scalp nourishing serum formula' },
      reg: 'จดแจ้ง 20-1-6400028970',
      research: {
        plant: { th: 'สารสกัดใบมะกรูด (Citrus hystrix) & พืชสมุนไพรไทย (KKU-SCI)', en: 'Citrus hystrix & Thai Botanical Extracts (KKU-SCI)' },
        detail: { th: 'คัดกรองสารพฤกษเคมีบำรุงรากผมและผ่านการทดสอบความปลอดภัยระดับเซลล์และดีเอ็นเอ', en: 'Phytochemical follicular screening validated with cellular & DNA safety assays.' },
        doi: null
      },
      genomeNote: {
        th: 'ผลิตภัณฑ์เรือธงยอดนิยมของ AC Lab × SciSeelt ยื่นคำขอสิทธิบัตร 2001000059 และวางจำหน่ายจริงในชื่อ Nat Hair Serum ค่ะ',
        en: 'Our bestselling flagship hair serum backed by Patent Application 2001000059 and commercialized via AC Lab × SciSeelt.'
      }
    },
    {
      id: 'sunscreen',
      group: 'cosmeceutical',
      featured: true,
      cutout: 'assets/products/nat-epa-sunscreen.webp',
      sciseeitUrl: 'https://sciseeit.kku.ac.th/nat-epa-sunscreen/',
      tradeName: 'Nat EPA Sunscreen',
      tradeSub: { th: 'ครีมกันแดดสารสกัดผลยอและใบมะหาด SPF50+ PA++++ · 50 ml', en: 'Noni & Lakoocha Botanical Sunscreen SPF50+ PA++++ · 50 ml' },
      kind: 'petty-app',
      certKind: { th: 'คำขออนุสิทธิบัตร', en: 'PETTY-PATENT APP' },
      badge: { th: 'คำขออนุสิทธิบัตร', en: 'Petty-Patent App' },
      ipNo: '2303000724',
      ipDate: { th: '14 มีนาคม 2566', en: '14 Mar 2023' },
      ipTitle: { th: 'สูตรครีมกันแดดผลยอและใบมะหาด', en: 'Sunscreen formula with noni fruit & lakoocha leaves' },
      reg: 'จดแจ้ง 40-1-6700006088',
      research: {
        plant: { th: 'ผลยอ (Morinda citrifolia) · ใบมะหาด (Artocarpus lakoocha)', en: 'Morinda citrifolia · Artocarpus lakoocha' },
        detail: { th: 'ผสานสารต้านอนุมูลอิสระจากพืชที่ช่วยกระตุ้นคอลลาเจนร่วมกับสารกันแดดกายภาพ SPF50+ PA++++', en: 'Synergizes collagen-supporting botanical antioxidants with mineral UV filters.' },
        doi: { label: 'Morinda Study · DOI ↗', url: 'https://doi.org/10.4308/hjb.30.6.1194-1200' }
      },
      genomeNote: {
        th: 'ครีมกันแดด มข. ลายไดโนเสาร์สูตรผลยอและใบมะหาด ยื่นคำขออนุสิทธิบัตร 2303000724 และจดแจ้งเลขที่ 40-1-6700006088 แล้วค่ะ',
        en: 'KKU’s signature botanical SPF50+ PA++++ sunscreen uniting noni & lakoocha extracts under Filing 2303000724.'
      }
    },
    {
      id: 'onec',
      group: 'supplement',
      featured: false,
      cutout: 'assets/products/nat-onec.webp',
      sciseeitUrl: 'https://sciseeit.kku.ac.th/natonec/',
      tradeName: 'Nat OneC',
      tradeSub: { th: 'ผลิตภัณฑ์เสริมอาหารลดความอยากอาหารและคอเลสเตอรอล · 90 แคปซูล', en: 'Appetite & Cholesterol Balance Botanical Supplement · 90 Capsules' },
      kind: 'granted',
      certKind: { th: 'อนุสิทธิบัตร', en: 'PETTY PATENT' },
      badge: { th: 'อนุสิทธิบัตร (ได้รับแล้ว)', en: 'Granted Petty Patent' },
      ipNo: '23068',
      ipDate: { th: '20 ธันวาคม 2564', en: '20 Dec 2021' },
      ipTitle: { th: 'ผลิตภัณฑ์ลดความอยากอาหารและคอเลสเตอรอล', en: 'Appetite- & cholesterol-reducing product' },
      reg: 'อย. 20-1-13451-5-0101',
      research: {
        plant: { th: 'ผักบุ้ง · ใบชา · ส้มแขก (Water spinach · Tea · Garcinia)', en: 'Water spinach · Tea · Garcinia' },
        detail: { th: 'พิสูจน์ฤทธิ์ยับยั้งเอนไซม์ pancreatic cholesterol esterase และ lipase จากสารสกัดพืชไทย', en: 'High inhibition efficacy against pancreatic cholesterol esterase & lipase enzymes.' },
        doi: { label: 'Asian J. Agric. Biol. (2023) · DOI ↗', url: 'https://doi.org/10.35495/ajab.2023.041' }
      },
      genomeNote: {
        th: 'งานวิจัยยับยั้งเอนไซม์ไขมันปี 2023 รองรับสูตรที่ได้รับอนุสิทธิบัตรเลขที่ 23068 และต่อยอดเป็น Nat OneC ค่ะ',
        en: 'Our 2023 lipid-enzyme inhibition study backs Granted Petty Patent 23068 and the registered Nat OneC capsule.'
      }
    },
    {
      id: 'shampoo',
      group: 'cosmeceutical',
      featured: false,
      cutout: 'assets/products/nat-hair-shampoo.webp',
      sciseeitUrl: 'https://sciseeit.kku.ac.th/nathairshampoo/',
      tradeName: 'Nat Hair Shampoo',
      tradeSub: { th: 'แชมพูสารสกัดใบมะกรูดและสมุนไพรบำรุงรากผม · 260 ml', en: 'Petty-Patent Protected Botanical Hair & Scalp Shampoo · 260 ml' },
      kind: 'granted',
      certKind: { th: 'อนุสิทธิบัตร', en: 'PETTY PATENT' },
      badge: { th: 'อนุสิทธิบัตร (ได้รับแล้ว)', en: 'Granted Petty Patent' },
      ipNo: '21065',
      ipDate: { th: '7 มีนาคม 2566', en: '7 Mar 2023' },
      ipTitle: { th: 'สูตรแชมพูสระผมจากสารสกัดสมุนไพร', en: 'Herbal shampoo formula' },
      reg: 'จดแจ้ง 20-1-6400028990',
      research: {
        plant: { th: 'สารสกัดใบมะกรูด (Citrus hystrix) & สมุนไพรบำรุงหนังศีรษะ', en: 'Citrus hystrix & Scalp-Nourishing Botanicals' },
        detail: { th: 'คัดกรองสารพฤกษเคมีที่อ่อนโยนและผ่านการประเมินความปลอดภัยก่อนขึ้นสูตรจริง', en: 'Gentle phytochemical formula validated for scalp compatibility.' },
        doi: null
      },
      genomeNote: {
        th: 'ได้รับอนุสิทธิบัตรเลขที่ 21065 และจดแจ้งเป็น Nat Hair Shampoo ใช้ควบคู่กับ Nat Hair Serum ได้ลงตัวค่ะ',
        en: 'Protected under Granted Petty Patent 21065 and formulated to pair seamlessly with Nat Hair Serum.'
      }
    },
    {
      id: 'cleansing-gel',
      group: 'cosmeceutical',
      featured: false,
      cutout: 'assets/products/nat-epc-cleansing-gel.webp',
      sciseeitUrl: 'https://sciseeit.kku.ac.th/nat-epc-cleansing-gel/',
      tradeName: 'Nat EPC Cleansing Gel',
      tradeSub: { th: 'เจลล้างหน้าสารสกัดลูกยอ ชาเขียว และว่านหางจระเข้ · 100 ml', en: 'Botanical Facial Cleansing Gel (Noni · Green Tea · Aloe) · 100 ml' },
      kind: 'petty-app',
      certKind: { th: 'คำขออนุสิทธิบัตร', en: 'PETTY-PATENT APP' },
      badge: { th: 'คำขออนุสิทธิบัตร', en: 'Petty-Patent App' },
      ipNo: '2403002488',
      ipDate: { th: '8 สิงหาคม 2567', en: '8 Aug 2024' },
      ipTitle: { th: 'เจลล้างหน้าจากสารสกัดพืช', en: 'Plant-extract facial cleansing gel' },
      reg: 'จดแจ้ง 40-16700005985',
      research: {
        plant: { th: 'ลูกยอ (Morinda) · ชาเขียว (Camellia sinensis) · ว่านหางจระเข้', en: 'Morinda citrifolia · Camellia sinensis · Aloe vera' },
        detail: { th: 'พัฒนาสูตรทำความสะอาดผิวหน้าอ่อนโยน ปราศจากสารซัลเฟตรุนแรง ผ่านทดสอบความคงตัว', en: 'Gentle sulfate-free botanical cleanser validated for dermal mildness.' },
        doi: null
      },
      genomeNote: {
        th: 'เจลล้างหน้าสูตรอ่อนโยนจากสารสกัดพืช 3 ชนิด ยื่นคำขออนุสิทธิบัตร 2403002488 และจดแจ้งเลขที่ 40-16700005985 ค่ะ',
        en: 'Triple-extract botanical facial cleanser under Petty-Patent Filing 2403002488.'
      }
    },
    {
      id: 'rhynole',
      group: 'supplement',
      featured: false,
      cutout: 'assets/products/nat-rhynolea.webp',
      sciseeitUrl: 'https://sciseeit.kku.ac.th/nat-rhynolea/',
      tradeName: 'Nat RhynoleA',
      tradeSub: { th: 'แคปซูลสารสกัดใบกระทุ่มเนินและผักบุ้ง · 20 แคปซูล · ช่วยการนอนหลับ', en: 'Kratum Noen & Water-Spinach Capsule · 20 Caps · Sleep Support' },
      kind: 'patent',
      certKind: { th: 'คำขอสิทธิบัตร', en: 'PATENT FILING' },
      badge: { th: 'คำขอสิทธิบัตรการประดิษฐ์', en: 'Patent Application' },
      ipNo: '2501001075',
      ipDate: { th: '19 กุมภาพันธ์ 2568', en: '19 Feb 2025' },
      ipTitle: { th: 'สูตรแคปซูลใบกระทุ่มเนินและผักบุ้ง', en: 'Kratum Noen & water-spinach capsule formula' },
      reg: 'จดทะเบียนยา · PharmCare MSU',
      research: {
        plant: { th: 'ใบกระทุ่มเนิน (Mitragyna rotundifolia) · ผักบุ้ง (Ipomoea aquatica)', en: 'Mitragyna rotundifolia · Ipomoea aquatica' },
        detail: { th: 'ระบุเอกลักษณ์พืชเชิงโมเลกุล วิเคราะห์พฤกษเคมี และศึกษาฤทธิ์ช่วยคุณภาพการนอนหลับ', en: 'Molecular identification, phytochemistry & sleep-support bioactivity.' },
        doi: null
      },
      genomeNote: {
        th: 'นวัตกรรมระดับคำขอสิทธิบัตรปี 2568 (2501001075) ผสานกระทุ่มเนินและผักบุ้ง พร้อมความร่วมมือขึ้นทะเบียนยากับ มมส. ค่ะ',
        en: 'Our 2025 Patent Application (2501001075) translating Mitragyna & Ipomoea research with PharmCare MSU.'
      }
    }
  ];

  const GOLD_SEAL_SVG = `
    <svg class="acw-foil-seal" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="acwSealGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#f8e6ba"/>
          <stop offset="55%" stop-color="#cfa553"/>
          <stop offset="100%" stop-color="#8f6621"/>
        </radialGradient>
      </defs>
      <path d="M32 3 L37 9 L45 7 L47 15 L55 17 L53 25 L60 32 L53 39 L55 47 L47 49 L45 57 L37 55 L32 61 L27 55 L19 57 L17 49 L9 47 L11 39 L4 32 L11 25 L9 17 L17 15 L19 7 L27 9 Z" fill="url(#acwSealGrad)"/>
      <circle cx="32" cy="32" r="20" fill="none" stroke="#fff7df" stroke-width="1" stroke-dasharray="2 2"/>
      <circle cx="32" cy="32" r="15" fill="none" stroke="#fff7df" stroke-width="0.9"/>
      <path d="M25 32.5 L30 37.5 L40 26.5" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;

  const CERT_CREST_SVG = `
    <svg class="acw-cert-crest" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="20" cy="20" r="18" stroke="#c59c4e" stroke-width="1.2"/>
      <circle cx="20" cy="20" r="13.5" stroke="#c59c4e" stroke-width="0.7" stroke-dasharray="2 2"/>
      <path d="M20 9 C24.5 14 25.5 21 20 29 C14.5 21 15.5 14 20 9 Z" fill="#efe2c2" stroke="#9a702c" stroke-width="1.1"/>
      <path d="M20 12 L20 27" stroke="#9a702c" stroke-width="0.9"/>
    </svg>
  `;

  function askGenome(promptText) {
    if (window.ACLabNongGenome && typeof window.ACLabNongGenome.ask === 'function') {
      window.ACLabNongGenome.ask(promptText);
    } else {
      const fab = document.querySelector('.ng-fab');
      if (fab) fab.click();
    }
  }

  /* ------------------------------------------------------------------------
     1. Minimal Scroll Progress Bar
     ------------------------------------------------------------------------ */
  function mountProgressBar() {
    if (document.getElementById('acw-progress')) return;
    const bar = document.createElement('div');
    bar.id = 'acw-progress';
    bar.className = 'acw-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      bar.style.width = pct.toFixed(2) + '%';
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------------
     2. Unlock "Product / ผลิตภัณฑ์" Route Across All Pages -> Portfolio
     ------------------------------------------------------------------------ */
  function unlockProductRoutes() {
    const target = portfolioURL();
    const syncLinks = () => {
      document.querySelectorAll('[data-route="product"]').forEach(el => {
        if (el.tagName === 'A') el.setAttribute('href', target);
      });
    };
    syncLinks();
    document.addEventListener('aclab:language', () => setTimeout(syncLinks, 40));

    document.addEventListener('click', e => {
      const link = e.target.closest?.('[data-route="product"]');
      if (!link) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      window.location.href = target;
    }, true);
  }

  /* ------------------------------------------------------------------------
     3. Interactive 3D Pedestal Physics Engine (Spring-Damped Mouse + Drag + Auto-3D)
     ------------------------------------------------------------------------ */
  let animFrameId = 0;
  let auto3D = !reducedMotion;

  function attach3DPhysics(pedestal) {
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = 0;
    }
    if (!pedestal || reducedMotion) return;

    let targetRX = 2, targetRY = -5;
    let curRX = 0, curRY = 0;
    let isPointerInside = false;
    let isDragging = false;
    let dragStartX = 0, dragStartY = 0;
    let dragBaseRY = 0, dragBaseRX = 0;

    const setFromPointer = (clientX, clientY) => {
      const r = pedestal.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((clientX - r.left) / r.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((clientY - r.top) / r.height) * 2 - 1));
      targetRY = nx * 20;
      targetRX = -ny * 12;
      pedestal.style.setProperty('--gx', (50 + nx * 36).toFixed(1) + '%');
      pedestal.style.setProperty('--gy', (42 + ny * 32).toFixed(1) + '%');
    };

    pedestal.addEventListener('pointerenter', () => { isPointerInside = true; });
    pedestal.addEventListener('pointerleave', () => {
      isPointerInside = false;
      isDragging = false;
      if (!auto3D) { targetRX = 0; targetRY = 0; }
    });
    pedestal.addEventListener('pointermove', e => {
      if (isDragging) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        targetRY = Math.max(-32, Math.min(32, dragBaseRY + dx * 0.24));
        targetRX = Math.max(-18, Math.min(18, dragBaseRX - dy * 0.16));
      } else if (e.pointerType === 'mouse') {
        setFromPointer(e.clientX, e.clientY);
      }
    });
    pedestal.addEventListener('pointerdown', e => {
      if (e.target.closest('button, a')) return;
      isDragging = true;
      isPointerInside = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragBaseRY = curRY;
      dragBaseRX = curRX;
    });
    window.addEventListener('pointerup', () => { isDragging = false; }, { passive: true });

    const tick = now => {
      if (!document.body.contains(pedestal)) {
        animFrameId = 0;
        return;
      }
      if (auto3D && !isPointerInside && !isDragging) {
        const t = now * 0.0011;
        targetRY = Math.sin(t) * 14;
        targetRX = Math.cos(t * 0.72) * 5.5;
        pedestal.style.setProperty('--gx', (50 + Math.sin(t) * 24).toFixed(1) + '%');
        pedestal.style.setProperty('--gy', (36 + Math.cos(t * 0.72) * 14).toFixed(1) + '%');
      }
      curRX += (targetRX - curRX) * 0.095;
      curRY += (targetRY - curRY) * 0.095;

      pedestal.style.setProperty('--rx', curRX.toFixed(2) + 'deg');
      pedestal.style.setProperty('--ry', curRY.toFixed(2) + 'deg');
      // Shift directional 3D drop-shadow opposite to 3D tilt angle
      pedestal.style.setProperty('--dx', (-curRY * 0.85).toFixed(1) + 'px');
      pedestal.style.setProperty('--sx', (-curRY * 1.1).toFixed(1) + 'px');
      pedestal.style.setProperty('--ss', (1 - Math.abs(curRX) * 0.006).toFixed(3));

      animFrameId = requestAnimationFrame(tick);
    };
    animFrameId = requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     4. Homepage Royal 3D Exhibition Gallery (Real Cutout Products + Embossed IP)
     ------------------------------------------------------------------------ */
  let activeGroup = 'featured';
  let activeId = 'wonwi';

  function getShelfList() {
    if (activeGroup === 'supplement') return EXHIBITS.filter(e => e.group === 'supplement');
    if (activeGroup === 'cosmeceutical') return EXHIBITS.filter(e => e.group === 'cosmeceutical');
    return EXHIBITS.filter(e => e.featured);
  }

  function renderGallery(section, lang) {
    const isTh = lang === 'th';
    const shelf = getShelfList();
    const current = EXHIBITS.find(e => e.id === activeId) || shelf[0] || EXHIBITS[0];
    const badgeCls = current.kind === 'granted' ? '' : (current.kind === 'patent' ? ' is-blue' : ' is-teal');
    const isLongNo = current.ipNo.length > 6;
    const cutoutSrc = siteURL(current.cutout);
    const curIndex = EXHIBITS.findIndex(e => e.id === current.id);
    const counterLabel = `${String(curIndex + 1).padStart(2, '0')} / ${String(EXHIBITS.length).padStart(2, '0')}`;

    section.innerHTML = `
      <div class="wrap">
        <div class="acw-gal-head">
          <div>
            <span class="acw-gal-eyebrow">${isTh ? 'จากงานวิจัยสู่ทรัพย์สินทางปัญญาและผลิตภัณฑ์จริง' : 'Translational Research Exhibition'}</span>
            <h2 class="acw-gal-title">
              ${isTh
                ? 'งานวิจัย <em>อนุสิทธิบัตร</em><br>และผลิตภัณฑ์จริงในรูปแบบ 3 มิติ'
                : 'Research, <em>Patented Formulas</em><br>&amp; Real Products in 3D.'}
            </h2>
            <p class="acw-gal-lede">
              ${isTh
                ? 'ทุกผลิตภัณฑ์จาก The AC Lab เชื่อมโยงหลักฐานครบทั้ง 3 ขั้นตอน — งานวิจัยพืชในห้องปฏิบัติการ สิทธิบัตรและอนุสิทธิบัตรที่คุ้มครองสูตร และผลิตภัณฑ์จริงที่ขึ้นทะเบียน อย. / ทะเบียนยา'
                : 'Every product carries an unbroken evidence trail — from Khon Kaen University plant research through granted petty patents to Thai FDA-registered formulations.'}
            </p>
          </div>
          <div class="acw-gal-stats" aria-label="${isTh ? 'สรุปตัวเลขผลงาน' : 'Portfolio summary'}">
            <div class="acw-stat-unit is-gold">
              <strong>13</strong>
              <span>${isTh ? 'สิทธิบัตร & อนุสิทธิบัตร' : 'IP Records'}</span>
            </div>
            <div class="acw-stat-div" aria-hidden="true"></div>
            <div class="acw-stat-unit">
              <strong>05</strong>
              <span>${isTh ? 'อนุสิทธิบัตรอนุมัติแล้ว' : 'Granted Petty'}</span>
            </div>
            <div class="acw-stat-div" aria-hidden="true"></div>
            <div class="acw-stat-unit is-teal">
              <strong>10</strong>
              <span>${isTh ? 'ผลิตภัณฑ์จากงานวิจัย' : 'Products'}</span>
            </div>
          </div>
        </div>

        <!-- GRAND INTERACTIVE 3D EXHIBITION PEDESTAL -->
        <div class="acw-stage">
          <!-- LEFT: TRUE 3D MULTI-LAYER STAGE (CERTIFICATE + REAL CUTOUT PRODUCT) -->
          <div class="acw-pedestal" id="acw-pedestal">
            <div class="acw-3d-hud">
              <button type="button" class="acw-3d-chip" id="acw-toggle-3d" aria-pressed="${auto3D}">
                <span>✦</span>
                <span>${isTh ? (auto3D ? '3D ลอยหมุนอัตโนมัติ' : 'เปิดหมุน 3D') : (auto3D ? '3D Auto-Orbit ON' : 'Enable 3D Orbit')}</span>
              </button>
            </div>

            <div class="acw-floor-shadow" aria-hidden="true"></div>

            <div class="acw-stage-composition">
              <div class="acw-orbit-ring" aria-hidden="true"></div>
              <div class="acw-product-aura" aria-hidden="true"></div>

              <div class="acw-plinth" aria-hidden="true">
                <div class="acw-plinth-top"></div>
                <div class="acw-plinth-side"></div>
              </div>

              <div class="acw-cert" aria-label="${esc(current.certKind[lang] + ' ' + current.ipNo)}">
                <div class="acw-cert-top">
                  ${CERT_CREST_SVG}
                  <div class="acw-cert-org">THE AC LAB<br>KHON KAEN UNIV.</div>
                </div>
                <div class="acw-cert-kind">${esc(current.certKind[lang])}</div>
                <div class="acw-cert-no${isLongNo ? ' is-long' : ''}">No. ${esc(current.ipNo)}</div>
                <div class="acw-cert-title">${esc(current.ipTitle[lang])}</div>
                <div class="acw-cert-foot">
                  <div class="acw-cert-date">
                    ${isTh ? 'วันที่จดทะเบียน / ยื่นคำขอ' : 'GRANTED / FILED'}
                    <strong>${esc(current.ipDate[lang])}</strong>
                  </div>
                  ${GOLD_SEAL_SVG}
                </div>
              </div>

              <div class="acw-product-float">
                <div class="acw-product-bob">
                  <img class="acw-real-cutout" src="${esc(cutoutSrc)}" alt="${esc(current.tradeName)}" decoding="async">
                </div>
              </div>
            </div>

            <div class="acw-3d-glare" aria-hidden="true"></div>
            <div class="acw-reg-pill"><i></i><span>${esc(current.reg)}</span></div>
          </div>

          <!-- RIGHT: CRYSTAL-CLEAR 3-STEP TRANSLATIONAL STORY -->
          <div class="acw-story">
            <div class="acw-story-top">
              <span class="acw-story-badge${badgeCls}">✦ ${esc(current.badge[lang])} · #${esc(current.ipNo)}</span>
              <div class="acw-story-nav">
                <button type="button" id="acw-prev" aria-label="${isTh ? 'รายการก่อนหน้า' : 'Previous'}">←</button>
                <span class="acw-story-count" aria-live="polite">${counterLabel}</span>
                <button type="button" id="acw-next" aria-label="${isTh ? 'รายการถัดไป' : 'Next'}">→</button>
              </div>
            </div>

            <div>
              <h3 class="acw-story-name">${esc(current.tradeName)}</h3>
              <p class="acw-story-sub">${esc(current.tradeSub[lang])}</p>
            </div>

            <div class="acw-proofs">
              <div class="acw-proof">
                <span class="acw-proof-num">01</span>
                <div>
                  <div class="acw-proof-kicker">${isTh ? 'งานวิจัยต้นน้ำ (Research)' : 'Upstream Research'}</div>
                  <div class="acw-proof-title">${esc(current.research.plant[lang])}</div>
                  <div class="acw-proof-desc">${esc(current.research.detail[lang])}</div>
                  ${current.research.doi ? `<a class="acw-doi-pill" href="${esc(current.research.doi.url)}" target="_blank" rel="noopener">📄 ${esc(current.research.doi.label)}</a>` : ''}
                </div>
              </div>

              <div class="acw-proof is-ip">
                <span class="acw-proof-num">02</span>
                <div>
                  <div class="acw-proof-kicker">${isTh ? 'ทรัพย์สินทางปัญญา (Patent / Petty Patent)' : 'Intellectual Property'}</div>
                  <div class="acw-proof-title">${esc(current.badge[lang])} · ${isTh ? 'เลขที่' : 'No.'} ${esc(current.ipNo)}</div>
                  <div class="acw-proof-desc">${esc(current.ipTitle[lang])} · ${esc(current.ipDate[lang])}</div>
                </div>
              </div>

              <div class="acw-proof is-prod">
                <span class="acw-proof-num">03</span>
                <div>
                  <div class="acw-proof-kicker">${isTh ? 'ผลิตภัณฑ์จริง & ทะเบียนรับรอง' : 'Registered Product'}</div>
                  <div class="acw-proof-title">${esc(current.tradeName)} · ${esc(current.reg)}</div>
                  <div class="acw-proof-desc">${isTh ? 'ถ่ายทอดเทคโนโลยีและต่อยอดเชิงพาณิชย์ร่วมกับบริษัท ไซสีอิฐ จำกัด (Sciseeit Co., Ltd.)' : 'Technology-transferred and commercialized with Sciseeit Co., Ltd.'}</div>
                </div>
              </div>
            </div>

            <div class="acw-genome-note">
              <img src="${genomeLogo()}" alt="${isTh ? 'น้อง Genome' : 'Nong Genome'}" onerror="this.style.display='none'">
              <p>${esc(current.genomeNote[lang])}</p>
            </div>

            <div class="acw-story-actions">
              <button type="button" class="acw-btn-primary" id="acw-ask-current">
                💬 ${isTh ? 'ถามน้อง Genome เจาะลึกชิ้นนี้' : 'Ask Nong Genome About This'}
              </button>
              <a class="acw-btn-gold-outline" href="${esc(current.sciseeitUrl || portfolioURL())}" target="_blank" rel="noopener">
                ${isTh ? 'ดูข้อมูลสินค้า Sciseeit ↗' : 'Official Sciseeit Page ↗'}
              </a>
            </div>
          </div>
        </div>

        <!-- CURATED REAL-CUTOUT THUMBNAIL SHELF -->
        <div class="acw-shelf-bar">
          <div class="acw-shelf-tabs" role="group" aria-label="${isTh ? 'เลือกหมวดผลิตภัณฑ์' : 'Product collections'}">
            <button type="button" class="acw-shelf-tab" data-grp="featured" aria-pressed="${activeGroup === 'featured'}">${isTh ? 'ผลงานเด่นแนะนำ (4)' : 'Featured Collection (4)'}</button>
            <button type="button" class="acw-shelf-tab" data-grp="supplement" aria-pressed="${activeGroup === 'supplement'}">${isTh ? 'ผลิตภัณฑ์เสริมอาหาร (4)' : 'Dietary Supplements (4)'}</button>
            <button type="button" class="acw-shelf-tab" data-grp="cosmeceutical" aria-pressed="${activeGroup === 'cosmeceutical'}">${isTh ? 'เวชสำอาง ผิว & ผม (4)' : 'Skin & Hair Care (4)'}</button>
          </div>
          <span style="font-size:12px;color:#687874">${isTh ? 'เลื่อนเมาส์หรือลากบนแท่นเพื่อหมุนชมแบบ 3 มิติ' : 'Move pointer or drag pedestal to inspect in 3D'}</span>
        </div>

        <div class="acw-shelf">
          ${shelf.map(ex => `
            <button type="button" class="acw-thumb${ex.id === current.id ? ' is-active' : ''}" data-pick="${ex.id}">
              <span class="acw-thumb-ip">IP #${esc(ex.ipNo)}</span>
              <div class="acw-thumb-visual">
                <img src="${esc(siteURL(ex.cutout))}" alt="${esc(ex.tradeName)}" loading="lazy" decoding="async">
              </div>
              <span class="acw-thumb-name">${esc(ex.tradeName)}</span>
              <span class="acw-thumb-sub">${esc(ex.reg)}</span>
            </button>
          `).join('')}
        </div>

        <div class="acw-gal-foot">
          <div class="acw-gal-partner">
            ${isTh
              ? 'ภาพผลิตภัณฑ์จริงโดย <strong>บริษัท ไซสีอิฐ จำกัด (Sciseeit Co., Ltd.)</strong> · มหาวิทยาลัยขอนแก่น'
              : 'Official products by <strong>Sciseeit Co., Ltd.</strong> · Khon Kaen University spin-off partner'}
          </div>
          <div class="acw-gal-links">
            <a class="acw-btn-primary" href="${patentsPageURL(lang)}">${isTh ? 'ดูสิทธิบัตร & อนุสิทธิบัตรทั้ง 13 รายการ →' : 'View All 13 Patents →'}</a>
            <a class="acw-btn-gold-outline" href="${portfolioURL()}">${isTh ? 'คลังผลิตภัณฑ์ทั้ง 10 รายการ' : 'All 10 Products'}</a>
            <a class="acw-btn-gold-outline" href="${shopURL()}">${isTh ? 'ร้านค้า AC Lab × SciSeelt ↗' : 'Shop ↗'}</a>
          </div>
        </div>
      </div>
    `;

    // Bind 3D Pedestal Physics
    const pedestal = document.getElementById('acw-pedestal');
    attach3DPhysics(pedestal);

    document.getElementById('acw-toggle-3d')?.addEventListener('click', () => {
      auto3D = !auto3D;
      renderGallery(section, getLang());
    });

    section.querySelectorAll('[data-pick]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.pick;
        renderGallery(section, getLang());
      });
    });

    section.querySelectorAll('[data-grp]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeGroup = btn.dataset.grp;
        const nextShelf = getShelfList();
        if (nextShelf.length && !nextShelf.some(e => e.id === activeId)) {
          activeId = nextShelf[0].id;
        }
        renderGallery(section, getLang());
      });
    });

    const idx = EXHIBITS.findIndex(e => e.id === current.id);
    document.getElementById('acw-prev')?.addEventListener('click', () => {
      activeId = EXHIBITS[(idx - 1 + EXHIBITS.length) % EXHIBITS.length].id;
      renderGallery(section, getLang());
    });
    document.getElementById('acw-next')?.addEventListener('click', () => {
      activeId = EXHIBITS[(idx + 1) % EXHIBITS.length].id;
      renderGallery(section, getLang());
    });
    document.getElementById('acw-ask-current')?.addEventListener('click', () => {
      const q = isTh
        ? `ช่วยเล่าความเชื่อมโยงระหว่างงานวิจัย อนุสิทธิบัตร/สิทธิบัตรเลขที่ ${current.ipNo} (${current.ipTitle.th}) และผลิตภัณฑ์ ${current.tradeName} (${current.reg}) ของ The AC Lab ให้ละเอียดหน่อยค่ะ`
        : `Tell me how the research, IP #${current.ipNo} (${current.ipTitle.en}), and ${current.tradeName} (${current.reg}) connect at The AC Lab.`;
      askGenome(q);
    });
  }

  function mountHomepageGallery() {
    const intro = document.getElementById('introduction');
    const news = document.getElementById('news');
    if (!intro || !news) return;

    const oldMetrics = document.getElementById('acw-metrics');
    if (oldMetrics) oldMetrics.remove();

    let el = document.getElementById('acw-innovation');
    if (!el) {
      el = document.createElement('section');
      el.id = 'acw-innovation';
      el.setAttribute('aria-label', 'Research, Patents and Registered Products');
      intro.insertAdjacentElement('afterend', el);
    }
    el.className = 'acw-gallery';

    const syncAll = () => renderGallery(el, getLang());
    syncAll();

    document.addEventListener('aclab:language', syncAll);
    if ('MutationObserver' in window) {
      new MutationObserver(syncAll).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['lang']
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Patents Page Clean Bridge Banner -> 10 Commercialized Products
     ------------------------------------------------------------------------ */
  function mountPatentsBridge() {
    if (!document.body.classList.contains('patents-page')) return;
    const toolbar = document.querySelector('.ip-toolbar');
    if (!toolbar || document.getElementById('acw-ip-bridge')) return;

    const bridge = document.createElement('div');
    bridge.id = 'acw-ip-bridge';
    bridge.className = 'acw-ip-bridge';
    toolbar.insertAdjacentElement('beforebegin', bridge);

    const paint = () => {
      const isTh = getLang() === 'th';
      bridge.innerHTML = `
        <div class="acw-ip-bridge-copy">
          <span class="acw-ip-bridge-eyebrow">${isTh ? 'จากสิทธิบัตรทั้ง 13 รายการ สู่การใช้งานจริง' : 'From 13 IP Filings to Market'}</span>
          <h3>${isTh ? 'ดูผลิตภัณฑ์จริงจากงานวิจัยทั้ง 10 รายการของ The AC Lab' : 'Explore all 10 research-derived products from The AC Lab'}</h3>
          <p>${isTh
            ? 'งานวิจัยและอนุสิทธิบัตรของห้องปฏิบัติการได้รับการต่อยอดเป็นผลิตภัณฑ์ขึ้นทะเบียน อย. จดแจ้ง และทะเบียนยา ร่วมกับบริษัท ไซสีอิฐ จำกัด'
            : 'Our patented formulations have been translated into 10 registered products in partnership with Sciseeit Co., Ltd.'}</p>
        </div>
        <div class="acw-ip-bridge-actions">
          <a class="acw-ip-bridge-btn is-gold" href="${portfolioURL()}">${isTh ? 'Innovation Portfolio (10 ผลิตภัณฑ์) →' : 'Innovation Portfolio (10) →'}</a>
          <a class="acw-ip-bridge-btn is-ghost" href="${shopURL()}">${isTh ? 'ร้านค้า AC Lab × SciSeelt ↗' : 'Shop ↗'}</a>
        </div>
      `;
    };
    paint();
    document.addEventListener('aclab:language', paint);
    if ('MutationObserver' in window) {
      new MutationObserver(paint).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['lang']
      });
    }
  }

  function init() {
    mountProgressBar();
    unlockProductRoutes();
    mountHomepageGallery();
    mountPatentsBridge();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
