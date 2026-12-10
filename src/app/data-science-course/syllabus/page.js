import CourseSyllabusPage from "@/components/CourseSyllabusPage";
import { courses, SITE_URL } from "@/lib/site";
import { courseDetail } from "@/lib/courses";
import { breadcrumbSchema, webPageSchema, syllabusSchema } from "@/lib/schema";

const SLUG = "data-science-course";
const course = courses.find((c) => c.slug === SLUG);
const detail = courseDetail[SLUG];

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Courses", href: "/#courses" },
  { name: "Data Science", href: `/${SLUG}` },
  { name: "Syllabus", href: `/${SLUG}/syllabus` },
];

export const metadata = {
  title: "Data Science Course Syllabus Nagpur",
  description: "Complete 9-month Data Science syllabus: Python, Pandas, Machine Learning, Deep Learning, NLP & GenAI with real-world deployment projects.",
  alternates: { canonical: `/${SLUG}/syllabus` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/${SLUG}/syllabus`,
    siteName: "TECHTONIC LAB",
    title: "Data Science Course Syllabus Nagpur",
    description: "Complete 9-month Data Science syllabus: Python, Pandas, Machine Learning, Deep Learning, NLP & GenAI with real-world deployment projects.",
    images: [{ url: "/og/data-science-course.jpg", width: 1200, height: 630, alt: "Data Science Course Syllabus Nagpur" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Science Course Syllabus Nagpur",
    description: "Complete 9-month Data Science syllabus: Python, Pandas, Machine Learning, Deep Learning, NLP & GenAI with real-world deployment projects.",
    images: ["/og/data-science-course.jpg"],
  },
};

export const revalidate = 86400;

export default function Page() {
  const jsonLd = [
    webPageSchema({
      path: `/${SLUG}/syllabus`,
      name: "Data Science Course Syllabus Nagpur",
      description: "Complete 9-month Data Science syllabus: Python, Pandas, Machine Learning, Deep Learning, NLP & GenAI with real-world deployment projects.",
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
