import {
  SITE_URL,
  brand,
  offices,
  courses,
  faqs,
  faculty,
  directors,
  EMI_MONTHS,
  formatINR,
  emiPerMonth,
} from "./site";

const ORG_ID = `${SITE_URL}/#organization`;
export const ORG_ID_EXPORT = ORG_ID;

/* Duration helper. ISO-8601 durations for whole months are "P6M", never
   "PT4M" — the T prefix is for time-of-day (hours/minutes/seconds), so "PT4M"
   actually means four MINUTES. Reading course.durationMonths keeps every
   course honest instead of sharing one hard-coded value. */
function isoMonths(course) {
  const m = Number(course.durationMonths) || 0;
  return m > 0 ? `P${m}M` : undefined;
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    // A plain "Organization" string so simple parsers (and AI-agent scanners)
    // recognise the entity; additionalType keeps the educational meaning.
    "@type": "Organization",
    additionalType: "https://schema.org/EducationalOrganization",
    "@id": ORG_ID,
    name: brand.name,
    legalName: brand.legalName,
    alternateName: "TECHTONIC LAB Institute",
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo.png`,
      width: 512,
      height: 512,
    },
    image: `${SITE_URL}/og/homepage.jpg`,
    description:
      "TECHTONIC LAB is an IT training institute in Nagpur offering courses in Data Analytics, Data Science, and SAP with placement preparation and support.",
    email: brand.email,
    telephone: "+91-8766069947",
    address: {
      "@type": "PostalAddress",
      streetAddress: offices[0].street,
      addressLocality: offices[0].locality,
      addressRegion: offices[0].region,
      postalCode: offices[0].postalCode,
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "admissions",
        telephone: "+91-8766069947",
        email: brand.email,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Marathi"],
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:00",
          closes: "20:00",
        },
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: "+91-8766069947",
        email: brand.email,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Marathi"],
      },
    ],
    foundingDate: "2021",
    knowsAbout: ["Data Analytics", "Data Science", "SAP S/4HANA", "Power BI", "Python", "Machine Learning"],
    sameAs: brand.socials.map((s) => s.href),
    parentOrganization: { "@type": "Organization", name: brand.legalName },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Nagpur and Vidarbha, Maharashtra",
    },
  };
}

export function localBusinessSchemas() {
  return offices.map((o) => ({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#${o.id}`,
    name: `${brand.name} — ${o.label} (${o.area})`,
    image: `${SITE_URL}/photos/${o.id}.png`,
    telephone: "+91-8766069947",
    email: brand.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: o.street,
      addressLocality: o.locality,
      addressRegion: o.region,
      postalCode: o.postalCode,
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: o.lat, longitude: o.lng },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    parentOrganization: { "@id": ORG_ID },
  }));
}

export function courseSchemas() {
  return courses.map((c) => {
    const workload = isoMonths(c);

    // The named instructors for this course, matched on `teaches`.
    const instructors = faculty
      .filter((f) => Array.isArray(f.teaches) && f.teaches.includes(c.name))
      .map((f) => ({ "@type": "Person", name: f.name }));

    // SAP is priced per module — say so in the description so the Offer price
    // is not read as a whole-course figure.
    const description = c.feeNote
      ? `${c.blurb} Fee is ${c.fee} ${c.feeNote}.`
      : c.blurb;

    const courseInstance = {
      "@type": "CourseInstance",
      courseMode: ["Onsite", "Blended", "Online"],
      location: {
        "@type": "Place",
        name: `${brand.name}, ${offices[0].area}`,
        address: `${offices[0].street}, ${offices[0].locality}, ${offices[0].region}`,
      },
      startDate: c.startDateISO,
      endDate: c.endDateISO,
      ...(workload ? { courseWorkload: workload } : {}),
      ...(instructors.length ? { instructor: instructors } : {}),
    };

    return {
      "@context": "https://schema.org",
      "@type": "Course",
      name: c.fullName,
      description,
      provider: {
        "@type": "EducationalOrganization",
        "@id": ORG_ID,
        name: brand.name,
        sameAs: `${SITE_URL}/`,
      },
      url: `${SITE_URL}/${c.slug}`,
      courseCode: c.courseCode,
      educationalLevel: c.level,
      teaches: c.teaches,
      inLanguage: "en",
      // Course-level duration too, so it is present even where a crawler
      // ignores the instance.
      ...(workload ? { timeRequired: workload } : {}),
      hasCourseInstance: courseInstance,
      offers: {
        "@type": "Offer",
        category: "Paid course",
        price: c.feeNumeric,
        priceCurrency: "INR",
        priceValidUntil: c.endDateISO,
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/${c.slug}`,
      },
    };
  });
}

// Must match the visible FAQ block 1-to-1.
export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function personSchemas() {
  return faculty.map((p) => {
    const out = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: p.name,
      jobTitle: p.title,
      worksFor: { "@id": ORG_ID },
      description: `${p.years} — ${p.bio}`,
    };
    // Photo path comes straight from the data so the extension can never
    // drift from the real file (now .png, previously .jpg).
    if (p.photo) out.image = `${SITE_URL}${p.photo}`;
    // Only three faculty have a public profile; guard so the others do not
    // emit an empty sameAs.
    if (p.linkedin) out.sameAs = [p.linkedin];
    return out;
  });
}

export function directorPersonSchemas() {
  return directors.map((p) => {
    const out = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: p.name,
      jobTitle: p.title,
      worksFor: { "@id": ORG_ID },
      description: p.bio,
    };
    if (p.photo) out.image = `${SITE_URL}${p.photo}`;
    if (p.linkedin) out.sameAs = [p.linkedin];
    return out;
  });
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: brand.name,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

/** Wrap nodes in one @graph so parsers read them as a single entity graph. */
export function jsonLdGraph(nodes) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.map(({ "@context": _ctx, ...node }) => node),
  };
}

export function homepageJsonLd() {
  return [
    organizationSchema(),
    websiteSchema(),
    ...localBusinessSchemas(),
    ...courseSchemas(),
    faqSchema(),
    ...personSchemas(),
  ];
}

// -----------------------------------------------------------------------------
// Per-page helpers (audit Section 8.5 and Section 11).
// -----------------------------------------------------------------------------

/** SEO-10 — BreadcrumbList on every non-home page. */
export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}

/** FAQPage from an arbitrary list — must mirror the visible FAQ exactly. */
export function faqSchemaFrom(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Single Course block, used on the individual course pages. */
export function courseSchemaFor(slug) {
  return courseSchemas().find((c) => c.url === `${SITE_URL}/${slug}`);
}

/** Standalone Course + Offer schema for individual SAP S/4HANA module pages. */
export function sapModuleCourseSchema(mod) {
  const sap = courses.find((c) => c.slug === "sap-course");
  const feeNumeric = String(mod?.fee || sap?.feeNumeric || "49999").replace(/[^\d]/g, "") || "49999";
  const sapInstructors = faculty
    .filter((f) => Array.isArray(f.teaches) && f.teaches.includes("SAP"))
    .map((f) => ({ "@type": "Person", name: f.name }));

  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: mod.fullName || `${mod.name} Course in Nagpur`,
    description: `${mod.summary} Standalone SAP S/4HANA module at ₹${Number(feeNumeric).toLocaleString("en-IN")} all-inclusive with live server access.`,
    provider: {
      "@type": "EducationalOrganization",
      "@id": ORG_ID,
      name: brand.name,
      sameAs: `${SITE_URL}/`,
    },
    url: `${SITE_URL}/sap-course/${mod.slug}`,
    courseCode: `TL-SAP-${String(mod.slug || "").toUpperCase()}`,
    educationalLevel: "Beginner to intermediate",
    teaches: Array.isArray(mod.topics) ? mod.topics : [],
    inLanguage: "en",
    timeRequired: "P4M",
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: ["Onsite", "Blended", "Online"],
      location: {
        "@type": "Place",
        name: `${brand.name}, ${offices[0].area}`,
        address: `${offices[0].street}, ${offices[0].locality}, ${offices[0].region}`,
      },
      ...(sap?.startDateISO ? { startDate: sap.startDateISO } : {}),
      ...(sap?.endDateISO ? { endDate: sap.endDateISO } : {}),
      courseWorkload: "P4M",
      ...(sapInstructors.length ? { instructor: sapInstructors } : {}),
    },
    offers: {
      "@type": "Offer",
      category: "Paid course",
      price: feeNumeric,
      priceCurrency: "INR",
      ...(sap?.endDateISO ? { priceValidUntil: sap.endDateISO } : {}),
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/sap-course/${mod.slug}`,
    },
  };
}

/** Syllabus pages get a Syllabus-flavoured Course block with hasPart modules. */
export function syllabusSchema(course, detail) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${course.fullName} — syllabus`,
    description: `Module-by-module syllabus for the ${course.fullName} at TECHTONIC LAB, including topics, tools, hours and the project built in each module.`,
    url: `${SITE_URL}/${course.slug}/syllabus`,
    provider: { "@id": ORG_ID_EXPORT },
    hasPart: detail.modules.map((m) => ({
      "@type": "Syllabus",
      name: m.title,
      timeRequired: m.hours,
      teaches: m.topics,
    })),
  };
}

/** Fee pages get an Offer-first block so price appears in AI answers. */
export function offerSchema(course) {
  return {
    "@context": "https://schema.org",
    "@type": "Offer",
    name: `${course.fullName} — course fee`,
    url: `${SITE_URL}/${course.slug}/fees`,
    price: course.feeNumeric,
    priceCurrency: "INR",
    priceValidUntil: course.endDateISO,
    availability: "https://schema.org/InStock",
    category: "Paid course",
    offeredBy: { "@id": ORG_ID_EXPORT },
    itemOffered: {
      "@type": "Course",
      name: course.fullName,
      url: `${SITE_URL}/${course.slug}`,
    },
  };
}

/** Generic WebPage wrapper — ties a page to the org and carries dateModified. */
export function webPageSchema({ path, name, description, modified }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${path}#webpage`,
    url: `${SITE_URL}${path}`,
    name,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": ORG_ID_EXPORT },
    inLanguage: "en-IN",
    dateModified: modified || new Date().toISOString().slice(0, 10),
  };
}

/** ItemList of upcoming batches — the shape answer engines read for "when". */
export function batchListSchema(batches) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Upcoming batches at TECHTONIC LAB",
    itemListElement: batches.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CourseInstance",
        name: `${b.course} — ${b.mode} batch starting ${b.start}`,
        courseMode: b.mode === "Online" ? "Online" : "Onsite",
        startDate: b.startISO,
        location: { "@type": "Place", name: `TECHTONIC LAB, ${b.campus}` },
        url: `${SITE_URL}/${b.slug}`,
      },
    })),
  };
}