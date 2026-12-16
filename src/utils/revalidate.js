import { revalidatePath } from "next/cache";

/**
 * Public pages are cached (ISR) so they open instantly. Call this after any
 * admin change to brochures, placements or settings so visitors see the update
 * on their next request instead of waiting for the background refresh.
 */
export function revalidatePublicPages() {
  try {
    revalidatePath("/", "layout");
  } catch (error) {
    console.warn("Revalidation warning:", error);
  }
}
