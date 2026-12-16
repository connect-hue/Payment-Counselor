import { NextResponse } from "next/server";
import connectDB from "@/src/utils/db";
import Placement from "@/src/models/Placement";
import { requireAdmin } from "@/src/utils/auth";
import { revalidatePublicPages } from "@/src/utils/revalidate";

export async function PATCH(request, { params }) {
  try {
    const admin = await requireAdmin(request);
    const { id } = await params;
    const { isPublished } = await request.json();

    if (isPublished === undefined) {
      return NextResponse.json(
        { message: "isPublished value is required." },
        { status: 400 }
      );
    }

    await connectDB();
    const placement = await Placement.findByIdAndUpdate(
      id,
      { 
        isPublished,
        updatedBy: admin._id,
        updatedByName: admin.name || "Admin"
      },
      { new: true }
    )
      .populate("createdBy", "name email")
      .populate("updatedBy", "name email");

    if (!placement) {
      return NextResponse.json({ message: "Placement not found." }, { status: 404 });
    }

    revalidatePublicPages();
    return NextResponse.json(placement, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: error.message || "An error occurred." },
      { status: error.message && error.message.includes("log in") ? 401 : 500 }
    );
  }
}
