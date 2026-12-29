
import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { verifyAdminSession } from "@/lib/admin-auth";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const FOLDER = "baglamukhi-gallery";
const MAX_FILE_SIZE = 10 * 1024 * 1024;

function formatSize(bytes: number) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

// PUBLIC: Fetch gallery files
export async function GET() {
  try {
    const [images, videos] = await Promise.all([
      cloudinary.api.resources({
        type: "upload",
        resource_type: "image",
        prefix: `${FOLDER}/`,
        max_results: 100,
      }),
      cloudinary.api.resources({
        type: "upload",
        resource_type: "video",
        prefix: `${FOLDER}/`,
        max_results: 100,
      }),
    ]);

    const files = [...images.resources, ...videos.resources]
      .map((item: {
        public_id: string;
        secure_url: string;
        resource_type: "image" | "video";
        bytes: number;
        created_at: string;
        format: string;
      }) => ({
        id: item.public_id,
        publicId: item.public_id,
        name: item.public_id.split("/").pop() || "Gallery file",
        url: item.secure_url,
        resourceType: item.resource_type,
        size: formatSize(item.bytes),
        date: new Date(item.created_at).toLocaleDateString("en-IN"),
        createdAt: item.created_at,
        format: item.format,
      }))
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      );

    return NextResponse.json({
      success: true,
      files,
    });
  } catch (error) {
    console.error("Gallery fetch error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load gallery files. Check Cloudinary configuration.",
      },
      { status: 500 }
    );
  }
}

// ADMIN: Upload image or video
export async function POST(request: NextRequest) {
  try {
    const isAdmin = await verifyAdminSession();

    if (!isAdmin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized access." },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { success: false, message: "Please select a file." },
        { status: 400 }
      );
    }

    const isImage = file.type.startsWith("image/");
    const isVideo = file.type.startsWith("video/");

    if (!isImage && !isVideo) {
      return NextResponse.json(
        { success: false, message: "Only image and video files are allowed." },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          success: false,
          message: "File must be between 1 byte and 10 MB.",
        },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const dataUri = `data:${file.type};base64,${buffer.toString("base64")}`;

    const uploaded = await cloudinary.uploader.upload(dataUri, {
      folder: FOLDER,
      resource_type: "auto",
      use_filename: true,
      unique_filename: true,
      overwrite: false,
    });

    return NextResponse.json({
      success: true,
      message: "File uploaded successfully.",
      file: {
        id: uploaded.public_id,
        publicId: uploaded.public_id,
        name: file.name,
        url: uploaded.secure_url,
        resourceType: uploaded.resource_type,
        size: formatSize(uploaded.bytes),
        date: new Date(uploaded.created_at).toLocaleDateString("en-IN"),
        createdAt: uploaded.created_at,
        format: uploaded.format,
      },
    });
  } catch (error) {
    console.error("Gallery upload error:", error);

    return NextResponse.json(
      { success: false, message: "File upload failed. Please try again." },
      { status: 500 }
    );
  }
}

// ADMIN: Permanently delete image or video
export async function DELETE(request: NextRequest) {
  try {
    const isAdmin = await verifyAdminSession();

    if (!isAdmin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized access." },
        { status: 401 }
      );
    }

    const body = await request.json().catch(() => null);
    const publicId = body?.publicId;
    const resourceType = body?.resourceType;

    if (
      typeof publicId !== "string" ||
      !publicId.startsWith(`${FOLDER}/`) ||
      !["image", "video"].includes(resourceType)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid gallery file." },
        { status: 400 }
      );
    }

    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
      invalidate: true,
    });

    if (result.result !== "ok" && result.result !== "not found") {
      return NextResponse.json(
        { success: false, message: "Unable to delete this file." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "File deleted successfully.",
    });
  } catch (error) {
    console.error("Gallery delete error:", error);

    return NextResponse.json(
      { success: false, message: "Delete operation failed." },
      { status: 500 }
    );
  }
}
