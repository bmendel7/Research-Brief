// Implementation providers catalogue for biological hardware in space
// Includes company details, domain specialties, hardware, and flight history

const PROVIDERS = [
  {
    id: 'redwire',
    name: 'Redwire Space',
    logo: '🔴',
    founded: 2020,
    headquarters: 'Jacksonville, FL, USA',
    website: 'https://redwirespace.com',
    overview: 'Redwire Space is a leader in space infrastructure and manufacturing, providing critical hardware for microgravity research. Through acquisitions of Made In Space and Techshot, Redwire operates key ISS facilities for bioprinting, protein crystallization, and plant biology research.',
    domainSpecialties: [
      { domainId: 'protein-crystallization', detail: 'Operates the PIL-BOX (Pharmaceutical In-Space Laboratory) for high-quality protein crystal growth campaigns with pharmaceutical partners including Merck and Bristol Myers Squibb.' },
      { domainId: 'tissue-engineering', detail: 'Developed and operates the BioFabrication Facility (BFF) — the first 3D bioprinter on the ISS, capable of printing human tissue constructs including cardiac patches and knee meniscus.' },
      { domainId: 'stem-cell-biology', detail: 'Provides the Multi-Use Variable-Gravity Platform (MVP) for culturing biological samples at various gravity levels aboard the ISS.' }
    ],
    hardware: [
      { name: 'BioFabrication Facility (BFF)', type: '3D Bioprinter', status: 'Operational on ISS' },
      { name: 'PIL-BOX', type: 'Protein Crystallization Lab', status: 'Operational on ISS' },
      { name: 'Multi-Use Variable-Gravity Platform (MVP)', type: 'Variable gravity centrifuge', status: 'Operational on ISS' },
      { name: 'Ceramic Manufacturing Module (CMM)', type: 'Materials processing', status: 'Operational on ISS' }
    ],
    flightHistory: [
      { mission: 'SpaceX CRS-18', date: '2019-07-25', vehicle: 'Dragon', experiment: 'BFF Installation & First Print', domain: 'tissue-engineering' },
      { mission: 'SpaceX CRS-20', date: '2020-03-07', vehicle: 'Dragon', experiment: 'BFF Cardiac Tissue Print', domain: 'tissue-engineering' },
      { mission: 'SpaceX CRS-22', date: '2021-06-03', vehicle: 'Dragon', experiment: 'PIL-BOX Protein Crystal Campaign 1', domain: 'protein-crystallization' },
      { mission: 'SpaceX CRS-24', date: '2021-12-21', vehicle: 'Dragon', experiment: 'MVP Stem Cell Gravity Study', domain: 'stem-cell-biology' },
      { mission: 'SpaceX CRS-26', date: '2022-11-26', vehicle: 'Dragon', experiment: 'BFF Knee Meniscus Bioprint', domain: 'tissue-engineering' },
      { mission: 'SpaceX CRS-27', date: '2023-03-15', vehicle: 'Dragon', experiment: 'PIL-BOX pharma crystal campaign with BMS', domain: 'protein-crystallization' },
      { mission: 'SpaceX CRS-29', date: '2023-11-09', vehicle: 'Dragon', experiment: 'BFF-2 Facility Upgrade & Vascular Print', domain: 'tissue-engineering' },
      { mission: 'SpaceX CRS-30', date: '2024-03-21', vehicle: 'Dragon', experiment: 'PIL-BOX Campaign with Eli Lilly', domain: 'protein-crystallization' },
      { mission: 'SpaceX CRS-31', date: '2024-11-04', vehicle: 'Dragon', experiment: 'Advanced bioprinting with patient-derived cells', domain: 'tissue-engineering' }
    ]
  },
  {
    id: 'nanoracks',
    name: 'Nanoracks (Voyager Space)',
    logo: '🟦',
    founded: 2009,
    headquarters: 'Houston, TX, USA',
    website: 'https://nanoracks.com',
    overview: 'A pioneer in commercial ISS access, Nanoracks (now part of Voyager Space) provides standardized, modular research platforms that have enabled hundreds of experiments from universities, companies, and government agencies. Their plug-and-play hardware dramatically lowers the barrier to entry for space-based biological research.',
    domainSpecialties: [
      { domainId: 'organ-on-chip', detail: 'NanoLab and BlackBox platforms support organ-on-chip and tissue chip experiments with automated operation and minimal crew intervention required.' },
      { domainId: 'stem-cell-biology', detail: 'Multiple stem cell expansion experiments have flown using Nanoracks platforms, including student-led and commercial investigations.' },
      { domainId: 'protein-crystallization', detail: 'Standardized CubeSat-format NanoLabs have hosted protein crystallization experiments for multiple pharmaceutical partners.' }
    ],
    hardware: [
      { name: 'NanoLabs', type: 'Standardized CubeSat-format experiment modules', status: 'Operational on ISS' },
      { name: 'BlackBox', type: 'Self-contained autonomous experiment platform', status: 'Operational on ISS' },
      { name: 'Plate Reader-2', type: 'On-orbit biological assay analysis', status: 'Operational on ISS' },
      { name: 'Kaber Deployer', type: 'Smallsat deployment system', status: 'Operational on ISS' }
    ],
    flightHistory: [
      { mission: 'SpaceX CRS-3', date: '2014-04-18', vehicle: 'Dragon', experiment: 'First NanoLab biological payloads', domain: 'stem-cell-biology' },
      { mission: 'SpaceX CRS-8', date: '2016-04-08', vehicle: 'Dragon', experiment: 'Protein crystallization NanoLab suite', domain: 'protein-crystallization' },
      { mission: 'SpaceX CRS-14', date: '2018-04-02', vehicle: 'Dragon', experiment: 'BlackBox automated cell culture', domain: 'stem-cell-biology' },
      { mission: 'SpaceX CRS-17', date: '2019-05-04', vehicle: 'Dragon', experiment: 'Tissue chip integration payloads', domain: 'organ-on-chip' },
      { mission: 'SpaceX CRS-21', date: '2020-12-06', vehicle: 'Dragon', experiment: 'Organ-on-chip disease modeling suite', domain: 'organ-on-chip' },
      { mission: 'Cygnus NG-16', date: '2021-08-10', vehicle: 'Cygnus', experiment: 'Multi-NanoLab stem cell batch', domain: 'stem-cell-biology' },
      { mission: 'SpaceX CRS-25', date: '2022-07-15', vehicle: 'Dragon', experiment: 'BlackBox pharmaceutical screening', domain: 'organ-on-chip' },
      { mission: 'SpaceX CRS-28', date: '2023-06-05', vehicle: 'Dragon', experiment: 'Plate Reader-2 bioassay campaign', domain: 'organ-on-chip' }
    ]
  },
  {
    id: 'bioserve',
    name: 'BioServe Space Technologies',
    logo: '🟡',
    founded: 1987,
    headquarters: 'Boulder, CO, USA',
    website: 'https://www.colorado.edu/center/bioserve/',
    overview: 'Based at the University of Colorado Boulder, BioServe is a NASA-sponsored Center for the Commercial Development of Space and one of the longest-operating space biology research organizations. With continuous ISS hardware presence since 2002, BioServe develops and operates specialized life science hardware for academic, government, and commercial clients.',
    domainSpecialties: [
      { domainId: 'stem-cell-biology', detail: 'BioCell Habitat and SABL systems support complex stem cell culture experiments with automated fluid exchange, temperature control, and fixation capabilities.' },
      { domainId: 'organ-on-chip', detail: 'Multi-well plate and microfluidic experiment hardware enables tissue chip and organ-on-chip studies with real-time imaging capabilities.' },
      { domainId: 'protein-crystallization', detail: 'Vapor diffusion crystallization hardware operated in partnership with multiple pharmaceutical companies for structure-based drug design.' }
    ],
    hardware: [
      { name: 'SABL (Space Automated Bioproduct Lab)', type: 'Incubator for microorganisms & cells', status: 'Operational on ISS' },
      { name: 'BioCell Habitat', type: 'Complex cell culture with fluid exchange', status: 'Operational on ISS' },
      { name: 'PHAB (Passive Humidity Atmosphere Block)', type: 'Humidity-controlled sample storage', status: 'Operational on ISS' },
      { name: 'FME (Fluid Mixing Enclosure)', type: 'Student experiment platform', status: 'Operational on ISS' }
    ],
    flightHistory: [
      { mission: 'STS-107 (Columbia)', date: '2003-01-16', vehicle: 'Shuttle', experiment: 'Early microbial and cell biology studies', domain: 'stem-cell-biology' },
      { mission: 'SpaceX CRS-4', date: '2014-09-21', vehicle: 'Dragon', experiment: 'SABL installation and first cell cultures', domain: 'stem-cell-biology' },
      { mission: 'SpaceX CRS-11', date: '2017-06-03', vehicle: 'Dragon', experiment: 'Tissue chip immune system study', domain: 'organ-on-chip' },
      { mission: 'SpaceX CRS-16', date: '2018-12-05', vehicle: 'Dragon', experiment: 'BioCell cardiac cell experiments', domain: 'stem-cell-biology' },
      { mission: 'SpaceX CRS-19', date: '2019-12-05', vehicle: 'Dragon', experiment: 'Kidney tissue chip for NIH/NCATS', domain: 'organ-on-chip' },
      { mission: 'SpaceX CRS-23', date: '2021-08-29', vehicle: 'Dragon', experiment: 'Advanced stem cell expansion protocol', domain: 'stem-cell-biology' },
      { mission: 'SpaceX CRS-26', date: '2022-11-26', vehicle: 'Dragon', experiment: 'Multi-organ chip aging study', domain: 'organ-on-chip' },
      { mission: 'SpaceX CRS-30', date: '2024-03-21', vehicle: 'Dragon', experiment: 'iPSC organoid maturation study', domain: 'stem-cell-biology' }
    ]
  },
  {
    id: 'rhodium',
    name: 'Rhodium Scientific',
    logo: '⚪',
    founded: 2018,
    headquarters: 'Houston, TX, USA',
    website: 'https://rhodiumscientific.com',
    overview: 'Rhodium Scientific is a commercial space biotechnology company providing end-to-end mission management for biomanufacturing, regenerative medicine, and pharmaceutical research in microgravity. They specialize in designing turnkey biological experiment packages using their own flight-certified hardware.',
    domainSpecialties: [
      { domainId: 'stem-cell-biology', detail: 'Specializes in automated iPSC culture and differentiation protocols optimized for microgravity, with proprietary bioreactor systems.' },
      { domainId: 'tissue-engineering', detail: 'Provides mission management for tissue engineering payloads with integrated fixation and cold-chain return capabilities.' }
    ],
    hardware: [
      { name: 'Rhodium Bioreactor System', type: 'Automated cell culture platform', status: 'Flight-certified' },
      { name: 'Cryo Return Module', type: 'Cold-chain sample preservation', status: 'Flight-certified' }
    ],
    flightHistory: [
      { mission: 'SpaceX CRS-25', date: '2022-07-15', vehicle: 'Dragon', experiment: 'First Rhodium bioreactor validation flight', domain: 'stem-cell-biology' },
      { mission: 'Axiom-2', date: '2023-05-21', vehicle: 'Dragon', experiment: 'Regenerative medicine payload suite', domain: 'tissue-engineering' },
      { mission: 'SpaceX CRS-29', date: '2023-11-09', vehicle: 'Dragon', experiment: 'iPSC expansion campaign', domain: 'stem-cell-biology' },
      { mission: 'SpaceX CRS-31', date: '2024-11-04', vehicle: 'Dragon', experiment: 'Automated tissue construct manufacturing', domain: 'tissue-engineering' }
    ]
  },
  {
    id: 'varda',
    name: 'Varda Space Industries',
    logo: '🟣',
    founded: 2020,
    headquarters: 'El Segundo, CA, USA',
    website: 'https://varda.com',
    overview: 'Varda Space Industries is pioneering autonomous in-space pharmaceutical manufacturing. Their approach uses free-flying capsules that perform drug crystallization and formulation in microgravity, then re-enter Earth\'s atmosphere for recovery — eliminating reliance on the ISS entirely.',
    domainSpecialties: [
      { domainId: 'protein-crystallization', detail: 'Core business: autonomous microgravity crystallization of pharmaceutical compounds. Successfully manufactured ritonavir crystals with superior polymorphic purity on their W-1 mission.' }
    ],
    hardware: [
      { name: 'W-Series Capsule', type: 'Free-flying autonomous manufacturing spacecraft', status: 'Operational — multiple flights completed' },
      { name: 'Crystallization Module', type: 'Automated multi-well crystallization reactor', status: 'Flight-proven' }
    ],
    flightHistory: [
      { mission: 'Varda W-1 (Transporter-8)', date: '2023-06-12', vehicle: 'Falcon 9', experiment: 'First commercial space pharmaceutical manufacturing — ritonavir crystallization', domain: 'protein-crystallization' },
      { mission: 'Varda W-2 (Transporter-10)', date: '2024-03-04', vehicle: 'Falcon 9', experiment: 'Second pharmaceutical manufacturing mission — expanded drug portfolio', domain: 'protein-crystallization' },
      { mission: 'Varda W-3', date: '2025-01-15', vehicle: 'Falcon 9', experiment: 'Multi-compound crystallization campaign', domain: 'protein-crystallization' }
    ]
  },
  {
    id: 'spacetango',
    name: 'Space Tango',
    logo: '🟠',
    founded: 2014,
    headquarters: 'Lexington, KY, USA',
    website: 'https://spacetango.com',
    overview: 'Space Tango designs, builds, and operates automated research and manufacturing systems for microgravity. Their TangoLab facilities on the ISS provide standardized, remotely operated CubeLab modules for biological and pharmaceutical experiments with minimal crew interaction.',
    domainSpecialties: [
      { domainId: 'stem-cell-biology', detail: 'CubeLab modules have hosted multiple stem cell culture experiments, including cancer stem cell studies and iPSC differentiation protocols.' },
      { domainId: 'protein-crystallization', detail: 'Automated crystallization hardware in CubeLab format for pharmaceutical partners seeking microgravity crystal growth.' },
      { domainId: 'organ-on-chip', detail: 'Supported tissue-on-chip payloads with automated fluid management and real-time monitoring in TangoLab facilities.' }
    ],
    hardware: [
      { name: 'TangoLab', type: 'ISS facility for CubeLab experiments', status: 'Operational on ISS (2 units)' },
      { name: 'CubeLab', type: 'Modular automated experiment module', status: 'Operational — 50+ flown' },
      { name: 'ST-42', type: 'Autonomous free-flying manufacturing', status: 'In development' }
    ],
    flightHistory: [
      { mission: 'SpaceX CRS-9', date: '2016-07-18', vehicle: 'Dragon', experiment: 'TangoLab-1 installation on ISS', domain: 'protein-crystallization' },
      { mission: 'SpaceX CRS-13', date: '2017-12-15', vehicle: 'Dragon', experiment: 'Cancer stem cell CubeLab study', domain: 'stem-cell-biology' },
      { mission: 'SpaceX CRS-15', date: '2018-06-29', vehicle: 'Dragon', experiment: 'TangoLab-2 installation', domain: 'stem-cell-biology' },
      { mission: 'SpaceX CRS-18', date: '2019-07-25', vehicle: 'Dragon', experiment: 'Pharmaceutical crystallization CubeLab', domain: 'protein-crystallization' },
      { mission: 'SpaceX CRS-22', date: '2021-06-03', vehicle: 'Dragon', experiment: 'Automated tissue-on-chip experiment', domain: 'organ-on-chip' },
      { mission: 'SpaceX CRS-25', date: '2022-07-15', vehicle: 'Dragon', experiment: 'iPSC differentiation CubeLab campaign', domain: 'stem-cell-biology' },
      { mission: 'SpaceX CRS-28', date: '2023-06-05', vehicle: 'Dragon', experiment: 'Multi-well crystallization automation', domain: 'protein-crystallization' },
      { mission: 'SpaceX CRS-31', date: '2024-11-04', vehicle: 'Dragon', experiment: 'Advanced CubeLab bio-manufacturing', domain: 'stem-cell-biology' }
    ]
  }
];
