// // import { createFileRoute, Link } from "@tanstack/react-router";
// // import { useMemo, useState } from "react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import { Search, LayoutGrid, Rows3, ArrowRight, SlidersHorizontal, X } from "lucide-react";

// // import {
// //   foodColorProducts,
// //   productCategories,
// //   allApplications,
// //   allForms,
// //   type ProductCategory,
// //   type ProductForm,
// // } from "@/data/food-color-products";
// // import { Magnetic, ProductNav, ProductFooter, Swatch } from "@/components/food-colors/ProductChrome";

// // const ORIGIN = "https://nakshatra-gateway-hub.lovable.app";

// // export const Route = createFileRoute("/products/")({
// //   head: () => ({
// //     meta: [
// //       { title: "Food Colours Catalogue — Natural, Synthetic, Lakes, Liquids | Nakshatra Natural" },
// //       {
// //         name: "description",
// //         content:
// //           "Browse the complete Nakshatra Natural food colours catalogue: natural colours, synthetic dyes, aluminium lakes, liquid concentrates and custom blended solutions for food, beverage and pharma.",
// //       },
// //       { property: "og:title", content: "Food Colours Catalogue | Nakshatra Natural" },
// //       {
// //         property: "og:description",
// //         content:
// //           "Explore natural, synthetic, lake, liquid and blended food colour solutions engineered for global food, beverage and pharmaceutical brands.",
// //       },
// //       { property: "og:type", content: "website" },
// //       { property: "og:url", content: `${ORIGIN}/products` },
// //       { name: "twitter:card", content: "summary_large_image" },
// //       { name: "keywords", content: "food colours, natural food colours, synthetic food colours, lake colours, liquid food colours, food colour manufacturer, supplier, exporter" },
// //     ],
// //     links: [{ rel: "canonical", href: `${ORIGIN}/products` }],
// //     scripts: [
// //       {
// //         type: "application/ld+json",
// //         children: JSON.stringify({
// //           "@context": "https://schema.org",
// //           "@type": "BreadcrumbList",
// //           itemListElement: [
// //             { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
// //             { "@type": "ListItem", position: 2, name: "Food Colours", item: `${ORIGIN}/food-colors` },
// //             { "@type": "ListItem", position: 3, name: "Products", item: `${ORIGIN}/products` },
// //           ],
// //         }),
// //       },
// //       {
// //         type: "application/ld+json",
// //         children: JSON.stringify({
// //           "@context": "https://schema.org",
// //           "@type": "ItemList",
// //           name: "Nakshatra Natural Food Colours Catalogue",
// //           itemListElement: foodColorProducts.map((p, i) => ({
// //             "@type": "ListItem",
// //             position: i + 1,
// //             url: `${ORIGIN}/products/${p.slug}`,
// //             name: p.name,
// //           })),
// //         }),
// //       },
// //     ],
// //   }),
// //   component: ProductsCataloguePage,
// // });

// // type SortKey = "featured" | "az" | "za" | "category";

// // function ProductsCataloguePage() {
// //   const [query, setQuery] = useState("");
// //   const [category, setCategory] = useState<ProductCategory | "All">("All");
// //   const [form, setForm] = useState<ProductForm | "All">("All");
// //   const [application, setApplication] = useState<string>("All");
// //   const [view, setView] = useState<"grid" | "list">("grid");
// //   const [sort, setSort] = useState<SortKey>("featured");
// //   const [filtersOpen, setFiltersOpen] = useState(false);

// //   const filtered = useMemo(() => {
// //     let list = foodColorProducts.slice();
// //     if (category !== "All") list = list.filter((p) => p.category === category);
// //     if (form !== "All") list = list.filter((p) => p.forms.includes(form));
// //     if (application !== "All") list = list.filter((p) => p.applications.includes(application));
// //     if (query.trim()) {
// //       const q = query.toLowerCase();
// //       list = list.filter(
// //         (p) =>
// //           p.name.toLowerCase().includes(q) ||
// //           p.shortDescription.toLowerCase().includes(q) ||
// //           p.category.toLowerCase().includes(q) ||
// //           p.applications.some((a) => a.toLowerCase().includes(q)),
// //       );
// //     }
// //     if (sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
// //     else if (sort === "za") list.sort((a, b) => b.name.localeCompare(a.name));
// //     else if (sort === "category") list.sort((a, b) => a.category.localeCompare(b.category));
// //     return list;
// //   }, [query, category, form, application, sort]);

// //   const activeFilterCount =
// //     (category !== "All" ? 1 : 0) + (form !== "All" ? 1 : 0) + (application !== "All" ? 1 : 0);

// //   const clearFilters = () => {
// //     setCategory("All");
// //     setForm("All");
// //     setApplication("All");
// //     setQuery("");
// //   };

// //   return (
// //     <div className="min-h-screen bg-ivory text-charcoal grain-overlay">
// //       <ProductNav />

// //       {/* Hero */}
// //       <section className="relative overflow-hidden pt-40 pb-20 sm:pt-48 sm:pb-28">
// //         <div
// //           aria-hidden
// //           className="absolute inset-x-0 top-0 h-[680px]"
// //           style={{
// //             background:
// //               "radial-gradient(60% 55% at 50% 0%, color-mix(in oklab, var(--color-champagne) 45%, transparent) 0%, transparent 70%)",
// //           }}
// //         />
// //         <div className="relative mx-auto max-w-[1400px] px-6 sm:px-10">
// //           <nav aria-label="Breadcrumb" className="mb-8 font-serif text-[11px] tracking-[0.28em] text-charcoal/50">
// //             <Link to="/" className="hover:text-forest">HOME</Link>
// //             <span className="mx-3">/</span>
// //             <Link to="/food-colors" className="hover:text-forest">FOOD COLOURS</Link>
// //             <span className="mx-3">/</span>
// //             <span className="text-charcoal">PRODUCTS</span>
// //           </nav>

// //           <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:items-end">
// //             <div>
// //               <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— THE CATALOGUE</div>
// //               <h1 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight text-charcoal sm:text-6xl md:text-7xl">
// //                 <span className="italic">A palette</span> engineered for the world's{" "}
// //                 <span className="text-forest">most demanding</span> brands.
// //               </h1>
// //               <p className="mt-8 max-w-2xl text-base leading-relaxed text-charcoal/70 sm:text-lg">
// //                 Explore {foodColorProducts.length}+ high-purity food colour solutions across natural extracts, synthetic dyes, aluminium lakes, liquid concentrates and custom blends — each engineered for consistency, safety and cinematic shade.
// //               </p>
// //             </div>
// //             <div className="flex flex-wrap items-end gap-8 md:justify-end">
// //               <Stat label="Products" value={String(foodColorProducts.length)} />
// //               <Stat label="Categories" value={String(productCategories.length)} />
// //               <Stat label="Countries" value="40+" />
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Toolbar */}
// //       <section className="sticky top-[68px] z-40 border-y border-charcoal/10 bg-ivory/85 backdrop-blur-xl">
// //         <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-3 px-6 py-4 sm:px-10">
// //           <label className="relative flex-1 min-w-[220px]">
// //             <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
// //             <input
// //               value={query}
// //               onChange={(e) => setQuery(e.target.value)}
// //               placeholder="Search products, categories or applications…"
// //               className="w-full rounded-full border border-charcoal/10 bg-ivory pl-11 pr-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-olive focus:outline-none"
// //             />
// //           </label>
// //           <button
// //             onClick={() => setFiltersOpen((v) => !v)}
// //             className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-4 py-2.5 text-xs tracking-[0.2em] text-charcoal hover:border-forest hover:text-forest"
// //           >
// //             <SlidersHorizontal className="h-4 w-4" />
// //             FILTERS
// //             {activeFilterCount > 0 && (
// //               <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-forest px-1.5 text-[10px] text-ivory">
// //                 {activeFilterCount}
// //               </span>
// //             )}
// //           </button>
// //           <select
// //             value={sort}
// //             onChange={(e) => setSort(e.target.value as SortKey)}
// //             className="rounded-full border border-charcoal/15 bg-ivory px-4 py-2.5 text-xs tracking-[0.15em] text-charcoal hover:border-forest focus:outline-none"
// //           >
// //             <option value="featured">SORT: FEATURED</option>
// //             <option value="az">NAME: A → Z</option>
// //             <option value="za">NAME: Z → A</option>
// //             <option value="category">CATEGORY</option>
// //           </select>
// //           <div className="ml-auto inline-flex overflow-hidden rounded-full border border-charcoal/15">
// //             <button
// //               onClick={() => setView("grid")}
// //               aria-label="Grid view"
// //               className={`px-3 py-2.5 transition-colors ${view === "grid" ? "bg-forest text-ivory" : "text-charcoal hover:text-forest"}`}
// //             >
// //               <LayoutGrid className="h-4 w-4" />
// //             </button>
// //             <button
// //               onClick={() => setView("list")}
// //               aria-label="List view"
// //               className={`px-3 py-2.5 transition-colors ${view === "list" ? "bg-forest text-ivory" : "text-charcoal hover:text-forest"}`}
// //             >
// //               <Rows3 className="h-4 w-4" />
// //             </button>
// //           </div>
// //         </div>

// //         <AnimatePresence>
// //           {filtersOpen && (
// //             <motion.div
// //               initial={{ height: 0, opacity: 0 }}
// //               animate={{ height: "auto", opacity: 1 }}
// //               exit={{ height: 0, opacity: 0 }}
// //               transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
// //               className="overflow-hidden border-t border-charcoal/10"
// //             >
// //               <div className="mx-auto grid max-w-[1400px] gap-6 px-6 py-6 sm:px-10 md:grid-cols-3">
// //                 <FilterGroup
// //                   title="Category"
// //                   value={category}
// //                   options={["All", ...productCategories]}
// //                   onChange={(v) => setCategory(v as ProductCategory | "All")}
// //                 />
// //                 <FilterGroup
// //                   title="Form"
// //                   value={form}
// //                   options={["All", ...allForms]}
// //                   onChange={(v) => setForm(v as ProductForm | "All")}
// //                 />
// //                 <FilterGroup
// //                   title="Application"
// //                   value={application}
// //                   options={["All", ...allApplications]}
// //                   onChange={setApplication}
// //                 />
// //               </div>
// //               {activeFilterCount > 0 && (
// //                 <div className="mx-auto flex max-w-[1400px] items-center gap-2 px-6 pb-5 sm:px-10">
// //                   <button
// //                     onClick={clearFilters}
// //                     className="inline-flex items-center gap-1.5 text-xs tracking-[0.2em] text-charcoal/60 hover:text-forest"
// //                   >
// //                     <X className="h-3.5 w-3.5" /> CLEAR ALL
// //                   </button>
// //                 </div>
// //               )}
// //             </motion.div>
// //           )}
// //         </AnimatePresence>
// //       </section>

// //       {/* Results */}
// //       <section className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-20">
// //         <div className="mb-8 flex items-baseline justify-between">
// //           <p className="text-sm text-charcoal/60">
// //             Showing <span className="font-medium text-charcoal">{filtered.length}</span> of {foodColorProducts.length} products
// //           </p>
// //         </div>

// //         {filtered.length === 0 ? (
// //           <div className="rounded-3xl border border-dashed border-charcoal/15 p-16 text-center">
// //             <p className="font-serif text-2xl italic text-charcoal">No products match your search.</p>
// //             <p className="mt-3 text-sm text-charcoal/60">Try adjusting filters or clearing your query.</p>
// //             <button
// //               onClick={clearFilters}
// //               className="mt-6 rounded-full bg-forest px-6 py-2.5 text-xs tracking-[0.25em] text-ivory hover:bg-charcoal"
// //             >
// //               RESET
// //             </button>
// //           </div>
// //         ) : view === "grid" ? (
// //           <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
// //             {filtered.map((p, i) => (
// //               <ProductCard key={p.slug} product={p} index={i} />
// //             ))}
// //           </div>
// //         ) : (
// //           <div className="divide-y divide-charcoal/10 rounded-3xl border border-charcoal/10 bg-card">
// //             {filtered.map((p) => (
// //               <ProductListRow key={p.slug} product={p} />
// //             ))}
// //           </div>
// //         )}
// //       </section>

// //       {/* CTA */}
// //       <section className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10">
// //         <div className="relative overflow-hidden rounded-[2rem] bg-forest px-8 py-16 text-ivory sm:px-16 sm:py-20">
// //           <div
// //             aria-hidden
// //             className="absolute inset-0 opacity-40"
// //             style={{
// //               background:
// //                 "radial-gradient(60% 100% at 100% 0%, color-mix(in oklab, var(--color-olive) 60%, transparent) 0%, transparent 60%)",
// //             }}
// //           />
// //           <div className="relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
// //             <div>
// //               <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— NOT SURE WHERE TO START?</div>
// //               <h2 className="mt-4 font-serif text-4xl italic leading-[1.05] sm:text-5xl">
// //                 Let our colourists design the perfect shade for your product.
// //               </h2>
// //               <p className="mt-6 max-w-xl text-ivory/70">
// //                 Send us your brief. We'll match your target hue in-house, validate stability in your matrix and ship a certified sample to your lab.
// //               </p>
// //             </div>
// //             <Magnetic strength={0.3} className="md:justify-self-end">
// //               <Link
// //                 to="/food-colors"
// //                 hash="contact"
// //                 className="inline-flex items-center gap-3 rounded-full bg-ivory px-7 py-4 text-xs tracking-[0.3em] text-forest transition-colors hover:bg-champagne"
// //               >
// //                 REQUEST A CUSTOM SHADE <ArrowRight className="h-4 w-4" />
// //               </Link>
// //             </Magnetic>
// //           </div>
// //         </div>
// //       </section>

// //       <ProductFooter />
// //     </div>
// //   );
// // }

// // function Stat({ label, value }: { label: string; value: string }) {
// //   return (
// //     <div>
// //       <div className="font-serif text-4xl text-forest sm:text-5xl">{value}</div>
// //       <div className="mt-1 font-serif text-[10px] tracking-[0.3em] text-charcoal/50">{label.toUpperCase()}</div>
// //     </div>
// //   );
// // }

// // function FilterGroup({
// //   title,
// //   value,
// //   options,
// //   onChange,
// // }: {
// //   title: string;
// //   value: string;
// //   options: string[];
// //   onChange: (v: string) => void;
// // }) {
// //   return (
// //     <div>
// //       <div className="mb-3 font-serif text-[10px] tracking-[0.3em] text-charcoal/50">{title.toUpperCase()}</div>
// //       <div className="flex flex-wrap gap-2">
// //         {options.map((opt) => {
// //           const active = value === opt;
// //           return (
// //             <button
// //               key={opt}
// //               onClick={() => onChange(opt)}
// //               className={`rounded-full px-3.5 py-1.5 text-xs transition-all ${
// //                 active
// //                   ? "bg-forest text-ivory"
// //                   : "border border-charcoal/15 text-charcoal/70 hover:border-forest hover:text-forest"
// //               }`}
// //             >
// //               {opt}
// //             </button>
// //           );
// //         })}
// //       </div>
// //     </div>
// //   );
// // }

// // function ProductCard({
// //   product,
// //   index,
// // }: {
// //   product: (typeof foodColorProducts)[number];
// //   index: number;
// // }) {
// //   return (
// //     <motion.article
// //       initial={{ opacity: 0, y: 24 }}
// //       whileInView={{ opacity: 1, y: 0 }}
// //       viewport={{ once: true, margin: "-10%" }}
// //       transition={{ duration: 0.7, delay: (index % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
// //       className="group relative flex flex-col overflow-hidden rounded-3xl border border-charcoal/10 bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_80px_-40px_rgba(16,18,20,0.35)]"
// //     >
// //       <div
// //         className="relative aspect-[4/2] w-full overflow-hidden"
// //         style={{
// //           background: `radial-gradient(circle at 30% 25%, ${product.swatchAccent ?? product.swatch}, ${product.swatch} 55%, color-mix(in oklab, ${product.swatch} 55%, black) 100%)`,
// //         }}
// //       >
// //         <div
// //           aria-hidden
// //           className="absolute inset-0 opacity-40 mix-blend-overlay"
// //           style={{
// //             background:
// //               "radial-gradient(80% 60% at 50% 100%, rgba(255,255,255,0.35) 0%, transparent 70%)",
// //           }}
// //         />
// //         <div className="absolute left-5 top-5 rounded-full bg-ivory/85 px-3 py-1 font-serif text-[10px] tracking-[0.25em] text-charcoal backdrop-blur">
// //           {product.category.toUpperCase()}
// //         </div>
// //         <div className="absolute bottom-5 right-5 rounded-full bg-charcoal/70 px-3 py-1 font-serif text-[10px] tracking-[0.2em] text-ivory backdrop-blur">
// //           {product.forms.join(" · ").toUpperCase()}
// //         </div>
// //       </div>

// //       <div className="flex flex-1 flex-col p-6">
// //         <h3 className="font-serif text-2xl leading-tight text-charcoal">{product.name}</h3>
// //         <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-charcoal/60">
// //           {product.shortDescription}
// //         </p>

// //         <div className="mt-4 flex flex-wrap items-center gap-2">
// //           <Swatch color={product.swatch} accent={product.swatchAccent} className="h-4 w-4" />
// //           <span className="text-xs text-charcoal/60">{product.colorShade}</span>
// //         </div>

// //         <div className="mt-5 flex flex-wrap gap-1.5">
// //           {product.applications.slice(0, 3).map((a) => (
// //             <span key={a} className="rounded-full bg-muted px-2.5 py-1 text-[10px] tracking-wide text-charcoal/70">
// //               {a}
// //             </span>
// //           ))}
// //           {product.applications.length > 3 && (
// //             <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] text-charcoal/60">
// //               +{product.applications.length - 3}
// //             </span>
// //           )}
// //         </div>

// //         <div className="mt-auto flex items-center gap-3 pt-6">
// //           {/* <Link

// //             className="group/link inline-flex flex-1 items-center justify-between rounded-full bg-forest px-5 py-2.5 te3xt-xs tracking-[0.25em] text-ivory transition-colors hover:bg-charcoal"
// //           > */}
// //             <text>

// //             VIEW PRODUCT
// //             <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
// //             </text>
// //           {/* </Link> */}
// //           <Link
// //             to="/food-colors"
// //             hash="contact"
// //             className="rounded-full border border-charcoal/15 px-4 py-2.5 text-xs tracking-[0.25em] text-charcoal transition-colors hover:border-forest hover:text-forest"
// //           >
// //             INQUIRE
// //           </Link>
// //         </div>
// //       </div>
// //     </motion.article>
// //   );
// // }

// // function ProductListRow({ product }: { product: (typeof foodColorProducts)[number] }) {
// //   return (
// //     <div className="grid grid-cols-1 items-center gap-6 p-6 sm:grid-cols-[120px_1.5fr_1fr_auto]">
// //       <div
// //         className="relative h-20 w-20 rounded-2xl sm:h-24 sm:w-24"
// //         style={{
// //           background: `radial-gradient(circle at 30% 25%, ${product.swatchAccent ?? product.swatch}, ${product.swatch} 70%)`,
// //         }}
// //       />
// //       <div>
// //         <div className="font-serif text-[10px] tracking-[0.3em] text-olive">
// //           {product.category.toUpperCase()}
// //         </div>
// //         <h3 className="mt-1 font-serif text-2xl text-charcoal">{product.name}</h3>
// //         <p className="mt-2 max-w-xl text-sm text-charcoal/60">{product.shortDescription}</p>
// //       </div>
// //       <div className="text-sm text-charcoal/70">
// //         <div>
// //           <span className="font-serif text-[10px] tracking-[0.25em] text-charcoal/40">FORMS</span>{" "}
// //           {product.forms.join(" · ")}
// //         </div>
// //         <div className="mt-2">
// //           <span className="font-serif text-[10px] tracking-[0.25em] text-charcoal/40">APPLICATIONS</span>{" "}
// //           {product.applications.slice(0, 3).join(", ")}
// //           {product.applications.length > 3 ? "…" : ""}
// //         </div>
// //       </div>
// //       <Link
// //         to="/products/$slug"
// //         params={{ slug: product.slug }}
// //         className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs tracking-[0.25em] text-ivory transition-colors hover:bg-charcoal"
// //       >
// //         VIEW <ArrowRight className="h-4 w-4" />
// //       </Link>
// //     </div>
// //   );
// // }
// import { createFileRoute, Link } from "@tanstack/react-router";
// import { useMemo, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Search, ArrowRight, SlidersHorizontal, X } from "lucide-react";

// import {
//   foodColorProducts,
//   productCategories,
//   allApplications,
//   allForms,
//   type ProductCategory,
//   type ProductForm,
// } from "@/data/food-color-products";
// import { Magnetic, ProductNav, ProductFooter, Swatch } from "@/components/food-colors/ProductChrome";

// const ORIGIN = "https://nakshatra-gateway-hub.lovable.app";

// export const Route = createFileRoute("/products/")({
//   head: () => ({
//     meta: [
//       { title: "Food Colours Catalogue — Natural, Synthetic, Lakes, Liquids | Nakshatra Natural" },
//       {
//         name: "description",
//         content:
//           "Browse the complete Nakshatra Natural food colours catalogue: natural colours, synthetic dyes, aluminium lakes, liquid concentrates and custom blended solutions for food, beverage and pharma.",
//       },
//       { property: "og:title", content: "Food Colours Catalogue | Nakshatra Natural" },
//       {
//         property: "og:description",
//         content:
//           "Explore natural, synthetic, lake, liquid and blended food colour solutions engineered for global food, beverage and pharmaceutical brands.",
//       },
//       { property: "og:type", content: "website" },
//       { property: "og:url", content: `${ORIGIN}/products` },
//       { name: "twitter:card", content: "summary_large_image" },
//       { name: "keywords", content: "food colours, natural food colours, synthetic food colours, lake colours, liquid food colours, food colour manufacturer, supplier, exporter" },
//     ],
//     links: [{ rel: "canonical", href: `${ORIGIN}/products` }],
//     scripts: [
//       {
//         type: "application/ld+json",
//         children: JSON.stringify({
//           "@context": "https://schema.org",
//           "@type": "BreadcrumbList",
//           itemListElement: [
//             { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
//             { "@type": "ListItem", position: 2, name: "Food Colours", item: `${ORIGIN}/food-colors` },
//             { "@type": "ListItem", position: 3, name: "Products", item: `${ORIGIN}/products` },
//           ],
//         }),
//       },
//       {
//         type: "application/ld+json",
//         children: JSON.stringify({
//           "@context": "https://schema.org",
//           "@type": "ItemList",
//           name: "Nakshatra Natural Food Colours Catalogue",
//           itemListElement: foodColorProducts.map((p, i) => ({
//             "@type": "ListItem",
//             position: i + 1,
//             url: `${ORIGIN}/products/${p.slug}`,
//             name: p.name,
//           })),
//         }),
//       },
//     ],
//   }),
//   component: ProductsCataloguePage,
// });

// type SortKey = "featured" | "az" | "za" | "category";

// // Anchor id for each category section — keep in sync with the same helper
// // in src/routes/food-colors/index.tsx, which links here.
// function categoryAnchor(cat: string): string {
//   return cat.toLowerCase().replace(/\s+/g, "-");
// }

// function ProductsCataloguePage() {
//   const [query, setQuery] = useState("");
//   const [category, setCategory] = useState<ProductCategory | "All">("All");
//   const [form, setForm] = useState<ProductForm | "All">("All");
//   const [application, setApplication] = useState<string>("All");
//   const [sort, setSort] = useState<SortKey>("featured");
//   const [filtersOpen, setFiltersOpen] = useState(false);
//   // Subcategory filter is scoped per category (only Synthetic Colours and
//   // Lake Colours currently have subcategories, from the JSON's Water
//   // Soluble / Lake Colors / Granular Colors split) — keyed by category name.
//   const [subcategoryFilter, setSubcategoryFilter] = useState<Record<string, string>>({});

//   const filtered = useMemo(() => {
//     let list = foodColorProducts.slice();
//     if (category !== "All") list = list.filter((p) => p.category === category);
//     if (form !== "All") list = list.filter((p) => p.forms.includes(form));
//     if (application !== "All") list = list.filter((p) => p.applications.includes(application));
//     if (query.trim()) {
//       const q = query.toLowerCase();
//       list = list.filter(
//         (p) =>
//           p.name.toLowerCase().includes(q) ||
//           p.shortDescription.toLowerCase().includes(q) ||
//           p.category.toLowerCase().includes(q) ||
//           p.applications.some((a) => a.toLowerCase().includes(q)),
//       );
//     }
//     if (sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
//     else if (sort === "za") list.sort((a, b) => b.name.localeCompare(a.name));
//     else if (sort === "category") list.sort((a, b) => a.category.localeCompare(b.category));
//     return list;
//   }, [query, category, form, application, sort]);

//   // Group the (already filtered/sorted) results by category so the page
//   // renders as category-wise sections instead of one flat grid. Each group
//   // also carries the distinct subcategories present (if any), so a
//   // subcategory filter row can render only where it's meaningful.
//   const grouped = useMemo(() => {
//     return productCategories
//       .map((cat) => {
//         const items = filtered.filter((p) => p.category === cat);
//         const subcategories = Array.from(
//           new Set(items.map((p) => p.subcategory).filter((s): s is string => Boolean(s))),
//         );
//         return { category: cat, items, subcategories };
//       })
//       .filter((group) => group.items.length > 0);
//   }, [filtered]);

//   const getSubcategoryFilter = (cat: string) => subcategoryFilter[cat] ?? "All";
//   const setCategorySubcategory = (cat: string, value: string) =>
//     setSubcategoryFilter((prev) => ({ ...prev, [cat]: value }));

//   const activeFilterCount =
//     (category !== "All" ? 1 : 0) + (form !== "All" ? 1 : 0) + (application !== "All" ? 1 : 0);

//   const clearFilters = () => {
//     setCategory("All");
//     setForm("All");
//     setApplication("All");
//     setQuery("");
//   };

//   return (
//     <div className="min-h-screen bg-ivory text-charcoal grain-overlay">
//       <ProductNav />

//       {/* Hero */}
//       <section className="relative overflow-hidden pt-40 pb-20 sm:pt-48 sm:pb-28">
//         <div
//           aria-hidden
//           className="absolute inset-x-0 top-0 h-[680px]"
//           style={{
//             background:
//               "radial-gradient(60% 55% at 50% 0%, color-mix(in oklab, var(--color-champagne) 45%, transparent) 0%, transparent 70%)",
//           }}
//         />
//         <div className="relative mx-auto max-w-[1400px] px-6 sm:px-10">
//           <nav aria-label="Breadcrumb" className="mb-8 font-serif text-[11px] tracking-[0.28em] text-charcoal/50">
//             <Link to="/" className="hover:text-forest">HOME</Link>
//             <span className="mx-3">/</span>
//             <Link to="/food-colors" className="hover:text-forest">FOOD COLOURS</Link>
//             <span className="mx-3">/</span>
//             <span className="text-charcoal">PRODUCTS</span>
//           </nav>

//           <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:items-end">
//             <div>
//               <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— THE CATALOGUE</div>
//               <h1 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight text-charcoal sm:text-6xl md:text-7xl">
//                 <span className="italic">A palette</span> engineered for the world's{" "}
//                 <span className="text-forest">most demanding</span> brands.
//               </h1>
//               <p className="mt-8 max-w-2xl text-base leading-relaxed text-charcoal/70 sm:text-lg">
//                 Explore {foodColorProducts.length}+ high-purity food colour solutions across natural extracts, synthetic dyes, aluminium lakes, liquid concentrates and custom blends — each engineered for consistency, safety and cinematic shade.
//               </p>
//             </div>
//             <div className="flex flex-wrap items-end gap-8 md:justify-end">
//               <Stat label="Products" value={String(foodColorProducts.length)} />
//               <Stat label="Categories" value={String(productCategories.length)} />
//               <Stat label="Countries" value="40+" />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Toolbar */}
//       <section className="sticky top-[68px] z-40 border-y border-charcoal/10 bg-ivory/85 backdrop-blur-xl">
//         <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-3 px-6 py-4 sm:px-10">
//           <label className="relative flex-1 min-w-[220px]">
//             <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
//             <input
//               value={query}
//               onChange={(e) => setQuery(e.target.value)}
//               placeholder="Search products, categories or applications…"
//               className="w-full rounded-full border border-charcoal/10 bg-ivory pl-11 pr-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-olive focus:outline-none"
//             />
//           </label>
//           <button
//             onClick={() => setFiltersOpen((v) => !v)}
//             className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-4 py-2.5 text-xs tracking-[0.2em] text-charcoal hover:border-forest hover:text-forest"
//           >
//             <SlidersHorizontal className="h-4 w-4" />
//             FILTERS
//             {activeFilterCount > 0 && (
//               <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-forest px-1.5 text-[10px] text-ivory">
//                 {activeFilterCount}
//               </span>
//             )}
//           </button>
//           <select
//             value={sort}
//             onChange={(e) => setSort(e.target.value as SortKey)}
//             className="ml-auto rounded-full border border-charcoal/15 bg-ivory px-4 py-2.5 text-xs tracking-[0.15em] text-charcoal hover:border-forest focus:outline-none"
//           >
//             <option value="featured">SORT: FEATURED</option>
//             <option value="az">NAME: A → Z</option>
//             <option value="za">NAME: Z → A</option>
//             <option value="category">CATEGORY</option>
//           </select>
//         </div>

//         <AnimatePresence>
//           {filtersOpen && (
//             <motion.div
//               initial={{ height: 0, opacity: 0 }}
//               animate={{ height: "auto", opacity: 1 }}
//               exit={{ height: 0, opacity: 0 }}
//               transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
//               className="overflow-hidden border-t border-charcoal/10"
//             >
//               <div className="mx-auto grid max-w-[1400px] gap-6 px-6 py-6 sm:px-10 md:grid-cols-3">
//                 <FilterGroup
//                   title="Category"
//                   value={category}
//                   options={["All", ...productCategories]}
//                   onChange={(v) => setCategory(v as ProductCategory | "All")}
//                 />
//                 <FilterGroup
//                   title="Form"
//                   value={form}
//                   options={["All", ...allForms]}
//                   onChange={(v) => setForm(v as ProductForm | "All")}
//                 />
//                 <FilterGroup
//                   title="Application"
//                   value={application}
//                   options={["All", ...allApplications]}
//                   onChange={setApplication}
//                 />
//               </div>
//               {activeFilterCount > 0 && (
//                 <div className="mx-auto flex max-w-[1400px] items-center gap-2 px-6 pb-5 sm:px-10">
//                   <button
//                     onClick={clearFilters}
//                     className="inline-flex items-center gap-1.5 text-xs tracking-[0.2em] text-charcoal/60 hover:text-forest"
//                   >
//                     <X className="h-3.5 w-3.5" /> CLEAR ALL
//                   </button>
//                 </div>
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </section>

//       {/* Results — grouped category-wise */}
//       <section className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-20">
//         <div className="mb-12 flex items-baseline justify-between">
//           <p className="text-sm text-charcoal/60">
//             Showing <span className="font-medium text-charcoal">{filtered.length}</span> of {foodColorProducts.length} products
//             {grouped.length > 0 && (
//               <span className="text-charcoal/40"> across {grouped.length} {grouped.length === 1 ? "category" : "categories"}</span>
//             )}
//           </p>
//         </div>

//         {filtered.length === 0 ? (
//           <div className="rounded-3xl border border-dashed border-charcoal/15 p-16 text-center">
//             <p className="font-serif text-2xl italic text-charcoal">No products match your search.</p>
//             <p className="mt-3 text-sm text-charcoal/60">Try adjusting filters or clearing your query.</p>
//             <button
//               onClick={clearFilters}
//               className="mt-6 rounded-full bg-forest px-6 py-2.5 text-xs tracking-[0.25em] text-ivory hover:bg-charcoal"
//             >
//               RESET
//             </button>
//           </div>
//         ) : (
//           <div className="space-y-16">
//             {grouped.map(({ category: cat, items, subcategories }) => {
//               const activeSub = getSubcategoryFilter(cat);
//               const displayItems =
//                 activeSub === "All" ? items : items.filter((p) => p.subcategory === activeSub);
//               return (
//                 <div key={cat} id={categoryAnchor(cat)} className="scroll-mt-40">
//                   <div className="mb-6 flex flex-col gap-4 border-b border-charcoal/10 pb-4 sm:flex-row sm:items-baseline sm:justify-between">
//                     <h2 className="font-serif text-2xl leading-tight text-charcoal sm:text-3xl">{cat}</h2>
//                     <span className="whitespace-nowrap font-serif text-[11px] tracking-[0.25em] text-charcoal/45">
//                       {displayItems.length} {displayItems.length === 1 ? "COLOUR" : "COLOURS"}
//                     </span>
//                   </div>

//                   {subcategories.length > 0 && (
//                     <div className="mb-6 flex flex-wrap gap-2">
//                       {["All", ...subcategories].map((sub) => (
//                         <button
//                           key={sub}
//                           onClick={() => setCategorySubcategory(cat, sub)}
//                           className={`rounded-full border px-3.5 py-1.5 text-xs transition-all ${
//                             activeSub === sub
//                               ? "border-forest bg-forest text-ivory"
//                               : "border-charcoal/15 text-charcoal/70 hover:border-forest hover:text-forest"
//                           }`}
//                         >
//                           {sub}
//                         </button>
//                       ))}
//                     </div>
//                   )}

//                   {displayItems.length === 0 ? (
//                     <div className="rounded-3xl border border-dashed border-charcoal/15 p-10 text-center">
//                       <p className="text-sm text-charcoal/60">No colours in this subcategory.</p>
//                     </div>
//                   ) : (
//                     <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//                       {displayItems.map((p, i) => (
//                         <ProductCard key={p.slug} product={p} index={i} />
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </section>

//       {/* CTA */}
//       <section className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10">
//         <div className="relative overflow-hidden rounded-[2rem] bg-forest px-8 py-16 text-ivory sm:px-16 sm:py-20">
//           <div
//             aria-hidden
//             className="absolute inset-0 opacity-40"
//             style={{
//               background:
//                 "radial-gradient(60% 100% at 100% 0%, color-mix(in oklab, var(--color-olive) 60%, transparent) 0%, transparent 60%)",
//             }}
//           />
//           <div className="relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
//             <div>
//               <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— NOT SURE WHERE TO START?</div>
//               <h2 className="mt-4 font-serif text-4xl italic leading-[1.05] sm:text-5xl">
//                 Let our colourists design the perfect shade for your product.
//               </h2>
//               <p className="mt-6 max-w-xl text-ivory/70">
//                 Send us your brief. We'll match your target hue in-house, validate stability in your matrix and ship a certified sample to your lab.
//               </p>
//             </div>
//             <Magnetic strength={0.3} className="md:justify-self-end">
//               <Link
//                 to="/food-colors"
//                 hash="contact"
//                 className="inline-flex items-center gap-3 rounded-full bg-ivory px-7 py-4 text-xs tracking-[0.3em] text-forest transition-colors hover:bg-champagne"
//               >
//                 REQUEST A CUSTOM SHADE <ArrowRight className="h-4 w-4" />
//               </Link>
//             </Magnetic>
//           </div>
//         </div>
//       </section>

//       <ProductFooter />
//     </div>
//   );
// }

// function Stat({ label, value }: { label: string; value: string }) {
//   return (
//     <div>
//       <div className="font-serif text-4xl text-forest sm:text-5xl">{value}</div>
//       <div className="mt-1 font-serif text-[10px] tracking-[0.3em] text-charcoal/50">{label.toUpperCase()}</div>
//     </div>
//   );
// }

// function FilterGroup({
//   title,
//   value,
//   options,
//   onChange,
// }: {
//   title: string;
//   value: string;
//   options: string[];
//   onChange: (v: string) => void;
// }) {
//   return (
//     <div>
//       <div className="mb-3 font-serif text-[10px] tracking-[0.3em] text-charcoal/50">{title.toUpperCase()}</div>
//       <div className="flex flex-wrap gap-2">
//         {options.map((opt) => {
//           const active = value === opt;
//           return (
//             <button
//               key={opt}
//               onClick={() => onChange(opt)}
//               className={`rounded-full px-3.5 py-1.5 text-xs transition-all ${
//                 active
//                   ? "bg-forest text-ivory"
//                   : "border border-charcoal/15 text-charcoal/70 hover:border-forest hover:text-forest"
//               }`}
//             >
//               {opt}
//             </button>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// function ProductCard({
//   product,
//   index,
// }: {
//   product: (typeof foodColorProducts)[number];
//   index: number;
// }) {
//   return (
//     <motion.article
//       initial={{ opacity: 0, y: 24 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, margin: "-10%" }}
//       transition={{ duration: 0.7, delay: (index % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
//       className="group relative flex flex-col overflow-hidden rounded-3xl border border-charcoal/10 bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_80px_-40px_rgba(16,18,20,0.35)]"
//     >
//       <div
//         className="relative aspect-[4/2] w-full overflow-hidden"
//         style={{
//           background: `radial-gradient(circle at 30% 25%, ${product.swatchAccent ?? product.swatch}, ${product.swatch} 55%, color-mix(in oklab, ${product.swatch} 55%, black) 100%)`,
//         }}
//       >
//         <div
//           aria-hidden
//           className="absolute inset-0 opacity-40 mix-blend-overlay"
//           style={{
//             background:
//               "radial-gradient(80% 60% at 50% 100%, rgba(255,255,255,0.35) 0%, transparent 70%)",
//           }}
//         />
//         <div className="absolute left-5 top-5 rounded-full bg-ivory/85 px-3 py-1 font-serif text-[10px] tracking-[0.25em] text-charcoal backdrop-blur">
//           {product.category.toUpperCase()}
//         </div>
//         <div className="absolute bottom-5 right-5 rounded-full bg-charcoal/70 px-3 py-1 font-serif text-[10px] tracking-[0.2em] text-ivory backdrop-blur">
//           {product.forms.join(" · ").toUpperCase()}
//         </div>
//       </div>

//       <div className="flex flex-1 flex-col p-6">
//         <h3 className="font-serif text-2xl leading-tight text-charcoal">{product.name}</h3>
//         <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-charcoal/60">
//           {product.shortDescription}
//         </p>

//         <div className="mt-4 flex flex-wrap items-center gap-2">
//           <Swatch color={product.swatch} accent={product.swatchAccent} className="h-4 w-4" />
//           <span className="text-xs text-charcoal/60">{product.colorShade}</span>
//         </div>

//         <div className="mt-5 flex flex-wrap gap-1.5">
//           {product.applications.slice(0, 3).map((a) => (
//             <span key={a} className="rounded-full bg-muted px-2.5 py-1 text-[10px] tracking-wide text-charcoal/70">
//               {a}
//             </span>
//           ))}
//           {product.applications.length > 3 && (
//             <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] text-charcoal/60">
//               +{product.applications.length - 3}
//             </span>
//           )}
//         </div>

//         <div className="mt-auto flex items-center gap-3 pt-6">
//           {/* <Link

//             className="group/link inline-flex flex-1 items-center justify-between rounded-full bg-forest px-5 py-2.5 te3xt-xs tracking-[0.25em] text-ivory transition-colors hover:bg-charcoal"
//           > */}
//             <text>

//             VIEW PRODUCT
//             <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
//             </text>
//           {/* </Link> */}
//           <Link
//             to="/food-colors"
//             hash="contact"
//             className="rounded-full border border-charcoal/15 px-4 py-2.5 text-xs tracking-[0.25em] text-charcoal transition-colors hover:border-forest hover:text-forest"
//           >
//             INQUIRE
//           </Link>
//         </div>
//       </div>
//     </motion.article>
//   );
// }
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, SlidersHorizontal, X } from "lucide-react";

import {
  foodColorProducts,
  productCategories,
  allApplications,
  allForms,
  type ProductCategory,
  type ProductForm,
} from "@/data/food-color-products";
import { Magnetic, ProductNav, ProductFooter, Swatch } from "@/components/food-colors/ProductChrome";

const ORIGIN = "https://nakshatra-gateway-hub.lovable.app";

export const Route = createFileRoute("/products/")({
  validateSearch: (search: Record<string, unknown>) => ({
    category: typeof search.category === "string" ? (search.category as ProductCategory) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Food Colours Catalogue — Natural, Synthetic, Lakes, Liquids | Nakshatra Natural" },
      {
        name: "description",
        content:
          "Browse the complete Nakshatra Natural food colours catalogue: natural colours, synthetic dyes, aluminium lakes, liquid concentrates and custom blended solutions for food, beverage and pharma.",
      },
      { property: "og:title", content: "Food Colours Catalogue | Nakshatra Natural" },
      {
        property: "og:description",
        content:
          "Explore natural, synthetic, lake, liquid and blended food colour solutions engineered for global food, beverage and pharmaceutical brands.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${ORIGIN}/products` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "keywords", content: "food colours, natural food colours, synthetic food colours, lake colours, liquid food colours, food colour manufacturer, supplier, exporter" },
    ],
    links: [{ rel: "canonical", href: `${ORIGIN}/products` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
            { "@type": "ListItem", position: 2, name: "Food Colours", item: `${ORIGIN}/food-colors` },
            { "@type": "ListItem", position: 3, name: "Products", item: `${ORIGIN}/products` },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Nakshatra Natural Food Colours Catalogue",
          itemListElement: foodColorProducts.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${ORIGIN}/products/${p.slug}`,
            name: p.name,
          })),
        }),
      },
    ],
  }),
  component: ProductsCataloguePage,
});

type SortKey = "featured" | "az" | "za" | "category";

// Anchor id for each category section — keep in sync with the same helper
// in src/routes/food-colors/index.tsx, which links here.
function categoryAnchor(cat: string): string {
  return cat.toLowerCase().replace(/\s+/g, "-");
}

function ProductsCataloguePage() {
  const { category: categoryParam } = Route.useSearch();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProductCategory | "All">(categoryParam ?? "All");

  // If the page is reached via a link carrying ?category=... while this
  // route is already mounted (client-side nav), sync the filter to match.
  useEffect(() => {
    if (categoryParam) setCategory(categoryParam);
  }, [categoryParam]);
  const [form, setForm] = useState<ProductForm | "All">("All");
  const [application, setApplication] = useState<string>("All");
  const [sort, setSort] = useState<SortKey>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  // Subcategory filter is scoped per category (only Synthetic Colours and
  // Lake Colours currently have subcategories, from the JSON's Water
  // Soluble / Lake Colors / Granular Colors split) — keyed by category name.
  const [subcategoryFilter, setSubcategoryFilter] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    let list = foodColorProducts.slice();
    if (category !== "All") list = list.filter((p) => p.category === category);
    if (form !== "All") list = list.filter((p) => p.forms.includes(form));
    if (application !== "All") list = list.filter((p) => p.applications.includes(application));
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.applications.some((a) => a.toLowerCase().includes(q)),
      );
    }
    if (sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "za") list.sort((a, b) => b.name.localeCompare(a.name));
    else if (sort === "category") list.sort((a, b) => a.category.localeCompare(b.category));
    return list;
  }, [query, category, form, application, sort]);

  // Group the (already filtered/sorted) results by category so the page
  // renders as category-wise sections instead of one flat grid. Each group
  // also carries the distinct subcategories present (if any), so a
  // subcategory filter row can render only where it's meaningful.
  const grouped = useMemo(() => {
    return productCategories
      .map((cat) => {
        const items = filtered.filter((p) => p.category === cat);
        const subcategories = Array.from(
          new Set(items.map((p) => p.subcategory).filter((s): s is string => Boolean(s))),
        );
        return { category: cat, items, subcategories };
      })
      .filter((group) => group.items.length > 0);
  }, [filtered]);

  const getSubcategoryFilter = (cat: string) => subcategoryFilter[cat] ?? "All";
  const setCategorySubcategory = (cat: string, value: string) =>
    setSubcategoryFilter((prev) => ({ ...prev, [cat]: value }));

  const activeFilterCount =
    (category !== "All" ? 1 : 0) + (form !== "All" ? 1 : 0) + (application !== "All" ? 1 : 0);

  const clearFilters = () => {
    setCategory("All");
    setForm("All");
    setApplication("All");
    setQuery("");
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal grain-overlay">
      <ProductNav />

      {/* Hero */}
      <section className="relative overflow-hidden pt-40 pb-20 sm:pt-48 sm:pb-28">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-[680px]"
          style={{
            background:
              "radial-gradient(60% 55% at 50% 0%, color-mix(in oklab, var(--color-champagne) 45%, transparent) 0%, transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-[1400px] px-6 sm:px-10">
          <nav aria-label="Breadcrumb" className="mb-8 font-serif text-[11px] tracking-[0.28em] text-charcoal/50">
            <Link to="/" className="hover:text-forest">HOME</Link>
            <span className="mx-3">/</span>
            <Link to="/food-colors" className="hover:text-forest">FOOD COLOURS</Link>
            <span className="mx-3">/</span>
            <span className="text-charcoal">PRODUCTS</span>
          </nav>

          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— THE CATALOGUE</div>
              <h1 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight text-charcoal sm:text-6xl md:text-7xl">
                <span className="italic">A palette</span> engineered for the world's{" "}
                <span className="text-forest">most demanding</span> brands.
              </h1>
              <p className="mt-8 max-w-2xl text-base leading-relaxed text-charcoal/70 sm:text-lg">
                Explore {foodColorProducts.length}+ high-purity food colour solutions across natural extracts, synthetic dyes, aluminium lakes, liquid concentrates and custom blends — each engineered for consistency, safety and cinematic shade.
              </p>
            </div>
            <div className="flex flex-wrap items-end gap-8 md:justify-end">
              <Stat label="Products" value={String(foodColorProducts.length)} />
              <Stat label="Categories" value={String(productCategories.length)} />
              <Stat label="Countries" value="40+" />
            </div>
          </div>
        </div>
      </section>

      {/* Toolbar */}
      <section className="sticky top-[68px] z-40 border-y border-charcoal/10 bg-ivory/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-3 px-6 py-4 sm:px-10">
          <label className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, categories or applications…"
              className="w-full rounded-full border border-charcoal/10 bg-ivory pl-11 pr-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-olive focus:outline-none"
            />
          </label>
          <button
            onClick={() => setFiltersOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-4 py-2.5 text-xs tracking-[0.2em] text-charcoal hover:border-forest hover:text-forest"
          >
            <SlidersHorizontal className="h-4 w-4" />
            FILTERS
            {activeFilterCount > 0 && (
              <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-forest px-1.5 text-[10px] text-ivory">
                {activeFilterCount}
              </span>
            )}
          </button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="ml-auto rounded-full border border-charcoal/15 bg-ivory px-4 py-2.5 text-xs tracking-[0.15em] text-charcoal hover:border-forest focus:outline-none"
          >
            <option value="featured">SORT: FEATURED</option>
            <option value="az">NAME: A → Z</option>
            <option value="za">NAME: Z → A</option>
            <option value="category">CATEGORY</option>
          </select>
        </div>

        <AnimatePresence>
          {filtersOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-charcoal/10"
            >
              <div className="mx-auto grid max-w-[1400px] gap-6 px-6 py-6 sm:px-10 md:grid-cols-3">
                <FilterGroup
                  title="Category"
                  value={category}
                  options={["All", ...productCategories]}
                  onChange={(v) => setCategory(v as ProductCategory | "All")}
                />
                <FilterGroup
                  title="Form"
                  value={form}
                  options={["All", ...allForms]}
                  onChange={(v) => setForm(v as ProductForm | "All")}
                />
                <FilterGroup
                  title="Application"
                  value={application}
                  options={["All", ...allApplications]}
                  onChange={setApplication}
                />
              </div>
              {activeFilterCount > 0 && (
                <div className="mx-auto flex max-w-[1400px] items-center gap-2 px-6 pb-5 sm:px-10">
                  <button
                    onClick={clearFilters}
                    className="inline-flex items-center gap-1.5 text-xs tracking-[0.2em] text-charcoal/60 hover:text-forest"
                  >
                    <X className="h-3.5 w-3.5" /> CLEAR ALL
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Results — grouped category-wise */}
      <section className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-20">
        <div className="mb-12 flex items-baseline justify-between">
          <p className="text-sm text-charcoal/60">
            Showing <span className="font-medium text-charcoal">{filtered.length}</span> of {foodColorProducts.length} products
            {grouped.length > 0 && (
              <span className="text-charcoal/40"> across {grouped.length} {grouped.length === 1 ? "category" : "categories"}</span>
            )}
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-charcoal/15 p-16 text-center">
            <p className="font-serif text-2xl italic text-charcoal">No products match your search.</p>
            <p className="mt-3 text-sm text-charcoal/60">Try adjusting filters or clearing your query.</p>
            <button
              onClick={clearFilters}
              className="mt-6 rounded-full bg-forest px-6 py-2.5 text-xs tracking-[0.25em] text-ivory hover:bg-charcoal"
            >
              RESET
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {grouped.map(({ category: cat, items, subcategories }) => {
              const activeSub = getSubcategoryFilter(cat);
              const displayItems =
                activeSub === "All" ? items : items.filter((p) => p.subcategory === activeSub);
              return (
                <div key={cat} id={categoryAnchor(cat)} className="scroll-mt-40">
                  <div className="mb-6 flex flex-col gap-4 border-b border-charcoal/10 pb-4 sm:flex-row sm:items-baseline sm:justify-between">
                    <h2 className="font-serif text-2xl leading-tight text-charcoal sm:text-3xl">{cat}</h2>
                    <span className="whitespace-nowrap font-serif text-[11px] tracking-[0.25em] text-charcoal/45">
                      {displayItems.length} {displayItems.length === 1 ? "COLOUR" : "COLOURS"}
                    </span>
                  </div>

                  {subcategories.length > 0 && (
                    <div className="mb-6 flex flex-wrap gap-2">
                      {["All", ...subcategories].map((sub) => (
                        <button
                          key={sub}
                          onClick={() => setCategorySubcategory(cat, sub)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs transition-all ${
                            activeSub === sub
                              ? "border-forest bg-forest text-ivory"
                              : "border-charcoal/15 text-charcoal/70 hover:border-forest hover:text-forest"
                          }`}
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  )}

                  {displayItems.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-charcoal/15 p-10 text-center">
                      <p className="text-sm text-charcoal/60">No colours in this subcategory.</p>
                    </div>
                  ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {displayItems.map((p, i) => (
                        <ProductCard key={p.slug} product={p} index={i} />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest px-8 py-16 text-ivory sm:px-16 sm:py-20">
          <div
            aria-hidden
            className="absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(60% 100% at 100% 0%, color-mix(in oklab, var(--color-olive) 60%, transparent) 0%, transparent 60%)",
            }}
          />
          <div className="relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <div className="font-serif text-[11px] tracking-[0.35em] text-olive">— NOT SURE WHERE TO START?</div>
              <h2 className="mt-4 font-serif text-4xl italic leading-[1.05] sm:text-5xl">
                Let our colourists design the perfect shade for your product.
              </h2>
              <p className="mt-6 max-w-xl text-ivory/70">
                Send us your brief. We'll match your target hue in-house, validate stability in your matrix and ship a certified sample to your lab.
              </p>
            </div>
            <Magnetic strength={0.3} className="md:justify-self-end">
              <Link
                to="/food-colors"
                hash="contact"
                className="inline-flex items-center gap-3 rounded-full bg-ivory px-7 py-4 text-xs tracking-[0.3em] text-forest transition-colors hover:bg-champagne"
              >
                REQUEST A CUSTOM SHADE <ArrowRight className="h-4 w-4" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>

      <ProductFooter />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-serif text-4xl text-forest sm:text-5xl">{value}</div>
      <div className="mt-1 font-serif text-[10px] tracking-[0.3em] text-charcoal/50">{label.toUpperCase()}</div>
    </div>
  );
}

function FilterGroup({
  title,
  value,
  options,
  onChange,
}: {
  title: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="mb-3 font-serif text-[10px] tracking-[0.3em] text-charcoal/50">{title.toUpperCase()}</div>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = value === opt;
          return (
            <button
              key={opt}
              onClick={() => onChange(opt)}
              className={`rounded-full px-3.5 py-1.5 text-xs transition-all ${
                active
                  ? "bg-forest text-ivory"
                  : "border border-charcoal/15 text-charcoal/70 hover:border-forest hover:text-forest"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ProductCard({
  product,
  index,
}: {
  product: (typeof foodColorProducts)[number];
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, delay: (index % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-charcoal/10 bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_80px_-40px_rgba(16,18,20,0.35)]"
    >
      <div
        className="relative aspect-[4/2] w-full overflow-hidden"
        style={{
          background: `radial-gradient(circle at 30% 25%, ${product.swatchAccent ?? product.swatch}, ${product.swatch} 55%, color-mix(in oklab, ${product.swatch} 55%, black) 100%)`,
        }}
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-40 mix-blend-overlay"
          style={{
            background:
              "radial-gradient(80% 60% at 50% 100%, rgba(255,255,255,0.35) 0%, transparent 70%)",
          }}
        />
        <div className="absolute left-5 top-5 rounded-full bg-ivory/85 px-3 py-1 font-serif text-[10px] tracking-[0.25em] text-charcoal backdrop-blur">
          {product.category.toUpperCase()}
        </div>
        <div className="absolute bottom-5 right-5 rounded-full bg-charcoal/70 px-3 py-1 font-serif text-[10px] tracking-[0.2em] text-ivory backdrop-blur">
          {product.forms.join(" · ").toUpperCase()}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-2xl leading-tight text-charcoal">{product.name}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-charcoal/60">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Swatch color={product.swatch} accent={product.swatchAccent} className="h-4 w-4" />
          <span className="text-xs text-charcoal/60">{product.colorShade}</span>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {product.applications.slice(0, 3).map((a) => (
            <span key={a} className="rounded-full bg-muted px-2.5 py-1 text-[10px] tracking-wide text-charcoal/70">
              {a}
            </span>
          ))}
          {product.applications.length > 3 && (
            <span className="rounded-full bg-muted px-2.5 py-1 text-[10px] text-charcoal/60">
              +{product.applications.length - 3}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center gap-3 pt-6">
          {/* <Link

            className="group/link inline-flex flex-1 items-center justify-between rounded-full bg-forest px-5 py-2.5 te3xt-xs tracking-[0.25em] text-ivory transition-colors hover:bg-charcoal"
          > */}
            <text>

            VIEW PRODUCT
            <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
            </text>
          {/* </Link> */}
          <Link
            to="/food-colors"
            hash="contact"
            className="rounded-full border border-charcoal/15 px-4 py-2.5 text-xs tracking-[0.25em] text-charcoal transition-colors hover:border-forest hover:text-forest"
          >
            INQUIRE
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
