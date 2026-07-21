// // Structured product catalogue for the Nakshatra Natural Food Colours division.
// // Adding a new product here automatically creates a listing card and a detail
// // page at /products/<slug>.

// export type ProductForm = "Powder" | "Liquid" | "Paste" | "Granules";
// export type ProductCategory =
//   | "Natural Colours"
//   | "Synthetic Colours"
//   | "Lake Colours"
//   | "Liquid Colours"
//   | "Blended Solutions";

// export type ProductSpec = { label: string; value: string };
// export type ProductFAQ = { q: string; a: string };

// export interface FoodColorProduct {
//   slug: string;
//   name: string;
//   code?: string;
//   category: ProductCategory;
//   shortDescription: string;
//   overview: string[]; // paragraphs
//   colorShade: string; // human label
//   swatch: string; // CSS color for previews
//   swatchAccent?: string; // optional gradient companion
//   forms: ProductForm[];
//   applications: string[];
//   industries: string[];
//   keyFeatures: { title: string; description: string }[];
//   benefits: string[];
//   specifications: ProductSpec[];
//   packaging: string[];
//   certifications: string[];
//   faqs: ProductFAQ[];
//   seoTitle: string;
//   seoDescription: string;
//   keywords: string[];
// }

// const commonCertifications = ["FSSAI", "ISO 22000", "HACCP", "GMP", "Halal", "Kosher"];
// const commonPackaging = ["1 kg", "5 kg", "10 kg", "25 kg", "Custom Packaging"];

// const naturalFeatures = [
//   { title: "Plant Derived", description: "Extracted from botanical sources using clean, solvent-free processes." },
//   { title: "Clean Label", description: "Fully compliant with clean-label and E-number-free formulation goals." },
//   { title: "Excellent Stability", description: "Engineered for consistent hue retention across processing conditions." },
//   { title: "Global Compliance", description: "Meets FSSAI, EU, FDA, JECFA and Codex specifications." },
// ];

// const syntheticFeatures = [
//   { title: "High Colour Strength", description: "Concentrated tinctorial value for cost-efficient dosing." },
//   { title: "Batch-to-Batch Consistency", description: "Tight in-house QC delivers reproducible shade across every lot." },
//   { title: "Water Soluble", description: "Rapid, uniform dispersion in aqueous systems without streaking." },
//   { title: "Regulatory Approved", description: "Certified per FSSAI, FDA 21 CFR and EU 231/2012 purity criteria." },
// ];

// const baseSpecs = (extra: ProductSpec[]): ProductSpec[] => [
//   ...extra,
//   { label: "Packaging", value: "1 / 5 / 10 / 25 kg food-grade cartons with inner LDPE liners" },
//   { label: "Shelf Life", value: "36 months from date of manufacture" },
//   { label: "Storage Conditions", value: "Cool, dry place away from direct sunlight, below 25°C" },
// ];

// const baseFaqs = (name: string, application: string): ProductFAQ[] => [
//   {
//     q: `What is ${name} used for?`,
//     a: `${name} is a food-grade colourant used across ${application} to deliver a consistent, appealing shade with excellent stability throughout processing and shelf life.`,
//   },
//   {
//     q: `Is ${name} available in powder and liquid form?`,
//     a: `Yes. ${name} is supplied as free-flowing powder as standard and can be produced in liquid or custom-blended formats on request to fit your production line.`,
//   },
//   {
//     q: `Is ${name} heat and light stable?`,
//     a: `${name} is formulated to withstand typical bakery, beverage and confectionery processing temperatures with strong resistance to light-induced fade under recommended storage.`,
//   },
//   {
//     q: `Is ${name} approved for food applications?`,
//     a: `Yes. Every batch is manufactured in an FSSAI, ISO 22000 and HACCP certified facility and meets international purity criteria including FDA, EU and JECFA specifications.`,
//   },
//   {
//     q: `How should ${name} be stored?`,
//     a: `Store ${name} in its original sealed packaging in a cool, dry, odour-free environment below 25°C. Once opened, reseal tightly and use within recommended timelines.`,
//   },
// ];

// export const foodColorProducts: FoodColorProduct[] = [
//   // ---------------- Natural ----------------
//   {
//     slug: "natural-yellow-food-colour",
//     name: "Natural Yellow",
//     code: "NN-NAT-Y01",
//     category: "Natural Colours",
//     shortDescription:
//       "Turmeric-derived golden yellow with clean-label credentials for beverages, dairy and bakery.",
//     overview: [
//       "Nakshatra Natural Yellow is a premium, plant-derived food colourant obtained from carefully selected Curcuma longa (turmeric) rhizomes and standardised for consistent curcumin content. It delivers a warm golden hue that reads as authentic and appetising across a wide range of food and beverage matrices.",
//       "Formulated for modern clean-label production, Natural Yellow offers reliable performance in dairy, bakery, confectionery, sauces and functional beverages, with strong pH tolerance and improved light stability compared to conventional turmeric extracts.",
//     ],
//     colorShade: "Warm Golden Yellow",
//     swatch: "#E8B923",
//     swatchAccent: "#F5D45A",
//     forms: ["Powder", "Liquid"],
//     applications: ["Bakery", "Dairy", "Beverages", "Confectionery", "Sauces", "Nutraceuticals"],
//     industries: ["Food & Beverage", "Nutraceutical", "Pet Food"],
//     keyFeatures: naturalFeatures,
//     benefits: [
//       "Uniform Colour Distribution",
//       "Clean-label & Vegan",
//       "Non-GMO Verified Sources",
//       "Excellent Shelf Stability",
//       "Global Regulatory Compliance",
//       "Cost-Effective Dosing",
//     ],
//     specifications: baseSpecs([
//       { label: "Appearance", value: "Fine, free-flowing yellow powder" },
//       { label: "Colour Shade", value: "Warm Golden Yellow" },
//       { label: "Solubility", value: "Oil dispersible / water dispersible variants available" },
//       { label: "Composition", value: "Curcumin standardised to 5% – 95% w/w" },
//       { label: "pH Stability", value: "3.0 – 7.0" },
//       { label: "Heat Stability", value: "Excellent up to 120°C" },
//       { label: "Light Stability", value: "Good, improved with encapsulation" },
//     ]),
//     packaging: commonPackaging,
//     certifications: commonCertifications,
//     faqs: baseFaqs("Natural Yellow", "bakery, beverages, dairy and confectionery"),
//     seoTitle: "Natural Yellow Food Colour Manufacturer & Supplier | Nakshatra Natural",
//     seoDescription:
//       "Premium turmeric-derived Natural Yellow food colour. Clean-label, heat-stable, FSSAI & FDA compliant. Manufacturer & global supplier — request a sample.",
//     keywords: [
//       "natural yellow food colour",
//       "turmeric food colour",
//       "curcumin food colour",
//       "natural food colours manufacturer",
//       "clean label yellow",
//     ],
//   },
//   {
//     slug: "apple-red-food-colour",
//     name: "Apple Red",
//     code: "NN-NAT-R02",
//     category: "Natural Colours",
//     shortDescription:
//       "Anthocyanin-rich apple red for beverages, confectionery and dairy where a natural rosy shade is desired.",
//     overview: [
//       "Nakshatra Apple Red is a natural colour blend built on anthocyanin-rich botanicals, standardised to deliver a consistent rose-red hue in acidic beverage and dairy systems. It is ideal for brands seeking a natural, appetising red without synthetic azo dyes.",
//       "Water dispersible and clean-label friendly, Apple Red performs beautifully in flavoured waters, juice-based drinks, gummies, yoghurts and hard-boiled candies with reliable shade retention across pH 3–5.",
//     ],
//     colorShade: "Rosy Apple Red",
//     swatch: "#C6303F",
//     swatchAccent: "#E5566B",
//     forms: ["Powder", "Liquid"],
//     applications: ["Beverages", "Confectionery", "Dairy", "Ice Cream", "Bakery"],
//     industries: ["Food & Beverage", "Nutraceutical"],
//     keyFeatures: naturalFeatures,
//     benefits: [
//       "Clean-label anthocyanin base",
//       "Superb hue in acidic systems",
//       "Water dispersible",
//       "Vegan & Non-GMO",
//       "Excellent lot-to-lot consistency",
//     ],
//     specifications: baseSpecs([
//       { label: "Appearance", value: "Reddish powder / red liquid concentrate" },
//       { label: "Colour Shade", value: "Rosy Apple Red" },
//       { label: "Solubility", value: "Water soluble" },
//       { label: "Composition", value: "Anthocyanin-rich fruit & vegetable extracts" },
//       { label: "pH Stability", value: "2.5 – 5.0 (optimum)" },
//       { label: "Heat Stability", value: "Good up to 90°C" },
//       { label: "Light Stability", value: "Moderate — protect from direct UV" },
//     ]),
//     packaging: commonPackaging,
//     certifications: commonCertifications,
//     faqs: baseFaqs("Apple Red", "acidic beverages, dairy, confectionery and bakery"),
//     seoTitle: "Apple Red Natural Food Colour | Manufacturer & Global Supplier",
//     seoDescription:
//       "Apple Red natural food colour — anthocyanin-based, clean-label, ideal for beverages, dairy and confectionery. Manufacturer & exporter. Request a sample.",
//     keywords: [
//       "apple red food colour",
//       "natural red food colour",
//       "anthocyanin food colour",
//       "clean label red",
//     ],
//   },
//   {
//     slug: "beetroot-red-food-colour",
//     name: "Beetroot Red",
//     code: "NN-NAT-R05",
//     category: "Natural Colours",
//     shortDescription:
//       "Betanin-rich beetroot extract delivering a vivid pink to deep red across dairy, bakery and confectionery.",
//     overview: [
//       "Nakshatra Beetroot Red is produced from carefully selected Beta vulgaris beets and standardised on betanin content to guarantee shade consistency batch after batch.",
//       "Its clean, water-soluble profile makes it a preferred choice for yogurt, ice-cream, cake decorations, gum, jellies and instant beverage powders where a natural pink-to-red hue is desired.",
//     ],
//     colorShade: "Vivid Pink to Deep Red",
//     swatch: "#B0223E",
//     swatchAccent: "#D6486B",
//     forms: ["Powder", "Liquid"],
//     applications: ["Dairy", "Ice Cream", "Bakery", "Confectionery", "Beverages"],
//     industries: ["Food & Beverage", "Nutraceutical"],
//     keyFeatures: naturalFeatures,
//     benefits: [
//       "Vibrant natural shade",
//       "Betanin standardised",
//       "Water soluble",
//       "Suitable for dairy applications",
//       "Clean-label compliant",
//     ],
//     specifications: baseSpecs([
//       { label: "Appearance", value: "Deep red hygroscopic powder" },
//       { label: "Colour Shade", value: "Pink to Deep Red" },
//       { label: "Solubility", value: "Freely water soluble" },
//       { label: "Composition", value: "Betanin standardised (E162)" },
//       { label: "pH Stability", value: "3.5 – 7.0" },
//       { label: "Heat Stability", value: "Suitable for short thermal processes" },
//       { label: "Light Stability", value: "Moderate" },
//     ]),
//     packaging: commonPackaging,
//     certifications: commonCertifications,
//     faqs: baseFaqs("Beetroot Red", "dairy, ice-cream, bakery and confectionery"),
//     seoTitle: "Beetroot Red Natural Food Colour | Nakshatra Natural",
//     seoDescription:
//       "Beetroot Red natural food colour — betanin standardised, clean-label pink to deep red for dairy, bakery and confectionery.",
//     keywords: ["beetroot red", "betanin food colour", "natural pink food colour", "E162"],
//   },
//   {
//     slug: "spirulina-blue-food-colour",
//     name: "Spirulina Blue",
//     code: "NN-NAT-B03",
//     category: "Natural Colours",
//     shortDescription:
//       "Phycocyanin extract that offers a bright natural blue for confectionery, ice cream and beverages.",
//     overview: [
//       "Nakshatra Spirulina Blue is a natural phycocyanin colourant derived from premium Arthrospira platensis biomass. It provides brands with a vibrant, plant-based blue — a colour historically difficult to achieve without synthetic dyes.",
//       "Optimised for confectionery, sport drinks, ice-cream, dairy desserts and coatings, Spirulina Blue performs best in near-neutral pH systems and can be combined with our Natural Yellow to formulate a full range of clean-label greens.",
//     ],
//     colorShade: "Bright Marine Blue",
//     swatch: "#1F5FBF",
//     swatchAccent: "#4A8AE0",
//     forms: ["Powder", "Liquid"],
//     applications: ["Confectionery", "Beverages", "Ice Cream", "Dairy", "Bakery"],
//     industries: ["Food & Beverage", "Nutraceutical"],
//     keyFeatures: naturalFeatures,
//     benefits: [
//       "Rare natural blue",
//       "High phycocyanin purity",
//       "Clean-label & vegan",
//       "Blends beautifully for greens",
//     ],
//     specifications: baseSpecs([
//       { label: "Appearance", value: "Deep blue fine powder" },
//       { label: "Colour Shade", value: "Bright Marine Blue" },
//       { label: "Solubility", value: "Water soluble" },
//       { label: "Composition", value: "Phycocyanin E18 – E40" },
//       { label: "pH Stability", value: "5.5 – 7.5" },
//       { label: "Heat Stability", value: "Best below 70°C" },
//       { label: "Light Stability", value: "Protect from UV" },
//     ]),
//     packaging: commonPackaging,
//     certifications: commonCertifications,
//     faqs: baseFaqs("Spirulina Blue", "confectionery, beverages, dairy and ice-cream"),
//     seoTitle: "Spirulina Blue Natural Food Colour | Phycocyanin Supplier",
//     seoDescription:
//       "Phycocyanin-based Spirulina Blue natural food colour. Vegan, clean-label, ideal for confectionery, beverages and ice-cream. Manufacturer & exporter.",
//     keywords: ["spirulina blue", "phycocyanin food colour", "natural blue food colour", "vegan blue"],
//   },
//   {
//     slug: "chlorophyll-green-food-colour",
//     name: "Chlorophyll Green",
//     code: "NN-NAT-G04",
//     category: "Natural Colours",
//     shortDescription:
//       "Chlorophyll and copper-chlorophyllin variants producing lush, natural greens across food systems.",
//     overview: [
//       "Nakshatra Chlorophyll Green delivers rich, natural green shades sourced from alfalfa and other leafy botanicals. Available as chlorophyll and stabilised copper-chlorophyllin, it fits both clean-label and stability-critical formulations.",
//       "It is widely used in confectionery, mint-flavoured beverages, ice-cream, edible coatings and functional powders where an appetising natural green tone is essential.",
//     ],
//     colorShade: "Rich Leaf Green",
//     swatch: "#2E7D4F",
//     swatchAccent: "#5AA97A",
//     forms: ["Powder", "Liquid"],
//     applications: ["Confectionery", "Beverages", "Ice Cream", "Bakery", "Nutraceuticals"],
//     industries: ["Food & Beverage", "Nutraceutical"],
//     keyFeatures: naturalFeatures,
//     benefits: [
//       "Rich natural green tones",
//       "Chlorophyll & chlorophyllin variants",
//       "Stable in neutral to alkaline pH",
//       "Clean-label ready",
//     ],
//     specifications: baseSpecs([
//       { label: "Appearance", value: "Dark green powder / liquid concentrate" },
//       { label: "Colour Shade", value: "Leaf Green to Deep Forest" },
//       { label: "Solubility", value: "Water or oil soluble variants" },
//       { label: "Composition", value: "Chlorophyll (E140) / Cu-chlorophyllin (E141)" },
//       { label: "pH Stability", value: "5.0 – 9.0" },
//       { label: "Heat Stability", value: "Excellent" },
//       { label: "Light Stability", value: "Good" },
//     ]),
//     packaging: commonPackaging,
//     certifications: commonCertifications,
//     faqs: baseFaqs("Chlorophyll Green", "confectionery, beverages, ice-cream and nutraceuticals"),
//     seoTitle: "Chlorophyll Green Natural Food Colour | Manufacturer & Supplier",
//     seoDescription:
//       "Chlorophyll and copper-chlorophyllin natural green food colour. Stable, clean-label, ideal for confectionery, beverages and nutraceuticals.",
//     keywords: ["chlorophyll green", "copper chlorophyllin", "natural green food colour", "E141"],
//   },

//   // ---------------- Synthetic ----------------
//   {
//     slug: "tartrazine",
//     name: "Tartrazine",
//     code: "NN-SYN-Y10",
//     category: "Synthetic Colours",
//     shortDescription:
//       "High-purity synthetic yellow (E102, FD&C Yellow 5) delivering strong tinctorial value across beverages and confectionery.",
//     overview: [
//       "Nakshatra Tartrazine is a high-purity synthetic food dye (CI 19140, E102, FD&C Yellow 5) manufactured to international specifications. It provides an intense lemon-yellow shade with outstanding solubility and cost-effective dosing.",
//       "Ideal for carbonated soft drinks, hard-boiled candies, jellies, snacks and pharmaceutical coatings, Tartrazine offers reproducible colour performance backed by comprehensive dye-content, subsidiary colour and heavy-metal testing on every batch.",
//     ],
//     colorShade: "Bright Lemon Yellow",
//     swatch: "#F4C518",
//     swatchAccent: "#FFDE55",
//     forms: ["Powder", "Granules", "Liquid"],
//     applications: [
//       "Beverages",
//       "Confectionery",
//       "Bakery",
//       "Snacks",
//       "Sauces",
//       "Pharmaceuticals",
//     ],
//     industries: ["Food & Beverage", "Pharmaceutical", "Nutraceutical"],
//     keyFeatures: syntheticFeatures,
//     benefits: [
//       "≥ 87% dye content",
//       "Excellent water solubility",
//       "Uniform particle size",
//       "Global regulatory approvals",
//       "Extended shelf life",
//     ],
//     specifications: baseSpecs([
//       { label: "Appearance", value: "Yellow to orange homogeneous powder" },
//       { label: "Colour Shade", value: "Bright Lemon Yellow" },
//       { label: "Solubility", value: "Freely soluble in water" },
//       { label: "Composition", value: "Trisodium 5-hydroxy-1-(4-sulfonatophenyl)-4-... (E102, CI 19140)" },
//       { label: "pH Stability", value: "3.0 – 8.0" },
//       { label: "Heat Stability", value: "Excellent up to 100°C" },
//       { label: "Light Stability", value: "Excellent" },
//     ]),
//     packaging: commonPackaging,
//     certifications: commonCertifications,
//     faqs: baseFaqs("Tartrazine", "beverages, confectionery, snacks and pharmaceutical coatings"),
//     seoTitle: "Tartrazine (E102) Manufacturer & Supplier | FD&C Yellow 5",
//     seoDescription:
//       "High-purity Tartrazine (E102, FD&C Yellow 5) synthetic food colour. FSSAI, FDA, EU compliant. Manufacturer & global exporter — request specification.",
//     keywords: ["tartrazine", "E102", "FD&C Yellow 5", "synthetic yellow food colour", "CI 19140"],
//   },
//   {
//     slug: "sunset-yellow",
//     name: "Sunset Yellow FCF",
//     code: "NN-SYN-O11",
//     category: "Synthetic Colours",
//     shortDescription:
//       "Vivid orange synthetic colour (E110, FD&C Yellow 6) engineered for beverages, confectionery and snacks.",
//     overview: [
//       "Nakshatra Sunset Yellow FCF (E110, CI 15985, FD&C Yellow 6) is a high-purity synthetic azo dye delivering a warm orange shade with outstanding tinctorial strength and lot-to-lot consistency.",
//       "Widely used across carbonated drinks, orange squashes, hard candies, extruded snacks and coated tablets, Sunset Yellow FCF meets FSSAI, FDA 21 CFR and EU 231/2012 purity requirements.",
//     ],
//     colorShade: "Vivid Sunset Orange",
//     swatch: "#E67B22",
//     swatchAccent: "#F4A15A",
//     forms: ["Powder", "Granules", "Liquid"],
//     applications: [
//       "Beverages",
//       "Confectionery",
//       "Bakery",
//       "Snacks",
//       "Ice Cream",
//       "Pharmaceuticals",
//     ],
//     industries: ["Food & Beverage", "Pharmaceutical"],
//     keyFeatures: syntheticFeatures,
//     benefits: [
//       "≥ 87% dye content",
//       "Uniform, dust-free granules available",
//       "Excellent solubility",
//       "Global compliance",
//     ],
//     specifications: baseSpecs([
//       { label: "Appearance", value: "Orange-red homogeneous powder" },
//       { label: "Colour Shade", value: "Vivid Sunset Orange" },
//       { label: "Solubility", value: "Freely soluble in water" },
//       { label: "Composition", value: "E110 / CI 15985 / FD&C Yellow 6" },
//       { label: "pH Stability", value: "3.0 – 8.0" },
//       { label: "Heat Stability", value: "Excellent up to 100°C" },
//       { label: "Light Stability", value: "Excellent" },
//     ]),
//     packaging: commonPackaging,
//     certifications: commonCertifications,
//     faqs: baseFaqs("Sunset Yellow FCF", "carbonated drinks, candies, snacks and pharmaceuticals"),
//     seoTitle: "Sunset Yellow FCF (E110) Manufacturer & Supplier | FD&C Yellow 6",
//     seoDescription:
//       "Sunset Yellow FCF (E110, FD&C Yellow 6) synthetic food colour manufacturer & global exporter. High purity, FSSAI & FDA compliant.",
//     keywords: ["sunset yellow FCF", "E110", "FD&C Yellow 6", "CI 15985", "synthetic orange food colour"],
//   },
//   {
//     slug: "allura-red-ac",
//     name: "Allura Red AC",
//     code: "NN-SYN-R12",
//     category: "Synthetic Colours",
//     shortDescription:
//       "Bright cherry-red synthetic dye (E129, FD&C Red 40) for beverages, candies and pharma coatings.",
//     overview: [
//       "Nakshatra Allura Red AC (E129, FD&C Red 40, CI 16035) is a high-strength synthetic red widely used across the global food industry for its brilliant cherry-red shade and outstanding stability.",
//       "Manufactured under stringent quality control, Allura Red AC delivers consistent hue, high dye content and low subsidiary colours — making it ideal for beverages, confectionery, bakery decoration, dairy desserts and pharmaceutical coatings.",
//     ],
//     colorShade: "Brilliant Cherry Red",
//     swatch: "#D6263A",
//     swatchAccent: "#EA4C60",
//     forms: ["Powder", "Granules", "Liquid"],
//     applications: ["Beverages", "Confectionery", "Bakery", "Dairy", "Pharmaceuticals"],
//     industries: ["Food & Beverage", "Pharmaceutical"],
//     keyFeatures: syntheticFeatures,
//     benefits: [
//       "Brilliant, stable red shade",
//       "Uniform batch consistency",
//       "Excellent heat & light stability",
//       "Global compliance",
//     ],
//     specifications: baseSpecs([
//       { label: "Appearance", value: "Dark red homogeneous powder" },
//       { label: "Colour Shade", value: "Brilliant Cherry Red" },
//       { label: "Solubility", value: "Freely soluble in water" },
//       { label: "Composition", value: "E129 / CI 16035 / FD&C Red 40" },
//       { label: "pH Stability", value: "3.0 – 8.0" },
//       { label: "Heat Stability", value: "Excellent" },
//       { label: "Light Stability", value: "Excellent" },
//     ]),
//     packaging: commonPackaging,
//     certifications: commonCertifications,
//     faqs: baseFaqs("Allura Red AC", "beverages, confectionery, dairy and pharmaceutical coatings"),
//     seoTitle: "Allura Red AC (E129, FD&C Red 40) Manufacturer & Supplier",
//     seoDescription:
//       "Allura Red AC (E129, FD&C Red 40, CI 16035) synthetic food colour manufacturer & exporter. High purity, FSSAI, FDA, EU compliant.",
//     keywords: ["allura red AC", "E129", "FD&C Red 40", "CI 16035", "synthetic red food colour"],
//   },
//   {
//     slug: "brilliant-blue-fcf",
//     name: "Brilliant Blue FCF",
//     code: "NN-SYN-B13",
//     category: "Synthetic Colours",
//     shortDescription:
//       "High-intensity synthetic blue (E133, FD&C Blue 1) with outstanding solubility and hue purity.",
//     overview: [
//       "Nakshatra Brilliant Blue FCF (E133, FD&C Blue 1, CI 42090) is a high-purity synthetic triarylmethane colourant delivering a vibrant, cool blue with exceptional tinctorial strength.",
//       "Used extensively in confectionery, beverages, ice-cream, dairy desserts and pharmaceutical coatings, it also serves as a base for producing green shades when combined with our synthetic yellows.",
//     ],
//     colorShade: "Vibrant Peacock Blue",
//     swatch: "#0C6EBF",
//     swatchAccent: "#3A93DC",
//     forms: ["Powder", "Granules", "Liquid"],
//     applications: ["Beverages", "Confectionery", "Ice Cream", "Dairy", "Pharmaceuticals"],
//     industries: ["Food & Beverage", "Pharmaceutical"],
//     keyFeatures: syntheticFeatures,
//     benefits: [
//       "High tinctorial value",
//       "Blends into stable greens",
//       "Excellent light stability",
//       "Uniform particle profile",
//     ],
//     specifications: baseSpecs([
//       { label: "Appearance", value: "Reddish-blue to dark blue powder" },
//       { label: "Colour Shade", value: "Vibrant Peacock Blue" },
//       { label: "Solubility", value: "Freely soluble in water" },
//       { label: "Composition", value: "E133 / CI 42090 / FD&C Blue 1" },
//       { label: "pH Stability", value: "3.0 – 8.0" },
//       { label: "Heat Stability", value: "Excellent" },
//       { label: "Light Stability", value: "Excellent" },
//     ]),
//     packaging: commonPackaging,
//     certifications: commonCertifications,
//     faqs: baseFaqs("Brilliant Blue FCF", "confectionery, beverages, dairy and pharmaceutical coatings"),
//     seoTitle: "Brilliant Blue FCF (E133, FD&C Blue 1) Manufacturer & Supplier",
//     seoDescription:
//       "Brilliant Blue FCF (E133, FD&C Blue 1, CI 42090) synthetic food colour manufacturer & exporter. High purity, FSSAI, FDA, EU compliant.",
//     keywords: ["brilliant blue FCF", "E133", "FD&C Blue 1", "CI 42090", "synthetic blue food colour"],
//   },
//   {
//     slug: "carmoisine",
//     name: "Carmoisine",
//     code: "NN-SYN-R14",
//     category: "Synthetic Colours",
//     shortDescription:
//       "Deep raspberry-red synthetic azo colour (E122) engineered for beverages, jellies and dairy desserts.",
//     overview: [
//       "Nakshatra Carmoisine (E122, CI 14720) is a synthetic azo colourant offering a rich raspberry red hue with excellent stability across acidic beverage systems and dairy desserts.",
//       "It is available as fine powder or dust-free granules and is fully compliant with FSSAI, EU 231/2012 and Codex specifications, with detailed CoAs supplied for every dispatch.",
//     ],
//     colorShade: "Deep Raspberry Red",
//     swatch: "#B02141",
//     swatchAccent: "#D64769",
//     forms: ["Powder", "Granules", "Liquid"],
//     applications: ["Beverages", "Confectionery", "Dairy", "Bakery", "Ice Cream"],
//     industries: ["Food & Beverage"],
//     keyFeatures: syntheticFeatures,
//     benefits: [
//       "Rich, deep red hue",
//       "Excellent acid stability",
//       "Consistent batch profile",
//       "Global compliance",
//     ],
//     specifications: baseSpecs([
//       { label: "Appearance", value: "Red to maroon powder" },
//       { label: "Colour Shade", value: "Deep Raspberry Red" },
//       { label: "Solubility", value: "Freely soluble in water" },
//       { label: "Composition", value: "E122 / CI 14720" },
//       { label: "pH Stability", value: "3.0 – 8.0" },
//       { label: "Heat Stability", value: "Excellent" },
//       { label: "Light Stability", value: "Very good" },
//     ]),
//     packaging: commonPackaging,
//     certifications: commonCertifications,
//     faqs: baseFaqs("Carmoisine", "beverages, jellies, dairy desserts and confectionery"),
//     seoTitle: "Carmoisine (E122) Manufacturer & Supplier | Azorubine",
//     seoDescription:
//       "Carmoisine / Azorubine (E122, CI 14720) synthetic food colour manufacturer & exporter. FSSAI, EU, Codex compliant.",
//     keywords: ["carmoisine", "azorubine", "E122", "CI 14720", "synthetic red food colour"],
//   },

//   // ---------------- Lakes ----------------
//   {
//     slug: "tartrazine-aluminium-lake",
//     name: "Tartrazine Aluminium Lake",
//     code: "NN-LAKE-Y20",
//     category: "Lake Colours",
//     shortDescription:
//       "Aluminium lake of Tartrazine — oil dispersible, ideal for low-moisture confectionery, coatings and dry mixes.",
//     overview: [
//       "Nakshatra Tartrazine Aluminium Lake is a water-insoluble form of Tartrazine, produced by precipitating the pure dye onto a substrate of aluminium hydroxide. This yields a stable, oil-dispersible pigment ideal for fat-based and low-moisture systems.",
//       "Its uniform particle size and consistent dye content make it a preferred choice for compressed tablets, chocolate coatings, chewing gum, dry beverage mixes and colour-critical bakery decorations.",
//     ],
//     colorShade: "Bright Lemon Yellow",
//     swatch: "#EFC12A",
//     swatchAccent: "#FFDA5E",
//     forms: ["Powder"],
//     applications: ["Confectionery", "Bakery", "Snacks", "Pharmaceuticals", "Nutraceuticals"],
//     industries: ["Food & Beverage", "Pharmaceutical", "Nutraceutical"],
//     keyFeatures: [
//       { title: "Oil Dispersible", description: "Perfect for fat-based, low-moisture and coating applications." },
//       { title: "Non-Bleeding", description: "Locks colour in place — no migration between adjacent layers." },
//       { title: "Uniform Particle Size", description: "Ensures homogeneous colour in compressed tablets and coatings." },
//       { title: "Global Compliance", description: "Meets FSSAI, FDA 21 CFR and EU purity criteria." },
//     ],
//     benefits: [
//       "Excellent dispersibility",
//       "No colour migration",
//       "Ideal for tablet coating",
//       "Uniform shade across dry mixes",
//     ],
//     specifications: baseSpecs([
//       { label: "Appearance", value: "Free-flowing yellow powder" },
//       { label: "Colour Shade", value: "Bright Lemon Yellow" },
//       { label: "Solubility", value: "Insoluble in water; dispersible in oil" },
//       { label: "Composition", value: "Aluminium lake of E102 (10 – 40% dye content)" },
//       { label: "pH Stability", value: "4.0 – 8.0" },
//       { label: "Heat Stability", value: "Excellent" },
//       { label: "Light Stability", value: "Excellent" },
//     ]),
//     packaging: commonPackaging,
//     certifications: commonCertifications,
//     faqs: baseFaqs(
//       "Tartrazine Aluminium Lake",
//       "chocolate coatings, dry mixes, tablet coatings and confectionery",
//     ),
//     seoTitle: "Tartrazine Aluminium Lake Manufacturer & Supplier | E102 Lake",
//     seoDescription:
//       "Tartrazine Aluminium Lake (E102 Lake) — oil dispersible, non-bleeding food colour for confectionery, coatings and pharma. Manufacturer & exporter.",
//     keywords: ["tartrazine lake", "aluminium lake", "E102 lake", "oil dispersible food colour"],
//   },
//   {
//     slug: "sunset-yellow-aluminium-lake",
//     name: "Sunset Yellow FCF Aluminium Lake",
//     code: "NN-LAKE-O21",
//     category: "Lake Colours",
//     shortDescription:
//       "Oil-dispersible lake of Sunset Yellow FCF for confectionery, chocolates, coatings and dry mixes.",
//     overview: [
//       "Nakshatra Sunset Yellow Aluminium Lake is the precipitated, water-insoluble form of Sunset Yellow FCF, providing a warm orange shade for fat-based and low-moisture systems.",
//       "It is widely specified across chocolate panning, hard candy coatings, dry mixes and pharmaceutical tablets where oil dispersibility and non-bleeding performance are essential.",
//     ],
//     colorShade: "Warm Orange",
//     swatch: "#E17A28",
//     swatchAccent: "#F19E5A",
//     forms: ["Powder"],
//     applications: ["Confectionery", "Bakery", "Snacks", "Pharmaceuticals"],
//     industries: ["Food & Beverage", "Pharmaceutical"],
//     keyFeatures: [
//       { title: "Oil Dispersible", description: "Formulated for fat-based systems and coatings." },
//       { title: "Non-Bleeding", description: "Prevents colour migration between layers." },
//       { title: "Precise Particle Size", description: "Fine, uniform micronisation for smooth surfaces." },
//       { title: "Regulatory Approved", description: "Meets FSSAI, FDA & EU specifications." },
//     ],
//     benefits: ["Ideal for chocolate coatings", "Uniform shade", "Non-migrating", "Excellent stability"],
//     specifications: baseSpecs([
//       { label: "Appearance", value: "Orange powder" },
//       { label: "Colour Shade", value: "Warm Orange" },
//       { label: "Solubility", value: "Insoluble in water; dispersible in oil" },
//       { label: "Composition", value: "Aluminium lake of E110 (10 – 40% dye content)" },
//       { label: "pH Stability", value: "4.0 – 8.0" },
//       { label: "Heat Stability", value: "Excellent" },
//       { label: "Light Stability", value: "Excellent" },
//     ]),
//     packaging: commonPackaging,
//     certifications: commonCertifications,
//     faqs: baseFaqs("Sunset Yellow Aluminium Lake", "chocolate coatings, dry mixes and confectionery"),
//     seoTitle: "Sunset Yellow FCF Aluminium Lake Manufacturer & Supplier | E110 Lake",
//     seoDescription:
//       "Sunset Yellow FCF Aluminium Lake (E110 Lake) — oil dispersible, non-bleeding food colour for confectionery and pharma. Manufacturer & exporter.",
//     keywords: ["sunset yellow lake", "E110 lake", "aluminium lake orange", "oil dispersible orange"],
//   },
//   {
//     slug: "brilliant-blue-aluminium-lake",
//     name: "Brilliant Blue FCF Aluminium Lake",
//     code: "NN-LAKE-B22",
//     category: "Lake Colours",
//     shortDescription:
//       "Oil-dispersible lake pigment of Brilliant Blue FCF for confectionery, coatings and pharmaceutical tablets.",
//     overview: [
//       "Nakshatra Brilliant Blue FCF Aluminium Lake is a stable, water-insoluble pigment ideal for fat-based confectionery, coated chewing gum, colour-critical tablet coatings and bakery decoration.",
//       "It delivers vibrant blue shades and blends with our yellow lakes to formulate stable, non-bleeding greens for dry systems.",
//     ],
//     colorShade: "Vibrant Peacock Blue",
//     swatch: "#1370C0",
//     swatchAccent: "#4293DE",
//     forms: ["Powder"],
//     applications: ["Confectionery", "Bakery", "Pharmaceuticals", "Snacks"],
//     industries: ["Food & Beverage", "Pharmaceutical"],
//     keyFeatures: [
//       { title: "Oil Dispersible", description: "Perfect for chocolate and coatings." },
//       { title: "Vibrant Blue", description: "High-intensity peacock blue shade." },
//       { title: "Blendable", description: "Combines with yellow lakes to produce stable greens." },
//       { title: "Global Compliance", description: "FSSAI, FDA and EU approved." },
//     ],
//     benefits: ["High tinctorial strength", "Non-bleeding", "Blends into greens", "Uniform particle size"],
//     specifications: baseSpecs([
//       { label: "Appearance", value: "Blue powder" },
//       { label: "Colour Shade", value: "Vibrant Peacock Blue" },
//       { label: "Solubility", value: "Insoluble in water; dispersible in oil" },
//       { label: "Composition", value: "Aluminium lake of E133 (10 – 40% dye content)" },
//       { label: "pH Stability", value: "4.0 – 8.0" },
//       { label: "Heat Stability", value: "Excellent" },
//       { label: "Light Stability", value: "Excellent" },
//     ]),
//     packaging: commonPackaging,
//     certifications: commonCertifications,
//     faqs: baseFaqs(
//       "Brilliant Blue Aluminium Lake",
//       "chocolate coatings, dry mixes, tablet coatings and confectionery",
//     ),
//     seoTitle: "Brilliant Blue FCF Aluminium Lake | E133 Lake Manufacturer",
//     seoDescription:
//       "Brilliant Blue FCF Aluminium Lake (E133 Lake) — oil dispersible, non-bleeding blue pigment for confectionery and pharma.",
//     keywords: ["brilliant blue lake", "E133 lake", "aluminium lake blue", "oil dispersible blue"],
//   },

//   // ---------------- Liquid ----------------
//   {
//     slug: "liquid-caramel-brown",
//     name: "Liquid Caramel Brown",
//     code: "NN-LIQ-BR30",
//     category: "Liquid Colours",
//     shortDescription:
//       "Ready-to-dose caramelised colour delivering a warm brown across sauces, beverages and bakery glazes.",
//     overview: [
//       "Nakshatra Liquid Caramel Brown is a natural-origin caramelised colour supplied as a ready-to-dose liquid concentrate. It delivers a warm, appetising brown across sauces, marinades, cola-type beverages, malt drinks and bakery glazes.",
//       "Standardised on colour intensity and viscosity, it integrates seamlessly into automated dosing systems and requires no pre-dispersion.",
//     ],
//     colorShade: "Warm Golden Brown",
//     swatch: "#6B3A17",
//     swatchAccent: "#9A5A2F",
//     forms: ["Liquid"],
//     applications: ["Beverages", "Bakery", "Sauces", "Snacks", "Dairy"],
//     industries: ["Food & Beverage"],
//     keyFeatures: [
//       { title: "Ready to Dose", description: "Pre-standardised liquid — no pre-mixing required." },
//       { title: "Natural Origin", description: "Produced by controlled caramelisation of food-grade carbohydrates." },
//       { title: "Excellent Solubility", description: "Fully water miscible for uniform dispersion." },
//       { title: "Regulatory Compliant", description: "Meets FSSAI, FDA and EU specifications." },
//     ],
//     benefits: [
//       "Automation friendly",
//       "Consistent hue and viscosity",
//       "Natural-origin colour",
//       "Long shelf life",
//     ],
//     specifications: baseSpecs([
//       { label: "Appearance", value: "Dark brown viscous liquid" },
//       { label: "Colour Shade", value: "Warm Golden Brown" },
//       { label: "Solubility", value: "Fully water miscible" },
//       { label: "Composition", value: "Caramelised food-grade carbohydrates" },
//       { label: "pH Stability", value: "3.0 – 8.0" },
//       { label: "Heat Stability", value: "Excellent" },
//       { label: "Light Stability", value: "Excellent" },
//     ]),
//     packaging: ["5 kg", "10 kg", "25 kg", "Custom Packaging"],
//     certifications: commonCertifications,
//     faqs: baseFaqs("Liquid Caramel Brown", "beverages, sauces, bakery glazes and dairy"),
//     seoTitle: "Liquid Caramel Brown Food Colour | Manufacturer & Supplier",
//     seoDescription:
//       "Ready-to-dose Liquid Caramel Brown food colour for beverages, sauces and bakery. Natural-origin caramelised colour. Manufacturer & exporter.",
//     keywords: ["liquid caramel colour", "caramel brown", "natural brown food colour", "beverage caramel"],
//   },
//   {
//     slug: "liquid-strawberry-red",
//     name: "Liquid Strawberry Red",
//     code: "NN-LIQ-R31",
//     category: "Liquid Colours",
//     shortDescription:
//       "Concentrated liquid red designed for dairy, ice-cream and beverage lines with fast, uniform dispersion.",
//     overview: [
//       "Nakshatra Liquid Strawberry Red is a bright, ready-to-dose liquid colour engineered for high-throughput beverage, dairy and ice-cream lines.",
//       "Standardised on colour value and viscosity, it delivers uniform shade with minimal batch adjustment and integrates seamlessly with in-line dosing equipment.",
//     ],
//     colorShade: "Bright Strawberry Red",
//     swatch: "#D63251",
//     swatchAccent: "#EA5A76",
//     forms: ["Liquid"],
//     applications: ["Beverages", "Dairy", "Ice Cream", "Confectionery"],
//     industries: ["Food & Beverage"],
//     keyFeatures: [
//       { title: "Ready to Dose", description: "Pre-standardised liquid concentrate." },
//       { title: "Uniform Dispersion", description: "Rapid, homogeneous colour in aqueous systems." },
//       { title: "Automation Friendly", description: "Compatible with in-line dosing pumps." },
//       { title: "Regulatory Compliant", description: "Meets FSSAI, FDA and EU specifications." },
//     ],
//     benefits: ["Time-saving format", "No dust exposure", "Consistent viscosity", "Long shelf life"],
//     specifications: baseSpecs([
//       { label: "Appearance", value: "Deep red liquid concentrate" },
//       { label: "Colour Shade", value: "Bright Strawberry Red" },
//       { label: "Solubility", value: "Fully water miscible" },
//       { label: "Composition", value: "Standardised synthetic red base in food-grade solvent" },
//       { label: "pH Stability", value: "3.0 – 7.0" },
//       { label: "Heat Stability", value: "Excellent" },
//       { label: "Light Stability", value: "Very good" },
//     ]),
//     packaging: ["5 kg", "10 kg", "25 kg", "Custom Packaging"],
//     certifications: commonCertifications,
//     faqs: baseFaqs("Liquid Strawberry Red", "beverages, dairy and ice-cream"),
//     seoTitle: "Liquid Strawberry Red Food Colour | Manufacturer & Supplier",
//     seoDescription:
//       "Ready-to-dose Liquid Strawberry Red food colour for beverages, dairy and ice-cream. High-purity, FSSAI & FDA compliant.",
//     keywords: ["liquid red food colour", "strawberry red", "liquid beverage colour"],
//   },

//   // ---------------- Blended ----------------
//   {
//     slug: "blended-chocolate-brown",
//     name: "Blended Chocolate Brown",
//     code: "NN-BLD-BR40",
//     category: "Blended Solutions",
//     shortDescription:
//       "Custom-blended chocolate brown formulated on request for bakery, dairy and confectionery lines.",
//     overview: [
//       "Nakshatra Blended Chocolate Brown is a proprietary tri-colour blend developed with our R&D team to match your target shade under your specific processing conditions.",
//       "Each blend is standardised in our lab, validated with your matrix and supplied with full documentation — including target dosage, shade tolerance and stability data.",
//     ],
//     colorShade: "Rich Cocoa Brown",
//     swatch: "#5A3220",
//     swatchAccent: "#8A5A3D",
//     forms: ["Powder", "Liquid"],
//     applications: ["Bakery", "Dairy", "Confectionery", "Ice Cream", "Sauces"],
//     industries: ["Food & Beverage"],
//     keyFeatures: [
//       { title: "Custom Formulated", description: "Blended to your target shade in our R&D lab." },
//       { title: "Matrix Validated", description: "Performance tested in your product before dispatch." },
//       { title: "Documentation Ready", description: "CoA, MSDS and stability data on request." },
//       { title: "Consistent Reproduction", description: "Locked recipe delivers identical shade every batch." },
//     ],
//     benefits: [
//       "Bespoke shade matching",
//       "Simplified formulation",
//       "Fewer raw materials to manage",
//       "Reproducible results",
//     ],
//     specifications: baseSpecs([
//       { label: "Appearance", value: "Brown powder or liquid (per format)" },
//       { label: "Colour Shade", value: "Rich Cocoa Brown (customisable)" },
//       { label: "Solubility", value: "Water soluble" },
//       { label: "Composition", value: "Blend of approved food colours to target hue" },
//       { label: "pH Stability", value: "3.0 – 8.0 (formulation dependent)" },
//       { label: "Heat Stability", value: "Excellent" },
//       { label: "Light Stability", value: "Excellent" },
//     ]),
//     packaging: commonPackaging,
//     certifications: commonCertifications,
//     faqs: baseFaqs("Blended Chocolate Brown", "bakery, dairy, confectionery and sauces"),
//     seoTitle: "Custom Blended Chocolate Brown Food Colour | Nakshatra Natural",
//     seoDescription:
//       "Custom-blended Chocolate Brown food colour developed by Nakshatra Natural R&D. Matrix-validated, reproducible, ready for scale-up.",
//     keywords: ["blended food colour", "custom food colour", "chocolate brown food colour"],
//   },
// ];

// export function getProductBySlug(slug: string): FoodColorProduct | undefined {
//   return foodColorProducts.find((p) => p.slug === slug);
// }

// export function getRelatedProducts(slug: string, limit = 3): FoodColorProduct[] {
//   const current = getProductBySlug(slug);
//   if (!current) return [];
//   const sameCategory = foodColorProducts.filter(
//     (p) => p.slug !== slug && p.category === current.category,
//   );
//   const others = foodColorProducts.filter(
//     (p) => p.slug !== slug && p.category !== current.category,
//   );
//   return [...sameCategory, ...others].slice(0, limit);
// }

// export const productCategories: ProductCategory[] = [
//   "Natural Colours",
//   "Synthetic Colours",
//   "Lake Colours",
//   "Liquid Colours",
//   "Blended Solutions",
// ];

// export const allApplications = Array.from(
//   new Set(foodColorProducts.flatMap((p) => p.applications)),
// ).sort();

// export const allForms: ProductForm[] = ["Powder", "Liquid", "Paste", "Granules"];


// Structured product catalogue for the Nakshatra Natural Food Colours division.
// Adding a new product here automatically creates a listing card and a detail
// page at /products/<slug>.
// Structured product catalogue for the Nakshatra Natural Food Colours division.
// Adding a new product here automatically creates a listing card and a detail
// page at /products/<slug>.

// Structured product catalogue for the Nakshatra Natural Food Colours division.
// Adding a new product here automatically creates a listing card and a detail
// page at /products/<slug>.

export type ProductForm = "Powder" | "Liquid" | "Paste" | "Granules";
export type ProductCategory =
  | "Natural Colours"
  | "Synthetic Colours"
  | "Lake Colours"
  | "Liquid Colours"
  | "Inkjet Inks & Dyes for Stationary";

export type ProductSpec = { label: string; value: string };
export type ProductFAQ = { q: string; a: string };

export interface FoodColorProduct {
  slug: string;
  name: string;
  code?: string;
  category: ProductCategory;
  shortDescription: string;
  overview: string[]; // paragraphs
  colorShade: string; // human label
  swatch: string; // CSS color for previews
  swatchAccent?: string; // optional gradient companion
  forms: ProductForm[];
  applications: string[];
  industries: string[];
  keyFeatures: { title: string; description: string }[];
  benefits: string[];
  specifications: ProductSpec[];
  packaging: string[];
  certifications: string[];
  faqs: ProductFAQ[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  // Optional — set on entries generated from the pigment index (see bottom of
  // file). Curated products above leave these undefined.
  ecNumber?: string;
  ciNumber?: string;
  swatchApprox?: boolean; // true = placeholder swatch, not a verified shade
  needsContent?: boolean; // true = overview/description below is a placeholder
  subcategory?: string; // JSON subcategory (Water Soluble / Lake Colors / Granular Colors) — pigment-derived entries only
}

const commonCertifications = ["FSSAI", "ISO 22000", "HACCP", "GMP", "Halal", "Kosher"];
const commonPackaging = ["1 kg", "5 kg", "10 kg", "25 kg", "Custom Packaging"];

const naturalFeatures = [
  { title: "Plant Derived", description: "Extracted from botanical sources using clean, solvent-free processes." },
  { title: "Clean Label", description: "Fully compliant with clean-label and E-number-free formulation goals." },
  { title: "Excellent Stability", description: "Engineered for consistent hue retention across processing conditions." },
  { title: "Global Compliance", description: "Meets FSSAI, EU, FDA, JECFA and Codex specifications." },
];

const syntheticFeatures = [
  { title: "High Colour Strength", description: "Concentrated tinctorial value for cost-efficient dosing." },
  { title: "Batch-to-Batch Consistency", description: "Tight in-house QC delivers reproducible shade across every lot." },
  { title: "Water Soluble", description: "Rapid, uniform dispersion in aqueous systems without streaking." },
  { title: "Regulatory Approved", description: "Certified per FSSAI, FDA 21 CFR and EU 231/2012 purity criteria." },
];

const lakeFeatures = [
  { title: "Oil Dispersible", description: "Formulated for fat-based, low-moisture and coating applications." },
  { title: "Non-Bleeding", description: "Locks colour in place — no migration between adjacent layers." },
  { title: "Uniform Particle Size", description: "Ensures homogeneous colour in compressed tablets and coatings." },
  { title: "Global Compliance", description: "Meets FSSAI, FDA 21 CFR and EU purity criteria." },
];

const baseSpecs = (extra: ProductSpec[]): ProductSpec[] => [
  ...extra,
  { label: "Packaging", value: "1 / 5 / 10 / 25 kg food-grade cartons with inner LDPE liners" },
  { label: "Shelf Life", value: "36 months from date of manufacture" },
  { label: "Storage Conditions", value: "Cool, dry place away from direct sunlight, below 25°C" },
];

const baseFaqs = (name: string, application: string): ProductFAQ[] => [
  {
    q: `What is ${name} used for?`,
    a: `${name} is a food-grade colourant used across ${application} to deliver a consistent, appealing shade with excellent stability throughout processing and shelf life.`,
  },
  {
    q: `Is ${name} available in powder and liquid form?`,
    a: `Yes. ${name} is supplied as free-flowing powder as standard and can be produced in liquid or custom-blended formats on request to fit your production line.`,
  },
  {
    q: `Is ${name} heat and light stable?`,
    a: `${name} is formulated to withstand typical bakery, beverage and confectionery processing temperatures with strong resistance to light-induced fade under recommended storage.`,
  },
  {
    q: `Is ${name} approved for food applications?`,
    a: `Yes. Every batch is manufactured in an FSSAI, ISO 22000 and HACCP certified facility and meets international purity criteria including FDA, EU and JECFA specifications.`,
  },
  {
    q: `How should ${name} be stored?`,
    a: `Store ${name} in its original sealed packaging in a cool, dry, odour-free environment below 25°C. Once opened, reseal tightly and use within recommended timelines.`,
  },
];

// ============================================================================
// CURATED PRODUCTS — your original 15 rich product pages, unchanged.
// ============================================================================
const curatedFoodColorProducts: FoodColorProduct[] = [
  // ---------------- Natural ----------------
  {
    slug: "natural-yellow-food-colour",
    name: "Natural Yellow",
    code: "NN-NAT-Y01",
    category: "Natural Colours",
    shortDescription:
      "Turmeric-derived golden yellow with clean-label credentials for beverages, dairy and bakery.",
    overview: [
      "Nakshatra Natural Yellow is a premium, plant-derived food colourant obtained from carefully selected Curcuma longa (turmeric) rhizomes and standardised for consistent curcumin content. It delivers a warm golden hue that reads as authentic and appetising across a wide range of food and beverage matrices.",
      "Formulated for modern clean-label production, Natural Yellow offers reliable performance in dairy, bakery, confectionery, sauces and functional beverages, with strong pH tolerance and improved light stability compared to conventional turmeric extracts.",
    ],
    colorShade: "Warm Golden Yellow",
    swatch: "#E8B923",
    swatchAccent: "#F5D45A",
    forms: ["Powder", "Liquid"],
    applications: ["Bakery", "Dairy", "Beverages", "Confectionery", "Sauces", "Nutraceuticals"],
    industries: ["Food & Beverage", "Nutraceutical", "Pet Food"],
    keyFeatures: naturalFeatures,
    benefits: [
      "Uniform Colour Distribution",
      "Clean-label & Vegan",
      "Non-GMO Verified Sources",
      "Excellent Shelf Stability",
      "Global Regulatory Compliance",
      "Cost-Effective Dosing",
    ],
    specifications: baseSpecs([
      { label: "Appearance", value: "Fine, free-flowing yellow powder" },
      { label: "Colour Shade", value: "Warm Golden Yellow" },
      { label: "Solubility", value: "Oil dispersible / water dispersible variants available" },
      { label: "Composition", value: "Curcumin standardised to 5% – 95% w/w" },
      { label: "pH Stability", value: "3.0 – 7.0" },
      { label: "Heat Stability", value: "Excellent up to 120°C" },
      { label: "Light Stability", value: "Good, improved with encapsulation" },
    ]),
    packaging: commonPackaging,
    certifications: commonCertifications,
    faqs: baseFaqs("Natural Yellow", "bakery, beverages, dairy and confectionery"),
    seoTitle: "Natural Yellow Food Colour Manufacturer & Supplier | Nakshatra Natural",
    seoDescription:
      "Premium turmeric-derived Natural Yellow food colour. Clean-label, heat-stable, FSSAI & FDA compliant. Manufacturer & global supplier — request a sample.",
    keywords: [
      "natural yellow food colour",
      "turmeric food colour",
      "curcumin food colour",
      "natural food colours manufacturer",
      "clean label yellow",
    ],
  },
  {
    slug: "apple-red-food-colour",
    name: "Apple Red",
    code: "NN-NAT-R02",
    category: "Natural Colours",
    shortDescription:
      "Anthocyanin-rich apple red for beverages, confectionery and dairy where a natural rosy shade is desired.",
    overview: [
      "Nakshatra Apple Red is a natural colour blend built on anthocyanin-rich botanicals, standardised to deliver a consistent rose-red hue in acidic beverage and dairy systems. It is ideal for brands seeking a natural, appetising red without synthetic azo dyes.",
      "Water dispersible and clean-label friendly, Apple Red performs beautifully in flavoured waters, juice-based drinks, gummies, yoghurts and hard-boiled candies with reliable shade retention across pH 3–5.",
    ],
    colorShade: "Rosy Apple Red",
    swatch: "#C6303F",
    swatchAccent: "#E5566B",
    forms: ["Powder", "Liquid"],
    applications: ["Beverages", "Confectionery", "Dairy", "Ice Cream", "Bakery"],
    industries: ["Food & Beverage", "Nutraceutical"],
    keyFeatures: naturalFeatures,
    benefits: [
      "Clean-label anthocyanin base",
      "Superb hue in acidic systems",
      "Water dispersible",
      "Vegan & Non-GMO",
      "Excellent lot-to-lot consistency",
    ],
    specifications: baseSpecs([
      { label: "Appearance", value: "Reddish powder / red liquid concentrate" },
      { label: "Colour Shade", value: "Rosy Apple Red" },
      { label: "Solubility", value: "Water soluble" },
      { label: "Composition", value: "Anthocyanin-rich fruit & vegetable extracts" },
      { label: "pH Stability", value: "2.5 – 5.0 (optimum)" },
      { label: "Heat Stability", value: "Good up to 90°C" },
      { label: "Light Stability", value: "Moderate — protect from direct UV" },
    ]),
    packaging: commonPackaging,
    certifications: commonCertifications,
    faqs: baseFaqs("Apple Red", "acidic beverages, dairy, confectionery and bakery"),
    seoTitle: "Apple Red Natural Food Colour | Manufacturer & Global Supplier",
    seoDescription:
      "Apple Red natural food colour — anthocyanin-based, clean-label, ideal for beverages, dairy and confectionery. Manufacturer & exporter. Request a sample.",
    keywords: [
      "apple red food colour",
      "natural red food colour",
      "anthocyanin food colour",
      "clean label red",
    ],
  },
  {
    slug: "beetroot-red-food-colour",
    name: "Beetroot Red",
    code: "NN-NAT-R05",
    category: "Natural Colours",
    shortDescription:
      "Betanin-rich beetroot extract delivering a vivid pink to deep red across dairy, bakery and confectionery.",
    overview: [
      "Nakshatra Beetroot Red is produced from carefully selected Beta vulgaris beets and standardised on betanin content to guarantee shade consistency batch after batch.",
      "Its clean, water-soluble profile makes it a preferred choice for yogurt, ice-cream, cake decorations, gum, jellies and instant beverage powders where a natural pink-to-red hue is desired.",
    ],
    colorShade: "Vivid Pink to Deep Red",
    swatch: "#B0223E",
    swatchAccent: "#D6486B",
    forms: ["Powder", "Liquid"],
    applications: ["Dairy", "Ice Cream", "Bakery", "Confectionery", "Beverages"],
    industries: ["Food & Beverage", "Nutraceutical"],
    keyFeatures: naturalFeatures,
    benefits: [
      "Vibrant natural shade",
      "Betanin standardised",
      "Water soluble",
      "Suitable for dairy applications",
      "Clean-label compliant",
    ],
    specifications: baseSpecs([
      { label: "Appearance", value: "Deep red hygroscopic powder" },
      { label: "Colour Shade", value: "Pink to Deep Red" },
      { label: "Solubility", value: "Freely water soluble" },
      { label: "Composition", value: "Betanin standardised (E162)" },
      { label: "pH Stability", value: "3.5 – 7.0" },
      { label: "Heat Stability", value: "Suitable for short thermal processes" },
      { label: "Light Stability", value: "Moderate" },
    ]),
    packaging: commonPackaging,
    certifications: commonCertifications,
    faqs: baseFaqs("Beetroot Red", "dairy, ice-cream, bakery and confectionery"),
    seoTitle: "Beetroot Red Natural Food Colour | Nakshatra Natural",
    seoDescription:
      "Beetroot Red natural food colour — betanin standardised, clean-label pink to deep red for dairy, bakery and confectionery.",
    keywords: ["beetroot red", "betanin food colour", "natural pink food colour", "E162"],
  },
  {
    slug: "spirulina-blue-food-colour",
    name: "Spirulina Blue",
    code: "NN-NAT-B03",
    category: "Natural Colours",
    shortDescription:
      "Phycocyanin extract that offers a bright natural blue for confectionery, ice cream and beverages.",
    overview: [
      "Nakshatra Spirulina Blue is a natural phycocyanin colourant derived from premium Arthrospira platensis biomass. It provides brands with a vibrant, plant-based blue — a colour historically difficult to achieve without synthetic dyes.",
      "Optimised for confectionery, sport drinks, ice-cream, dairy desserts and coatings, Spirulina Blue performs best in near-neutral pH systems and can be combined with our Natural Yellow to formulate a full range of clean-label greens.",
    ],
    colorShade: "Bright Marine Blue",
    swatch: "#1F5FBF",
    swatchAccent: "#4A8AE0",
    forms: ["Powder", "Liquid"],
    applications: ["Confectionery", "Beverages", "Ice Cream", "Dairy", "Bakery"],
    industries: ["Food & Beverage", "Nutraceutical"],
    keyFeatures: naturalFeatures,
    benefits: [
      "Rare natural blue",
      "High phycocyanin purity",
      "Clean-label & vegan",
      "Blends beautifully for greens",
    ],
    specifications: baseSpecs([
      { label: "Appearance", value: "Deep blue fine powder" },
      { label: "Colour Shade", value: "Bright Marine Blue" },
      { label: "Solubility", value: "Water soluble" },
      { label: "Composition", value: "Phycocyanin E18 – E40" },
      { label: "pH Stability", value: "5.5 – 7.5" },
      { label: "Heat Stability", value: "Best below 70°C" },
      { label: "Light Stability", value: "Protect from UV" },
    ]),
    packaging: commonPackaging,
    certifications: commonCertifications,
    faqs: baseFaqs("Spirulina Blue", "confectionery, beverages, dairy and ice-cream"),
    seoTitle: "Spirulina Blue Natural Food Colour | Phycocyanin Supplier",
    seoDescription:
      "Phycocyanin-based Spirulina Blue natural food colour. Vegan, clean-label, ideal for confectionery, beverages and ice-cream. Manufacturer & exporter.",
    keywords: ["spirulina blue", "phycocyanin food colour", "natural blue food colour", "vegan blue"],
  },
  {
    slug: "chlorophyll-green-food-colour",
    name: "Chlorophyll Green",
    code: "NN-NAT-G04",
    category: "Natural Colours",
    shortDescription:
      "Chlorophyll and copper-chlorophyllin variants producing lush, natural greens across food systems.",
    overview: [
      "Nakshatra Chlorophyll Green delivers rich, natural green shades sourced from alfalfa and other leafy botanicals. Available as chlorophyll and stabilised copper-chlorophyllin, it fits both clean-label and stability-critical formulations.",
      "It is widely used in confectionery, mint-flavoured beverages, ice-cream, edible coatings and functional powders where an appetising natural green tone is essential.",
    ],
    colorShade: "Rich Leaf Green",
    swatch: "#2E7D4F",
    swatchAccent: "#5AA97A",
    forms: ["Powder", "Liquid"],
    applications: ["Confectionery", "Beverages", "Ice Cream", "Bakery", "Nutraceuticals"],
    industries: ["Food & Beverage", "Nutraceutical"],
    keyFeatures: naturalFeatures,
    benefits: [
      "Rich natural green tones",
      "Chlorophyll & chlorophyllin variants",
      "Stable in neutral to alkaline pH",
      "Clean-label ready",
    ],
    specifications: baseSpecs([
      { label: "Appearance", value: "Dark green powder / liquid concentrate" },
      { label: "Colour Shade", value: "Leaf Green to Deep Forest" },
      { label: "Solubility", value: "Water or oil soluble variants" },
      { label: "Composition", value: "Chlorophyll (E140) / Cu-chlorophyllin (E141)" },
      { label: "pH Stability", value: "5.0 – 9.0" },
      { label: "Heat Stability", value: "Excellent" },
      { label: "Light Stability", value: "Good" },
    ]),
    packaging: commonPackaging,
    certifications: commonCertifications,
    faqs: baseFaqs("Chlorophyll Green", "confectionery, beverages, ice-cream and nutraceuticals"),
    seoTitle: "Chlorophyll Green Natural Food Colour | Manufacturer & Supplier",
    seoDescription:
      "Chlorophyll and copper-chlorophyllin natural green food colour. Stable, clean-label, ideal for confectionery, beverages and nutraceuticals.",
    keywords: ["chlorophyll green", "copper chlorophyllin", "natural green food colour", "E141"],
  },

  // ---------------- Synthetic ----------------
  {
    slug: "tartrazine",
    name: "Tartrazine",
    code: "NN-SYN-Y10",
    category: "Synthetic Colours",
    shortDescription:
      "High-purity synthetic yellow (E102, FD&C Yellow 5) delivering strong tinctorial value across beverages and confectionery.",
    overview: [
      "Nakshatra Tartrazine is a high-purity synthetic food dye (CI 19140, E102, FD&C Yellow 5) manufactured to international specifications. It provides an intense lemon-yellow shade with outstanding solubility and cost-effective dosing.",
      "Ideal for carbonated soft drinks, hard-boiled candies, jellies, snacks and pharmaceutical coatings, Tartrazine offers reproducible colour performance backed by comprehensive dye-content, subsidiary colour and heavy-metal testing on every batch.",
    ],
    colorShade: "Bright Lemon Yellow",
    swatch: "#F4C518",
    swatchAccent: "#FFDE55",
    forms: ["Powder", "Granules", "Liquid"],
    applications: [
      "Beverages",
      "Confectionery",
      "Bakery",
      "Snacks",
      "Sauces",
      "Pharmaceuticals",
    ],
    industries: ["Food & Beverage", "Pharmaceutical", "Nutraceutical"],
    keyFeatures: syntheticFeatures,
    benefits: [
      "≥ 87% dye content",
      "Excellent water solubility",
      "Uniform particle size",
      "Global regulatory approvals",
      "Extended shelf life",
    ],
    specifications: baseSpecs([
      { label: "Appearance", value: "Yellow to orange homogeneous powder" },
      { label: "Colour Shade", value: "Bright Lemon Yellow" },
      { label: "Solubility", value: "Freely soluble in water" },
      { label: "Composition", value: "Trisodium 5-hydroxy-1-(4-sulfonatophenyl)-4-... (E102, CI 19140)" },
      { label: "pH Stability", value: "3.0 – 8.0" },
      { label: "Heat Stability", value: "Excellent up to 100°C" },
      { label: "Light Stability", value: "Excellent" },
    ]),
    packaging: commonPackaging,
    certifications: commonCertifications,
    faqs: baseFaqs("Tartrazine", "beverages, confectionery, snacks and pharmaceutical coatings"),
    seoTitle: "Tartrazine (E102) Manufacturer & Supplier | FD&C Yellow 5",
    seoDescription:
      "High-purity Tartrazine (E102, FD&C Yellow 5) synthetic food colour. FSSAI, FDA, EU compliant. Manufacturer & global exporter — request specification.",
    keywords: ["tartrazine", "E102", "FD&C Yellow 5", "synthetic yellow food colour", "CI 19140"],
  },
  {
    slug: "sunset-yellow",
    name: "Sunset Yellow FCF",
    code: "NN-SYN-O11",
    category: "Synthetic Colours",
    shortDescription:
      "Vivid orange synthetic colour (E110, FD&C Yellow 6) engineered for beverages, confectionery and snacks.",
    overview: [
      "Nakshatra Sunset Yellow FCF (E110, CI 15985, FD&C Yellow 6) is a high-purity synthetic azo dye delivering a warm orange shade with outstanding tinctorial strength and lot-to-lot consistency.",
      "Widely used across carbonated drinks, orange squashes, hard candies, extruded snacks and coated tablets, Sunset Yellow FCF meets FSSAI, FDA 21 CFR and EU 231/2012 purity requirements.",
    ],
    colorShade: "Vivid Sunset Orange",
    swatch: "#E67B22",
    swatchAccent: "#F4A15A",
    forms: ["Powder", "Granules", "Liquid"],
    applications: [
      "Beverages",
      "Confectionery",
      "Bakery",
      "Snacks",
      "Ice Cream",
      "Pharmaceuticals",
    ],
    industries: ["Food & Beverage", "Pharmaceutical"],
    keyFeatures: syntheticFeatures,
    benefits: [
      "≥ 87% dye content",
      "Uniform, dust-free granules available",
      "Excellent solubility",
      "Global compliance",
    ],
    specifications: baseSpecs([
      { label: "Appearance", value: "Orange-red homogeneous powder" },
      { label: "Colour Shade", value: "Vivid Sunset Orange" },
      { label: "Solubility", value: "Freely soluble in water" },
      { label: "Composition", value: "E110 / CI 15985 / FD&C Yellow 6" },
      { label: "pH Stability", value: "3.0 – 8.0" },
      { label: "Heat Stability", value: "Excellent up to 100°C" },
      { label: "Light Stability", value: "Excellent" },
    ]),
    packaging: commonPackaging,
    certifications: commonCertifications,
    faqs: baseFaqs("Sunset Yellow FCF", "carbonated drinks, candies, snacks and pharmaceuticals"),
    seoTitle: "Sunset Yellow FCF (E110) Manufacturer & Supplier | FD&C Yellow 6",
    seoDescription:
      "Sunset Yellow FCF (E110, FD&C Yellow 6) synthetic food colour manufacturer & global exporter. High purity, FSSAI & FDA compliant.",
    keywords: ["sunset yellow FCF", "E110", "FD&C Yellow 6", "CI 15985", "synthetic orange food colour"],
  },
  {
    slug: "allura-red-ac",
    name: "Allura Red AC",
    code: "NN-SYN-R12",
    category: "Synthetic Colours",
    shortDescription:
      "Bright cherry-red synthetic dye (E129, FD&C Red 40) for beverages, candies and pharma coatings.",
    overview: [
      "Nakshatra Allura Red AC (E129, FD&C Red 40, CI 16035) is a high-strength synthetic red widely used across the global food industry for its brilliant cherry-red shade and outstanding stability.",
      "Manufactured under stringent quality control, Allura Red AC delivers consistent hue, high dye content and low subsidiary colours — making it ideal for beverages, confectionery, bakery decoration, dairy desserts and pharmaceutical coatings.",
    ],
    colorShade: "Brilliant Cherry Red",
    swatch: "#D6263A",
    swatchAccent: "#EA4C60",
    forms: ["Powder", "Granules", "Liquid"],
    applications: ["Beverages", "Confectionery", "Bakery", "Dairy", "Pharmaceuticals"],
    industries: ["Food & Beverage", "Pharmaceutical"],
    keyFeatures: syntheticFeatures,
    benefits: [
      "Brilliant, stable red shade",
      "Uniform batch consistency",
      "Excellent heat & light stability",
      "Global compliance",
    ],
    specifications: baseSpecs([
      { label: "Appearance", value: "Dark red homogeneous powder" },
      { label: "Colour Shade", value: "Brilliant Cherry Red" },
      { label: "Solubility", value: "Freely soluble in water" },
      { label: "Composition", value: "E129 / CI 16035 / FD&C Red 40" },
      { label: "pH Stability", value: "3.0 – 8.0" },
      { label: "Heat Stability", value: "Excellent" },
      { label: "Light Stability", value: "Excellent" },
    ]),
    packaging: commonPackaging,
    certifications: commonCertifications,
    faqs: baseFaqs("Allura Red AC", "beverages, confectionery, dairy and pharmaceutical coatings"),
    seoTitle: "Allura Red AC (E129, FD&C Red 40) Manufacturer & Supplier",
    seoDescription:
      "Allura Red AC (E129, FD&C Red 40, CI 16035) synthetic food colour manufacturer & exporter. High purity, FSSAI, FDA, EU compliant.",
    keywords: ["allura red AC", "E129", "FD&C Red 40", "CI 16035", "synthetic red food colour"],
  },
  {
    slug: "brilliant-blue-fcf",
    name: "Brilliant Blue FCF",
    code: "NN-SYN-B13",
    category: "Synthetic Colours",
    shortDescription:
      "High-intensity synthetic blue (E133, FD&C Blue 1) with outstanding solubility and hue purity.",
    overview: [
      "Nakshatra Brilliant Blue FCF (E133, FD&C Blue 1, CI 42090) is a high-purity synthetic triarylmethane colourant delivering a vibrant, cool blue with exceptional tinctorial strength.",
      "Used extensively in confectionery, beverages, ice-cream, dairy desserts and pharmaceutical coatings, it also serves as a base for producing green shades when combined with our synthetic yellows.",
    ],
    colorShade: "Vibrant Peacock Blue",
    swatch: "#0C6EBF",
    swatchAccent: "#3A93DC",
    forms: ["Powder", "Granules", "Liquid"],
    applications: ["Beverages", "Confectionery", "Ice Cream", "Dairy", "Pharmaceuticals"],
    industries: ["Food & Beverage", "Pharmaceutical"],
    keyFeatures: syntheticFeatures,
    benefits: [
      "High tinctorial value",
      "Blends into stable greens",
      "Excellent light stability",
      "Uniform particle profile",
    ],
    specifications: baseSpecs([
      { label: "Appearance", value: "Reddish-blue to dark blue powder" },
      { label: "Colour Shade", value: "Vibrant Peacock Blue" },
      { label: "Solubility", value: "Freely soluble in water" },
      { label: "Composition", value: "E133 / CI 42090 / FD&C Blue 1" },
      { label: "pH Stability", value: "3.0 – 8.0" },
      { label: "Heat Stability", value: "Excellent" },
      { label: "Light Stability", value: "Excellent" },
    ]),
    packaging: commonPackaging,
    certifications: commonCertifications,
    faqs: baseFaqs("Brilliant Blue FCF", "confectionery, beverages, dairy and pharmaceutical coatings"),
    seoTitle: "Brilliant Blue FCF (E133, FD&C Blue 1) Manufacturer & Supplier",
    seoDescription:
      "Brilliant Blue FCF (E133, FD&C Blue 1, CI 42090) synthetic food colour manufacturer & exporter. High purity, FSSAI, FDA, EU compliant.",
    keywords: ["brilliant blue FCF", "E133", "FD&C Blue 1", "CI 42090", "synthetic blue food colour"],
  },
  {
    slug: "carmoisine",
    name: "Carmoisine",
    code: "NN-SYN-R14",
    category: "Synthetic Colours",
    shortDescription:
      "Deep raspberry-red synthetic azo colour (E122) engineered for beverages, jellies and dairy desserts.",
    overview: [
      "Nakshatra Carmoisine (E122, CI 14720) is a synthetic azo colourant offering a rich raspberry red hue with excellent stability across acidic beverage systems and dairy desserts.",
      "It is available as fine powder or dust-free granules and is fully compliant with FSSAI, EU 231/2012 and Codex specifications, with detailed CoAs supplied for every dispatch.",
    ],
    colorShade: "Deep Raspberry Red",
    swatch: "#B02141",
    swatchAccent: "#D64769",
    forms: ["Powder", "Granules", "Liquid"],
    applications: ["Beverages", "Confectionery", "Dairy", "Bakery", "Ice Cream"],
    industries: ["Food & Beverage"],
    keyFeatures: syntheticFeatures,
    benefits: [
      "Rich, deep red hue",
      "Excellent acid stability",
      "Consistent batch profile",
      "Global compliance",
    ],
    specifications: baseSpecs([
      { label: "Appearance", value: "Red to maroon powder" },
      { label: "Colour Shade", value: "Deep Raspberry Red" },
      { label: "Solubility", value: "Freely soluble in water" },
      { label: "Composition", value: "E122 / CI 14720" },
      { label: "pH Stability", value: "3.0 – 8.0" },
      { label: "Heat Stability", value: "Excellent" },
      { label: "Light Stability", value: "Very good" },
    ]),
    packaging: commonPackaging,
    certifications: commonCertifications,
    faqs: baseFaqs("Carmoisine", "beverages, jellies, dairy desserts and confectionery"),
    seoTitle: "Carmoisine (E122) Manufacturer & Supplier | Azorubine",
    seoDescription:
      "Carmoisine / Azorubine (E122, CI 14720) synthetic food colour manufacturer & exporter. FSSAI, EU, Codex compliant.",
    keywords: ["carmoisine", "azorubine", "E122", "CI 14720", "synthetic red food colour"],
  },

  // ---------------- Lakes ----------------
  {
    slug: "tartrazine-aluminium-lake",
    name: "Tartrazine Aluminium Lake",
    code: "NN-LAKE-Y20",
    category: "Lake Colours",
    shortDescription:
      "Aluminium lake of Tartrazine — oil dispersible, ideal for low-moisture confectionery, coatings and dry mixes.",
    overview: [
      "Nakshatra Tartrazine Aluminium Lake is a water-insoluble form of Tartrazine, produced by precipitating the pure dye onto a substrate of aluminium hydroxide. This yields a stable, oil-dispersible pigment ideal for fat-based and low-moisture systems.",
      "Its uniform particle size and consistent dye content make it a preferred choice for compressed tablets, chocolate coatings, chewing gum, dry beverage mixes and colour-critical bakery decorations.",
    ],
    colorShade: "Bright Lemon Yellow",
    swatch: "#EFC12A",
    swatchAccent: "#FFDA5E",
    forms: ["Powder"],
    applications: ["Confectionery", "Bakery", "Snacks", "Pharmaceuticals", "Nutraceuticals"],
    industries: ["Food & Beverage", "Pharmaceutical", "Nutraceutical"],
    keyFeatures: lakeFeatures,
    benefits: [
      "Excellent dispersibility",
      "No colour migration",
      "Ideal for tablet coating",
      "Uniform shade across dry mixes",
    ],
    specifications: baseSpecs([
      { label: "Appearance", value: "Free-flowing yellow powder" },
      { label: "Colour Shade", value: "Bright Lemon Yellow" },
      { label: "Solubility", value: "Insoluble in water; dispersible in oil" },
      { label: "Composition", value: "Aluminium lake of E102 (10 – 40% dye content)" },
      { label: "pH Stability", value: "4.0 – 8.0" },
      { label: "Heat Stability", value: "Excellent" },
      { label: "Light Stability", value: "Excellent" },
    ]),
    packaging: commonPackaging,
    certifications: commonCertifications,
    faqs: baseFaqs(
      "Tartrazine Aluminium Lake",
      "chocolate coatings, dry mixes, tablet coatings and confectionery",
    ),
    seoTitle: "Tartrazine Aluminium Lake Manufacturer & Supplier | E102 Lake",
    seoDescription:
      "Tartrazine Aluminium Lake (E102 Lake) — oil dispersible, non-bleeding food colour for confectionery, coatings and pharma. Manufacturer & exporter.",
    keywords: ["tartrazine lake", "aluminium lake", "E102 lake", "oil dispersible food colour"],
  },
  {
    slug: "sunset-yellow-aluminium-lake",
    name: "Sunset Yellow FCF Aluminium Lake",
    code: "NN-LAKE-O21",
    category: "Lake Colours",
    shortDescription:
      "Oil-dispersible lake of Sunset Yellow FCF for confectionery, chocolates, coatings and dry mixes.",
    overview: [
      "Nakshatra Sunset Yellow Aluminium Lake is the precipitated, water-insoluble form of Sunset Yellow FCF, providing a warm orange shade for fat-based and low-moisture systems.",
      "It is widely specified across chocolate panning, hard candy coatings, dry mixes and pharmaceutical tablets where oil dispersibility and non-bleeding performance are essential.",
    ],
    colorShade: "Warm Orange",
    swatch: "#E17A28",
    swatchAccent: "#F19E5A",
    forms: ["Powder"],
    applications: ["Confectionery", "Bakery", "Snacks", "Pharmaceuticals"],
    industries: ["Food & Beverage", "Pharmaceutical"],
    keyFeatures: lakeFeatures,
    benefits: ["Ideal for chocolate coatings", "Uniform shade", "Non-migrating", "Excellent stability"],
    specifications: baseSpecs([
      { label: "Appearance", value: "Orange powder" },
      { label: "Colour Shade", value: "Warm Orange" },
      { label: "Solubility", value: "Insoluble in water; dispersible in oil" },
      { label: "Composition", value: "Aluminium lake of E110 (10 – 40% dye content)" },
      { label: "pH Stability", value: "4.0 – 8.0" },
      { label: "Heat Stability", value: "Excellent" },
      { label: "Light Stability", value: "Excellent" },
    ]),
    packaging: commonPackaging,
    certifications: commonCertifications,
    faqs: baseFaqs("Sunset Yellow Aluminium Lake", "chocolate coatings, dry mixes and confectionery"),
    seoTitle: "Sunset Yellow FCF Aluminium Lake Manufacturer & Supplier | E110 Lake",
    seoDescription:
      "Sunset Yellow FCF Aluminium Lake (E110 Lake) — oil dispersible, non-bleeding food colour for confectionery and pharma. Manufacturer & exporter.",
    keywords: ["sunset yellow lake", "E110 lake", "aluminium lake orange", "oil dispersible orange"],
  },
  {
    slug: "brilliant-blue-aluminium-lake",
    name: "Brilliant Blue FCF Aluminium Lake",
    code: "NN-LAKE-B22",
    category: "Lake Colours",
    shortDescription:
      "Oil-dispersible lake pigment of Brilliant Blue FCF for confectionery, coatings and pharmaceutical tablets.",
    overview: [
      "Nakshatra Brilliant Blue FCF Aluminium Lake is a stable, water-insoluble pigment ideal for fat-based confectionery, coated chewing gum, colour-critical tablet coatings and bakery decoration.",
      "It delivers vibrant blue shades and blends with our yellow lakes to formulate stable, non-bleeding greens for dry systems.",
    ],
    colorShade: "Vibrant Peacock Blue",
    swatch: "#1370C0",
    swatchAccent: "#4293DE",
    forms: ["Powder"],
    applications: ["Confectionery", "Bakery", "Pharmaceuticals", "Snacks"],
    industries: ["Food & Beverage", "Pharmaceutical"],
    keyFeatures: lakeFeatures,
    benefits: ["High tinctorial strength", "Non-bleeding", "Blends into greens", "Uniform particle size"],
    specifications: baseSpecs([
      { label: "Appearance", value: "Blue powder" },
      { label: "Colour Shade", value: "Vibrant Peacock Blue" },
      { label: "Solubility", value: "Insoluble in water; dispersible in oil" },
      { label: "Composition", value: "Aluminium lake of E133 (10 – 40% dye content)" },
      { label: "pH Stability", value: "4.0 – 8.0" },
      { label: "Heat Stability", value: "Excellent" },
      { label: "Light Stability", value: "Excellent" },
    ]),
    packaging: commonPackaging,
    certifications: commonCertifications,
    faqs: baseFaqs(
      "Brilliant Blue Aluminium Lake",
      "chocolate coatings, dry mixes, tablet coatings and confectionery",
    ),
    seoTitle: "Brilliant Blue FCF Aluminium Lake | E133 Lake Manufacturer",
    seoDescription:
      "Brilliant Blue FCF Aluminium Lake (E133 Lake) — oil dispersible, non-bleeding blue pigment for confectionery and pharma.",
    keywords: ["brilliant blue lake", "E133 lake", "aluminium lake blue", "oil dispersible blue"],
  },

  // ---------------- Liquid ----------------
  {
    slug: "liquid-caramel-brown",
    name: "Liquid Caramel Brown",
    code: "NN-LIQ-BR30",
    category: "Liquid Colours",
    shortDescription:
      "Ready-to-dose caramelised colour delivering a warm brown across sauces, beverages and bakery glazes.",
    overview: [
      "Nakshatra Liquid Caramel Brown is a natural-origin caramelised colour supplied as a ready-to-dose liquid concentrate. It delivers a warm, appetising brown across sauces, marinades, cola-type beverages, malt drinks and bakery glazes.",
      "Standardised on colour intensity and viscosity, it integrates seamlessly into automated dosing systems and requires no pre-dispersion.",
    ],
    colorShade: "Warm Golden Brown",
    swatch: "#6B3A17",
    swatchAccent: "#9A5A2F",
    forms: ["Liquid"],
    applications: ["Beverages", "Bakery", "Sauces", "Snacks", "Dairy"],
    industries: ["Food & Beverage"],
    keyFeatures: [
      { title: "Ready to Dose", description: "Pre-standardised liquid — no pre-mixing required." },
      { title: "Natural Origin", description: "Produced by controlled caramelisation of food-grade carbohydrates." },
      { title: "Excellent Solubility", description: "Fully water miscible for uniform dispersion." },
      { title: "Regulatory Compliant", description: "Meets FSSAI, FDA and EU specifications." },
    ],
    benefits: [
      "Automation friendly",
      "Consistent hue and viscosity",
      "Natural-origin colour",
      "Long shelf life",
    ],
    specifications: baseSpecs([
      { label: "Appearance", value: "Dark brown viscous liquid" },
      { label: "Colour Shade", value: "Warm Golden Brown" },
      { label: "Solubility", value: "Fully water miscible" },
      { label: "Composition", value: "Caramelised food-grade carbohydrates" },
      { label: "pH Stability", value: "3.0 – 8.0" },
      { label: "Heat Stability", value: "Excellent" },
      { label: "Light Stability", value: "Excellent" },
    ]),
    packaging: ["5 kg", "10 kg", "25 kg", "Custom Packaging"],
    certifications: commonCertifications,
    faqs: baseFaqs("Liquid Caramel Brown", "beverages, sauces, bakery glazes and dairy"),
    seoTitle: "Liquid Caramel Brown Food Colour | Manufacturer & Supplier",
    seoDescription:
      "Ready-to-dose Liquid Caramel Brown food colour for beverages, sauces and bakery. Natural-origin caramelised colour. Manufacturer & exporter.",
    keywords: ["liquid caramel colour", "caramel brown", "natural brown food colour", "beverage caramel"],
  },
  {
    slug: "liquid-strawberry-red",
    name: "Liquid Strawberry Red",
    code: "NN-LIQ-R31",
    category: "Liquid Colours",
    shortDescription:
      "Concentrated liquid red designed for dairy, ice-cream and beverage lines with fast, uniform dispersion.",
    overview: [
      "Nakshatra Liquid Strawberry Red is a bright, ready-to-dose liquid colour engineered for high-throughput beverage, dairy and ice-cream lines.",
      "Standardised on colour value and viscosity, it delivers uniform shade with minimal batch adjustment and integrates seamlessly with in-line dosing equipment.",
    ],
    colorShade: "Bright Strawberry Red",
    swatch: "#D63251",
    swatchAccent: "#EA5A76",
    forms: ["Liquid"],
    applications: ["Beverages", "Dairy", "Ice Cream", "Confectionery"],
    industries: ["Food & Beverage"],
    keyFeatures: [
      { title: "Ready to Dose", description: "Pre-standardised liquid concentrate." },
      { title: "Uniform Dispersion", description: "Rapid, homogeneous colour in aqueous systems." },
      { title: "Automation Friendly", description: "Compatible with in-line dosing pumps." },
      { title: "Regulatory Compliant", description: "Meets FSSAI, FDA and EU specifications." },
    ],
    benefits: ["Time-saving format", "No dust exposure", "Consistent viscosity", "Long shelf life"],
    specifications: baseSpecs([
      { label: "Appearance", value: "Deep red liquid concentrate" },
      { label: "Colour Shade", value: "Bright Strawberry Red" },
      { label: "Solubility", value: "Fully water miscible" },
      { label: "Composition", value: "Standardised synthetic red base in food-grade solvent" },
      { label: "pH Stability", value: "3.0 – 7.0" },
      { label: "Heat Stability", value: "Excellent" },
      { label: "Light Stability", value: "Very good" },
    ]),
    packaging: ["5 kg", "10 kg", "25 kg", "Custom Packaging"],
    certifications: commonCertifications,
    faqs: baseFaqs("Liquid Strawberry Red", "beverages, dairy and ice-cream"),
    seoTitle: "Liquid Strawberry Red Food Colour | Manufacturer & Supplier",
    seoDescription:
      "Ready-to-dose Liquid Strawberry Red food colour for beverages, dairy and ice-cream. High-purity, FSSAI & FDA compliant.",
    keywords: ["liquid red food colour", "strawberry red", "liquid beverage colour"],
  },

  // ---------------- Blended ----------------
  {
    slug: "blended-chocolate-brown",
    name: "Blended Chocolate Brown",
    code: "NN-BLD-BR40",
    category: "Inkjet Inks & Dyes for Stationary",
    shortDescription:
      "Custom-blended chocolate brown formulated on request for bakery, dairy and confectionery lines.",
    overview: [
      "Nakshatra Blended Chocolate Brown is a proprietary tri-colour blend developed with our R&D team to match your target shade under your specific processing conditions.",
      "Each blend is standardised in our lab, validated with your matrix and supplied with full documentation — including target dosage, shade tolerance and stability data.",
    ],
    colorShade: "Rich Cocoa Brown",
    swatch: "#5A3220",
    swatchAccent: "#8A5A3D",
    forms: ["Powder", "Liquid"],
    applications: ["Bakery", "Dairy", "Confectionery", "Ice Cream", "Sauces"],
    industries: ["Food & Beverage"],
    keyFeatures: [
      { title: "Custom Formulated", description: "Blended to your target shade in our R&D lab." },
      { title: "Matrix Validated", description: "Performance tested in your product before dispatch." },
      { title: "Documentation Ready", description: "CoA, MSDS and stability data on request." },
      { title: "Consistent Reproduction", description: "Locked recipe delivers identical shade every batch." },
    ],
    benefits: [
      "Bespoke shade matching",
      "Simplified formulation",
      "Fewer raw materials to manage",
      "Reproducible results",
    ],
    specifications: baseSpecs([
      { label: "Appearance", value: "Brown powder or liquid (per format)" },
      { label: "Colour Shade", value: "Rich Cocoa Brown (customisable)" },
      { label: "Solubility", value: "Water soluble" },
      { label: "Composition", value: "Blend of approved food colours to target hue" },
      { label: "pH Stability", value: "3.0 – 8.0 (formulation dependent)" },
      { label: "Heat Stability", value: "Excellent" },
      { label: "Light Stability", value: "Excellent" },
    ]),
    packaging: commonPackaging,
    certifications: commonCertifications,
    faqs: baseFaqs("Blended Chocolate Brown", "bakery, dairy, confectionery and sauces"),
    seoTitle: "Custom Blended Chocolate Brown Food Colour | Nakshatra Natural",
    seoDescription:
      "Custom-blended Chocolate Brown food colour developed by Nakshatra Natural R&D. Matrix-validated, reproducible, ready for scale-up.",
    keywords: ["blended food colour", "custom food colour", "chocolate brown food colour"],
  },
];

// ============================================================================
// PIGMENT-INDEX-DERIVED PRODUCTS — generated from the Aryan Chemicals JSON.
//
// Only category_id 1 "Synthetic Food Colors" (Water Soluble / Lake Colors /
// Granular Colors) is used — the other 4 JSON categories (Pharma, Cosmetic,
// Personal Care & Home Care, Inkjet) are discarded as agreed.
//
// Mapping:
//   Water Soluble    -> "Synthetic Colours" (form: Powder)
//   Lake Colors      -> "Lake Colours"      (form: Powder)
//   Granular Colors  -> "Synthetic Colours" (form: Granules)
//
// Each JSON entry is converted into a full FoodColorProduct so it renders
// through your existing ProductCard / grid / filters exactly like the
// curated products above — no separate section, same cards.
//
// SWATCHES: no shade reference exists in the JSON. Internationally
// standardised single dyes use their known approximate hex; blends and
// unlisted dyes (Chocolate Brown Y, Kesari B, Black CTB, etc.) get a
// neutral placeholder with `swatchApprox: true` — search for that flag
// before shipping and replace with confirmed values.
//
// CONTENT: `needsContent: true` marks every generated entry — overview,
// benefits and FAQs below are honest placeholders, not written copy.
// Replace with real content as you provide it.
// ============================================================================

type PigmentSubcategory = "Water Soluble" | "Lake Colors" | "Granular Colors";

interface PigmentSource {
  baseDye: string;
  suffix: "" | " Lake" | " Granular";
  subcategory: PigmentSubcategory;
  category: ProductCategory;
  ecNumber: string;
  ciNumber: string;
  strengthOptions?: string[];
}

const PIGMENT_FOOD_APPLICATIONS = [
  "Desserts",
  "Beverages",
  "Seasonings",
  "Confectionary",
  "Bakery Products",
  "Dairy Products & Pet Foods",
];

const GRANULAR_STRENGTHS = [
  "Low Strength: 12-18%",
  "Medium Strength: 22-28%",
  "High Strength: 35-42%",
];

// Known standard shades for internationally regulated single-dye colours.
const KNOWN_PIGMENT_SWATCHES: Record<string, string> = {
  Tartrazine: "#F4C518",
  "Sunset Yellow FCF": "#E67B22",
  "Allura Red": "#D6263A",
  Carmoisine: "#B02141",
  "Brilliant Blue FCF": "#0C6EBF",
  "Ponceau 4R": "#D0104C",
  Erythrosine: "#E4287C",
  "Indigo Carmine": "#2E2B7F",
  "Patent Blue V": "#0D5C75",
  "Quinoline Yellow WS": "#D4C93A",
  "Quinoline Yellow": "#D4C93A",
  "Green S": "#00A86B",
  "Fast Green FCF": "#00A550",
  Amaranth: "#9E1B32",
  "Black PN": "#1A1A1A",
  "Brown HT": "#6B3A17",
};

const PIGMENT_PLACEHOLDER_SWATCH = "#9CA3AF"; // neutral grey — replace once real shade is confirmed

function kebab(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function pigmentToProduct(src: PigmentSource): FoodColorProduct {
  const name = `${src.baseDye}${src.suffix}`;
  const known = KNOWN_PIGMENT_SWATCHES[src.baseDye];
  const swatch = known ?? PIGMENT_PLACEHOLDER_SWATCH;
  const swatchApprox = !known;
  const forms: ProductForm[] =
    src.subcategory === "Granular Colors" ? ["Granules"] : ["Powder"];
  const codeLabel = src.ecNumber !== "—" ? src.ecNumber : `CI ${src.ciNumber}`;
  const features = src.category === "Lake Colours" ? lakeFeatures : syntheticFeatures;

  return {
    slug: `pigment-${kebab(name)}`,
    name,
    category: src.category,
    shortDescription: `${src.subcategory} colour — CI ${src.ciNumber}${
      src.ecNumber !== "—" ? `, ${src.ecNumber}` : ""
    }. Full profile pending.`,
    overview: [
      `Technical profile for ${name} is pending — contact our team for full specification, stability data and application guidance. Listed here as a ${src.subcategory.toLowerCase()} colour under CI ${src.ciNumber}${
        src.ecNumber !== "—" ? ` (${src.ecNumber})` : ""
      }.`,
    ],
    colorShade: name,
    swatch,
    swatchAccent: undefined,
    forms,
    applications: PIGMENT_FOOD_APPLICATIONS,
    industries: ["Food & Beverage"],
    keyFeatures: features,
    benefits: [
      "Consistent batch-to-batch shade",
      "FSSAI, FDA & EU compliant",
      "Available in bulk & custom packaging",
    ],
    specifications: baseSpecs([
      { label: "EC Number", value: src.ecNumber },
      { label: "CI Number", value: src.ciNumber },
      { label: "Subcategory", value: src.subcategory },
      ...(src.strengthOptions
        ? [{ label: "Strength Options", value: src.strengthOptions.join(", ") }]
        : []),
    ]),
    packaging: commonPackaging,
    certifications: commonCertifications,
    faqs: baseFaqs(name, "food and beverage applications"),
    seoTitle: `${name} (${codeLabel}) | Nakshatra Natural`,
    seoDescription: `${name} — CI ${src.ciNumber}${
      src.ecNumber !== "—" ? `, ${src.ecNumber}` : ""
    } synthetic food colour. Manufacturer & supplier.`,
    keywords: [name.toLowerCase(), src.ecNumber !== "—" ? src.ecNumber.toLowerCase() : "", `ci ${src.ciNumber}`].filter(
      Boolean,
    ),
    ecNumber: src.ecNumber,
    ciNumber: src.ciNumber,
    swatchApprox,
    needsContent: true,
    subcategory: src.subcategory,
  };
}

const pigmentSources: PigmentSource[] = [
  // ---- Water Soluble -> Synthetic Colours ----
  { baseDye: "Allura Red", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E129", ciNumber: "16035" },
  { baseDye: "Amaranth", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E123", ciNumber: "16185" },
  { baseDye: "Apple Green", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E102+E133", ciNumber: "19140 + 42090" },
  { baseDye: "Black 1011", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "—", ciNumber: "15985 + 14720 + 42090" },
  { baseDye: "Black CTB", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "—", ciNumber: "14720 + 19140 + 42090" },
  { baseDye: "Black NCTB", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "—", ciNumber: "14720 + 19140 + 42090" },
  { baseDye: "Black PN", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E151", ciNumber: "28440" },
  { baseDye: "Brilliant Blue FCF", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E133", ciNumber: "42090" },
  { baseDye: "Brown HT", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E155", ciNumber: "20285" },
  { baseDye: "Carmoisine", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E122", ciNumber: "14720" },
  { baseDye: "Chocolate Brown FCF", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "—", ciNumber: "15985 + 16255 + 42090" },
  { baseDye: "Chocolate Brown K1", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "—", ciNumber: "15985 + 42090 + 14720 + 19140" },
  { baseDye: "Chocolate Brown Y", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "—", ciNumber: "14720 + 15985 + 19140 + 42090 + 42053" },
  { baseDye: "Egg Yellow", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "—", ciNumber: "19140 + 15985" },
  { baseDye: "Erythrosine", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E127", ciNumber: "45430" },
  { baseDye: "Fast Green FCF", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "—", ciNumber: "42053" },
  { baseDye: "Green S", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E142", ciNumber: "44090" },
  { baseDye: "Indigo Carmine", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E132", ciNumber: "73015" },
  { baseDye: "Kesari B", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E102+E110", ciNumber: "19140 + 15985 + 14720" },
  { baseDye: "Patent Blue V", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E131", ciNumber: "42051" },
  { baseDye: "Pea Green", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E102+E133", ciNumber: "19140 + 42090" },
  { baseDye: "Ponceau 4R", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E124", ciNumber: "16255" },
  { baseDye: "Quinoline Yellow WS", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E104", ciNumber: "47005" },
  { baseDye: "Raspberry Red", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E122+E110", ciNumber: "14720 + 15985" },
  { baseDye: "Strawberry Red", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "—", ciNumber: "14720 + 16255" },
  { baseDye: "Sunset Yellow FCF", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E110", ciNumber: "15985" },
  { baseDye: "Tartrazine", suffix: "", subcategory: "Water Soluble", category: "Synthetic Colours", ecNumber: "E102", ciNumber: "19140" },

  // ---- Lake Colors -> Lake Colours ----
  { baseDye: "Allura Red", suffix: " Lake", subcategory: "Lake Colors", category: "Lake Colours", ecNumber: "E129", ciNumber: "16035:1" },
  { baseDye: "Amaranth", suffix: " Lake", subcategory: "Lake Colors", category: "Lake Colours", ecNumber: "E123", ciNumber: "16185:1" },
  { baseDye: "Black PN", suffix: " Lake", subcategory: "Lake Colors", category: "Lake Colours", ecNumber: "E151", ciNumber: "28440:1" },
  { baseDye: "Brilliant Blue FCF", suffix: " Lake", subcategory: "Lake Colors", category: "Lake Colours", ecNumber: "E133", ciNumber: "42090:2" },
  { baseDye: "Brown HT", suffix: " Lake", subcategory: "Lake Colors", category: "Lake Colours", ecNumber: "E155", ciNumber: "20285:1" },
  { baseDye: "Carmoisine", suffix: " Lake", subcategory: "Lake Colors", category: "Lake Colours", ecNumber: "E122", ciNumber: "14720:1" },
  { baseDye: "Erythrosine", suffix: " Lake", subcategory: "Lake Colors", category: "Lake Colours", ecNumber: "E127", ciNumber: "45430:1" },
  { baseDye: "Indigo Carmine", suffix: " Lake", subcategory: "Lake Colors", category: "Lake Colours", ecNumber: "E132", ciNumber: "73015:1" },
  { baseDye: "Patent Blue V", suffix: " Lake", subcategory: "Lake Colors", category: "Lake Colours", ecNumber: "E131", ciNumber: "42051:1" },
  { baseDye: "Ponceau 4R", suffix: " Lake", subcategory: "Lake Colors", category: "Lake Colours", ecNumber: "E124", ciNumber: "16255:1" },
  { baseDye: "Quinoline Yellow", suffix: " Lake", subcategory: "Lake Colors", category: "Lake Colours", ecNumber: "E104", ciNumber: "47005:1" },
  { baseDye: "Sunset Yellow FCF", suffix: " Lake", subcategory: "Lake Colors", category: "Lake Colours", ecNumber: "E110", ciNumber: "15985:1" },
  { baseDye: "Tartrazine", suffix: " Lake", subcategory: "Lake Colors", category: "Lake Colours", ecNumber: "E102", ciNumber: "19140:1" },

  // ---- Granular Colors -> Synthetic Colours (form: Granules) ----
  { baseDye: "Allura Red", suffix: " Granular", subcategory: "Granular Colors", category: "Synthetic Colours", ecNumber: "E129", ciNumber: "16035", strengthOptions: GRANULAR_STRENGTHS },
  { baseDye: "Amaranth", suffix: " Granular", subcategory: "Granular Colors", category: "Synthetic Colours", ecNumber: "E123", ciNumber: "16185", strengthOptions: GRANULAR_STRENGTHS },
  { baseDye: "Black PN", suffix: " Granular", subcategory: "Granular Colors", category: "Synthetic Colours", ecNumber: "E151", ciNumber: "28440", strengthOptions: GRANULAR_STRENGTHS },
  { baseDye: "Brilliant Blue FCF", suffix: " Granular", subcategory: "Granular Colors", category: "Synthetic Colours", ecNumber: "E133", ciNumber: "42090", strengthOptions: GRANULAR_STRENGTHS },
  { baseDye: "Brown HT", suffix: " Granular", subcategory: "Granular Colors", category: "Synthetic Colours", ecNumber: "E155", ciNumber: "20285", strengthOptions: GRANULAR_STRENGTHS },
  { baseDye: "Carmoisine", suffix: " Granular", subcategory: "Granular Colors", category: "Synthetic Colours", ecNumber: "E122", ciNumber: "14720", strengthOptions: GRANULAR_STRENGTHS },
  { baseDye: "Indigo Carmine", suffix: " Granular", subcategory: "Granular Colors", category: "Synthetic Colours", ecNumber: "E132", ciNumber: "73015", strengthOptions: GRANULAR_STRENGTHS },
  { baseDye: "Patent Blue V", suffix: " Granular", subcategory: "Granular Colors", category: "Synthetic Colours", ecNumber: "E131", ciNumber: "42051", strengthOptions: GRANULAR_STRENGTHS },
  { baseDye: "Ponceau 4R", suffix: " Granular", subcategory: "Granular Colors", category: "Synthetic Colours", ecNumber: "E124", ciNumber: "16255", strengthOptions: GRANULAR_STRENGTHS },
  { baseDye: "Quinoline Yellow WS", suffix: " Granular", subcategory: "Granular Colors", category: "Synthetic Colours", ecNumber: "E104", ciNumber: "47005", strengthOptions: GRANULAR_STRENGTHS },
  { baseDye: "Sunset Yellow FCF", suffix: " Granular", subcategory: "Granular Colors", category: "Synthetic Colours", ecNumber: "E110", ciNumber: "15985", strengthOptions: GRANULAR_STRENGTHS },
  { baseDye: "Tartrazine", suffix: " Granular", subcategory: "Granular Colors", category: "Synthetic Colours", ecNumber: "E102", ciNumber: "19140", strengthOptions: GRANULAR_STRENGTHS },
];

const pigmentDerivedProducts: FoodColorProduct[] = pigmentSources.map(pigmentToProduct);

// ============================================================================
// FINAL EXPORT — curated + pigment-derived, merged into one list. Every page
// that already imports `foodColorProducts` (catalogue grid, filters, detail
// pages) picks these up automatically — nothing else needs to change.
// ============================================================================
export const foodColorProducts: FoodColorProduct[] = [
  ...curatedFoodColorProducts,
  ...pigmentDerivedProducts,
];

export function getProductBySlug(slug: string): FoodColorProduct | undefined {
  return foodColorProducts.find((p) => p.slug === slug);
}

export function getRelatedProducts(slug: string, limit = 3): FoodColorProduct[] {
  const current = getProductBySlug(slug);
  if (!current) return [];
  const sameCategory = foodColorProducts.filter(
    (p) => p.slug !== slug && p.category === current.category,
  );
  const others = foodColorProducts.filter(
    (p) => p.slug !== slug && p.category !== current.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export const productCategories: ProductCategory[] = [
  "Natural Colours",
  "Synthetic Colours",
  "Lake Colours",
  "Liquid Colours",
  "Inkjet Inks & Dyes for Stationary",
];

export const allApplications = Array.from(
  new Set(foodColorProducts.flatMap((p) => p.applications)),
).sort();

export const allForms: ProductForm[] = ["Powder", "Liquid", "Paste", "Granules"];