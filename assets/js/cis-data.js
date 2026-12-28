/* Gateway of CIS | Canonical Shared Data Layer (All 8 Designs Driven From One Source of Truth) */
(function () {
  'use strict';

  var CISData = {
    brand: {
      name: 'Gateway of CIS',
      domain: 'gatewayofcis.com',
      logoPath: 'assets/images/brand/gateway-of-cis-logo.png',
      sampledPalette: {
        primaryTeal: '#0C3C3C',
        primaryHoverTeal: '#145252',
        primaryDeepTeal: '#072B2B',
        mistTeal: '#D8E4E4',
        midTeal: '#3C6060',
        brassGold: '#B4843C',
        warmGold: '#CCA860'
      },
      tagline: 'India \u2194 CIS Cross-Border Corridor'
    },
    contacts: {
      whatsapp: '+998 50 781 39 55',
      whatsappUrl: 'https://wa.me/998507813955',
      indiaPhone: '+91 93118 59133',
      email: 'info@gatewayofcis.com',
      slaResponse: '2 Hours',
      slaQuotes: '48 Hours',
      hubs: ['Tashkent', 'Bishkek', 'New Delhi']
    },
    heroIntents: [
      { label: 'Find a Supplier', vertical: 'Trade & Supply Chains' },
      { label: 'Find a Buyer', vertical: 'Trade & Supply Chains' },
      { label: 'Enter a CIS Market', vertical: 'Business & Market Entry' },
      { label: 'Plan a Business Trip', vertical: 'Tourism & Hospitality' }
    ],
    verticals: [
      {
        id: '01',
        slug: 'trade-supply',
        name: 'Trade & Supply Chains',
        short: 'B2B Trade',
        summary: 'Verified Indian FMCG & industrial sourcing with FOB/CIF India-CIS freight, customs, and 48-hr landed-cost quotes.'
      },
      {
        id: '02',
        slug: 'market-entry',
        name: 'Business & Market Entry',
        short: 'Market Entry',
        summary: 'Market discovery, 3 to 5 vetted local partner shortlists, and guided Tashkent/Bishkek entry.'
      },
      {
        id: '03',
        slug: 'pharma-healthcare',
        name: 'Pharma & Healthcare',
        short: 'Dual-Track Desk',
        summary: 'Dual-track desk: WHO-GMP registration & CIS distributor matching + CIS-to-India medical tourism.'
      },
      {
        id: '04',
        slug: 'education-training',
        name: 'Education & Training',
        short: 'Education',
        summary: 'NMC & WDOMS-verified MBBS admissions in Uzbekistan & Kyrgyzstan with Zero Hidden Fees.'
      },
      {
        id: '05',
        slug: 'tourism-hospitality',
        name: 'Tourism & Hospitality',
        short: 'Delegations',
        summary: 'Standard & Executive corporate delegations, hotels, private cars & bilingual coordinators.'
      }
    ],
    processSteps: [
      { step: '01', tag: 'FIRST MESSAGE', title: 'Immediate Triage', detail: '2-hr response during working hours & 5-point routing.' },
      { step: '02', tag: 'QUICK SORTING', title: 'Scoped Checklist', detail: 'Document checklist (specs, clinical reports, dates, or NEET scores).' },
      { step: '03', tag: 'SAFE SHARING', title: 'NDA & Dossier Separation', detail: 'Public catalogs kept separate from dossiers, pricing & passports.' },
      { step: '04', tag: 'WRITTEN TERMS', title: 'Confirmed Milestones', detail: 'Written service fees confirmed before high-value introductions.' }
    ],
    fiziqSpotlight: {
      brand: 'FiziQ Nutrition & Wellness',
      category: 'Nutraceuticals & Sports Formulation',
      certification: 'ISO 9001',
      badge: 'Featured Partner Line',
      origin: 'India'
    },
    rfqFields: ['Full Name / Company', 'Email or WhatsApp Number', 'Service Vertical', 'Corridor Route', 'Product / Clinical / Delegation Brief'],
    productShelfCount: '18+',
    productCatalog: [
      { name: 'Whole Malabar Black Pepper - Export Grade', cat: 'spices', cert: 'FSSAI', hs: '0904.11', moq: '25kg Bags · 1 MT', shelfLife: '24 Months', origin: 'India' },
      { name: 'Atorvastatin 20mg Film-Coated Tablets', cat: 'pharma', cert: 'WHO-GMP', hs: '3004.90', moq: '10x10 · 5,000 Boxes', shelfLife: '36 Months', origin: 'India' },
      { name: 'FiziQ Whey & Micronutrient Blend', cat: 'nutra', cert: 'ISO 9001', hs: '2106.90', moq: '2kg Tubs · 500 Units', shelfLife: '24 Months', origin: 'India' },
      { name: 'Assam CTC Bulk Export Tea', cat: 'fmcg', cert: 'FSSAI', hs: '0902.40', moq: '30kg Sacks · 2 MT', shelfLife: '24 Months', origin: 'India' },
      { name: 'Cefixime 200mg Dispersible Tablets', cat: 'pharma', cert: 'WHO-GMP', hs: '3004.20', moq: '10x10 · 5,000 Boxes', shelfLife: '36 Months', origin: 'India' },
      { name: 'Cold-Pressed Mustard Oil - Export Pack', cat: 'fmcg', cert: 'FSSAI', hs: '1514.19', moq: '1L/5L Tins · 1 FCL', shelfLife: '18 Months', origin: 'India' },
      { name: 'Premium Basmati 1121 Sella Rice', cat: 'spices', cert: 'ISO 9001', hs: '1006.30', moq: '25kg PP · 24 MT', shelfLife: '24 Months', origin: 'India' },
      { name: 'Vitamin D3 + K2 Softgel Capsules', cat: 'nutra', cert: 'CPP Ready', hs: '2106.90', moq: '60s Jar · 2,000 Units', shelfLife: '24 Months', origin: 'India' },
      { name: 'Roasted Fox Nuts (Makhana) - Bulk Pack', cat: 'fmcg', cert: 'Halal', hs: '2008.19', moq: '10kg Box · 500 kg', shelfLife: '12 Months', origin: 'India' }
    ]
  };

  globalThis.CISData = CISData;
})();
