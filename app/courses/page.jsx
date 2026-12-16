import CourseList from "@/src/Components/CourseList";
import { getSiteSettings } from "@/src/utils/siteSettings";

// Cached (ISR): served instantly, refreshed in the background and on admin changes.
export const revalidate = 300;

export default async function CoursesPage() {
  const { showFees } = await getSiteSettings();
  return (
    <CourseList courses={[]} showFees={showFees} />
  );
}
