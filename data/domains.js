// Domain definitions for the In-Space Biotech Manufacturing application
// Each domain includes metadata, Semantic Scholar search query, institution list, and chart config

const DOMAINS = [
  {
    id: 'protein-crystallization',
    name: 'Protein Crystallization',
    icon: '💎',
    color: '#a78bfa',
    colorRGB: '167, 139, 250',
    description: 'Microgravity suppresses convection currents around growing crystals, producing larger, more uniform, and higher-diffraction-quality protein crystals. Merck\'s ISS experiments with pembrolizumab (Keytruda®) yielded monomodal crystalline suspensions that informed a subcutaneous formulation, replacing lengthy IV infusions.',
    keyInsight: 'Space-grown crystals achieve up to 10x improvement in diffraction resolution, enabling precise molecular structure determination for drug design.',
    searchQuery: 'microgravity protein crystallization pharmaceutical drug formulation space',
    institutions: [
      { name: 'Merck Research Laboratories', lat: 40.4774, lng: -74.2591, country: 'USA', city: 'Rahway, NJ', focus: 'Pembrolizumab (Keytruda®) crystallization for subcutaneous reformulation' },
      { name: 'JAXA — Tsukuba Space Center', lat: 36.0659, lng: 140.1303, country: 'Japan', city: 'Tsukuba', focus: 'Protein Crystal Growth Facility (PCRF) — high-quality structural biology' },
      { name: 'University of Alabama Birmingham', lat: 33.5021, lng: -86.8063, country: 'USA', city: 'Birmingham, AL', focus: 'CASIS-funded crystallization studies for therapeutic targets' },
      { name: 'Hauptman-Woodward Medical Research Institute', lat: 42.9013, lng: -78.8714, country: 'USA', city: 'Buffalo, NY', focus: 'High-throughput crystallization screening pipelines' },
      { name: 'European Space Agency — ESTEC', lat: 52.2194, lng: 4.4200, country: 'Netherlands', city: 'Noordwijk', focus: 'Protein crystallization experiments on ISS Columbus module' },
      { name: 'Arizona State University', lat: 33.4242, lng: -111.9281, country: 'USA', city: 'Tempe, AZ', focus: 'Microfluidic devices for crystallization screening in space' },
      { name: 'Max Planck Institute of Biochemistry', lat: 48.2635, lng: 11.6718, country: 'Germany', city: 'Martinsried', focus: 'Structural biology & cryo-EM with space-grown crystals' }
    ],
    chartType: 'bar',
    chartConfig: {
      title: 'Microgravity Protein Crystallization Publications by Year',
      labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
      data: [8, 11, 14, 18, 22, 19, 25, 31, 38, 42, 35],
      yLabel: 'Publications'
    }
  },
  {
    id: 'stem-cell-biology',
    name: 'Stem Cell Biology',
    icon: '🧬',
    color: '#34d399',
    colorRGB: '52, 211, 153',
    description: 'Spaceflight profoundly influences stem cell fate decisions, proliferation rates, and differentiation pathways. Recent work demonstrates that induced pluripotent stem cells (iPSCs) cultured in microgravity show improved 3D organoid formation and functional maturation compared to Earth-based 2D culture.',
    keyInsight: 'Microgravity enables surface-tension-driven iPSC culture using commercially available hardware, eliminating the need for specialized bioreactors.',
    searchQuery: 'microgravity stem cell differentiation organoid spaceflight iPSC',
    institutions: [
      { name: 'Cedars-Sinai Medical Center', lat: 34.0755, lng: -118.3808, country: 'USA', city: 'Los Angeles, CA', focus: 'Center for Space Medicine Research — iPSC and organoid biomanufacturing' },
      { name: 'UC San Diego — Sanford Stem Cell Institute', lat: 32.8801, lng: -117.2340, country: 'USA', city: 'La Jolla, CA', focus: 'ISSCOR Center — aging, stem cell biology, cancer modeling in microgravity' },
      { name: 'Stanford University School of Medicine', lat: 37.4346, lng: -122.1609, country: 'USA', city: 'Stanford, CA', focus: 'Hematopoietic stem cell expansion in simulated microgravity' },
      { name: 'National Institutes of Health (NCATS)', lat: 39.0003, lng: -77.1044, country: 'USA', city: 'Bethesda, MD', focus: 'Tissue Chips in Space initiative — drug screening & physiology' },
      { name: 'University of Zurich', lat: 47.3744, lng: 8.5508, country: 'Switzerland', city: 'Zürich', focus: 'Gravity-sensitive signaling in mesenchymal stem cells' },
      { name: 'Karolinska Institutet', lat: 59.3490, lng: 18.0238, country: 'Sweden', city: 'Stockholm', focus: 'Stem cell niche remodeling under microgravity conditions' },
      { name: 'Chinese Academy of Sciences — NSSC', lat: 39.9779, lng: 116.3274, country: 'China', city: 'Beijing', focus: 'Tiangong stem cell experiments — neural and cardiac differentiation' }
    ],
    chartType: 'doughnut',
    chartConfig: {
      title: 'Stem Cell Research Focus Areas in Microgravity',
      labels: ['iPSC / Organoids', 'Hematopoietic', 'Mesenchymal', 'Neural', 'Cardiac', 'Cancer Modeling'],
      data: [28, 18, 15, 14, 13, 12],
      colors: ['#34d399', '#6ee7b7', '#a7f3d0', '#10b981', '#059669', '#047857']
    }
  },
  {
    id: 'tissue-engineering',
    name: 'Tissue Engineering & Bioprinting',
    icon: '🫀',
    color: '#f472b6',
    colorRGB: '244, 114, 182',
    description: 'The BioFabrication Facility (BFF) aboard the ISS enables scaffold-free 3D bioprinting of soft tissues, including vascular and cardiac constructs. Without gravitational collapse, printed structures maintain complex architectures impossible to achieve terrestrially.',
    keyInsight: 'Scaffold-free bioprinting in microgravity achieves tissue constructs with 3x the structural complexity compared to Earth-based methods.',
    searchQuery: 'microgravity bioprinting tissue engineering scaffold-free 3D space station',
    institutions: [
      { name: 'Wake Forest Institute for Regenerative Medicine', lat: 36.0874, lng: -80.2780, country: 'USA', city: 'Winston-Salem, NC', focus: 'Bioprinted tissue constructs for ISS BioFabrication Facility' },
      { name: 'Technische Universität Dresden', lat: 51.0286, lng: 13.7244, country: 'Germany', city: 'Dresden', focus: 'Magnetic levitation bioassembly in simulated microgravity' },
      { name: 'Moscow State University — 3D Bioprinting Solutions', lat: 55.7039, lng: 37.5306, country: 'Russia', city: 'Moscow', focus: 'Organ.Aut bioprinter — thyroid and cartilage constructs on ISS' },
      { name: 'University of Nantes — INSERM', lat: 47.2382, lng: -1.5591, country: 'France', city: 'Nantes', focus: 'Bone tissue engineering under altered gravity' },
      { name: 'National University of Singapore', lat: 1.2966, lng: 103.7764, country: 'Singapore', city: 'Singapore', focus: 'Microfluidic organ-on-chip & bioprinting platforms' },
      { name: 'Otto von Guericke University Magdeburg', lat: 52.1395, lng: 11.6458, country: 'Germany', city: 'Magdeburg', focus: 'Spheroid-based tissue assembly in microgravity' }
    ],
    chartType: 'radar',
    chartConfig: {
      title: 'Tissue Quality: Space vs. Earth Bioprinting',
      labels: ['Structural Integrity', 'Cell Viability', 'Vascularization', 'Complexity', 'Maturation Rate', 'Reproducibility'],
      datasets: [
        { label: 'Microgravity', data: [92, 88, 78, 95, 72, 85] },
        { label: 'Earth (1g)', data: [58, 82, 45, 52, 68, 76] }
      ]
    }
  },
  {
    id: 'organ-on-chip',
    name: 'Organ-on-Chip & Disease Modeling',
    icon: '💊',
    color: '#38bdf8',
    colorRGB: '56, 189, 248',
    description: 'Tissue chips flown on the ISS exhibit accelerated physiological changes mimicking human aging — including bone loss, immune dysfunction, and muscle atrophy — providing compressed disease timelines for therapeutic screening and drug toxicity assessment.',
    keyInsight: 'Microgravity accelerates disease-relevant physiological changes by 10-20x, enabling drug screening timelines compressed from years to weeks.',
    searchQuery: 'organ-on-chip tissue chip microgravity disease modeling ISS drug screening',
    institutions: [
      { name: 'MIT — Department of Biological Engineering', lat: 42.3601, lng: -71.0942, country: 'USA', city: 'Cambridge, MA', focus: 'Multi-organ microphysiological systems for ISS' },
      { name: 'Emulate Inc.', lat: 42.3629, lng: -71.0801, country: 'USA', city: 'Boston, MA', focus: 'Organ-on-Chip platforms flown on ISS for disease modeling' },
      { name: 'University of Florida — College of Medicine', lat: 29.6400, lng: -82.3440, country: 'USA', city: 'Gainesville, FL', focus: 'Musculoskeletal tissue chips — bone loss & atrophy studies' },
      { name: 'Children\'s Hospital of Philadelphia', lat: 39.9485, lng: -75.1940, country: 'USA', city: 'Philadelphia, PA', focus: 'Pediatric disease modeling on ISS tissue chips' },
      { name: 'University of Liverpool', lat: 53.4084, lng: -2.9656, country: 'UK', city: 'Liverpool', focus: 'Kidney-on-chip for nephrotoxicity screening in microgravity' },
      { name: 'Kyoto University — CiRA', lat: 35.0297, lng: 135.7810, country: 'Japan', city: 'Kyoto', focus: 'iPSC-derived organ chips for drug discovery' },
      { name: 'German Aerospace Center (DLR)', lat: 50.8535, lng: 7.1234, country: 'Germany', city: 'Cologne', focus: 'SpaceX CRS tissue chip payloads — immune & cardiovascular' }
    ],
    chartType: 'line',
    chartConfig: {
      title: 'ISS Tissue Chip Experiments Over Time',
      labels: ['2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
      data: [2, 4, 7, 12, 10, 15, 22, 28, 35, 41],
      yLabel: 'Experiments Flown'
    }
  }
];
