import CourseSyllabusPage from "@/components/CourseSyllabusPage";
import { courses, SITE_URL } from "@/lib/site";
import { courseDetail } from "@/lib/courses";
import { breadcrumbSchema, webPageSchema, syllabusSchema } from "@/lib/schema";

const SLUG = "data-analytics-course";
const course = courses.find((c) => c.slug === SLUG);
const detail = courseDetail[SLUG];

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Courses", href: "/#courses" },
  { name: "Data Analytics", href: `/${SLUG}` },
  { name: "Syllabus", href: `/${SLUG}/syllabus` },
];

export const metadata = {
  title: "Data Analytics Course Syllabus Nagpur",
  description: "Full 7-module Data Analyst syllabus: Excel, SQL, Python, Statistics, Power BI & Tableau with hours, tools, and portfolio projects for each module.",
  alternates: { canonical: `/${SLUG}/syllabus` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/${SLUG}/syllabus`,
    siteName: "TECHTONIC LAB",
    title: "Data Analytics Course Syllabus Nagpur",
    description: "Full 7-module Data Analyst syllabus: Excel, SQL, Python, Statistics, Power BI & Tableau with hours, tools, and portfolio projects for each module.",
    images: [{ url: "/og/data-analytics-course.jpg", width: 1200, height: 630, alt: "Data Analytics Course Syllabus Nagpur" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Analytics Course Syllabus Nagpur",
    description: "Full 7-module Data Analyst syllabus: Excel, SQL, Python, Statistics, Power BI & Tableau with hours, tools, and portfolio projects for each module.",
    images: ["/og/data-analytics-course.jpg"],
  },
};

export const revalidate = 86400;

export default function Page() {
  const jsonLd = [
    webPageSchema({
      path: `/${SLUG}/syllabus`,
      name: "Data Analytics Course Syllabus Nagpur",
      description: "Full 7-module Data Analyst syllabus: Excel, SQL, Python, Statistics, Power BI & Tableau with hours, tools, and portfolio projects for each module.",
    }),
    breadcrumbSchema(breadcrumbs),
    syllabusSchema(course, detail),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CourseSyllabusPage course={course} detail={detail} breadcrumbs={breadcrumbs} />
    </>
  );
}
