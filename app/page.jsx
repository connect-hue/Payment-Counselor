import FilterSection from "@/src/Components/Filtersection";
import connectDB from "@/src/utils/db";
import Brochure from "@/src/models/Brochure";

// Cached (ISR) like the other public pages; admin changes refresh it immediately.
export const revalidate = 300;

async function getCourseCounts() {
  try {
    await connectDB();
    const rows = await Brochure.aggregate([
      { $match: { isPublished: true } },
      { $group: { _id: { $toLower: "$category" }, count: { $sum: 1 } } },
    ]);
    return Object.fromEntries(rows.map((row) => [row._id, row.count]));
  } catch (error) {
    console.error("Failed to load course counts:", error);
    return null;
  }
}

export default async function Home() {
  const counts = await getCourseCounts();
  return <FilterSection counts={counts} />;
}
