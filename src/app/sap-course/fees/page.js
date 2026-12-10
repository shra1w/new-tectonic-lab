import CourseFeesPage from "@/components/CourseFeesPage";
import { courses, SITE_URL } from "@/lib/site";
import { courseDetail } from "@/lib/courses";
import { breadcrumbSchema, webPageSchema, offerSchema } from "@/lib/schema";

const SLUG = "sap-course";
const course = courses.find((c) => c?.slug === SLUG);
const detail = courseDetail[SLUG];

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Courses", href: "/#courses" },
  { name: "SAP", href: `/${SLUG}` },
  { name: "Fees", href: `/${SLUG}/fees` },
];

export const metadata = {
  title: "SAP Course Fees in Nagpur (₹49,999)",
  description: "SAP S/4HANA course fees in Nagpur: ₹49,999 per module (FICO, MM, SD, PP/QM) with live server access. EMI from ₹8,334/mo, no hidden charges.",
  alternates: { canonical: `/${SLUG}/fees` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/${SLUG}/fees`,
    siteName: "TECHTONIC LAB",
    title: "SAP Course Fees in Nagpur (₹49,999)",
    description: "SAP S/4HANA course fees in Nagpur: ₹49,999 per module (FICO, MM, SD, PP/QM) with live server access. EMI from ₹8,334/mo, no hidden charges.",
    images: [{ url: "/og/sap-course.jpg", width: 1200, height: 630, alt: "SAP Course Fees in Nagpur (₹49,999)" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAP Course Fees in Nagpur (₹49,999)",
    description: "SAP S/4HANA course fees in Nagpur: ₹49,999 per module (FICO, MM, SD, PP/QM) with live server access. EMI from ₹8,334/mo, no hidden charges.",
    images: ["/og/sap-course.jpg"],
  },
};

export const revalidate = 86400;

export default function Page() {
  const jsonLd = [
    webPageSchema({
      path: `/${SLUG}/fees`,
      name: "SAP Course Fees in Nagpur (₹49,999)",
      description: "SAP S/4HANA course fees in Nagpur: ₹49,999 per module (FICO, MM, SD, PP/QM) with live server access. EMI from ₹8,334/mo, no hidden charges.",
    }),
    breadcrumbSchema(breadcrumbs),
    offerSchema(course),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CourseFeesPage course={course} detail={detail} breadcrumbs={breadcrumbs} />
    </>
  );
}
