
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    // 1. Kiểm tra API Key
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.error("[UPLOAD] Missing GEMINI_API_KEY");

      return NextResponse.json(
        { error: "Chưa cấu hình GEMINI_API_KEY trên Vercel." },
        { status: 500 }
      );
    }

    // 2. Nhận thông tin video
    const { fileName, mimeType, fileSize } = await request.json();

    if (
      !fileName ||
      typeof fileName !== "string" ||
      !mimeType ||
      typeof mimeType !== "string" ||
      !Number.isFinite(fileSize) ||
      fileSize <= 0
    ) {
      return NextResponse.json(
        { error: "Thông tin video không hợp lệ hoặc bị thiếu." },
        { status: 400 }
      );
    }

    // 3. Kiểm tra định dạng video
    if (!mimeType.startsWith("video/")) {
      return NextResponse.json(
        { error: "Tệp tải lên không phải định dạng video." },
        { status: 400 }
      );
    }

    // 4. Kiểm tra dung lượng
    const MAX_FILE_SIZE = 2 * 1024 * 1024 * 1024;

    if (fileSize > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Video vượt quá giới hạn 2 GB." },
        { status: 400 }
      );
    }

    // 5. Lấy Origin của website
    const origin = request.headers.get("origin");

    // 6. Khởi tạo phiên tải video lên Gemini
    const headers: Record<string, string> = {
      "X-Goog-Upload-Protocol": "resumable",
      "X-Goog-Upload-Command": "start",
      "X-Goog-Upload-Header-Content-Length": String(fileSize),
      "X-Goog-Upload-Header-Content-Type": mimeType,
      "Content-Type": "application/json",
    };

    if (origin) {
      headers["Origin"] = origin;
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/upload/v1beta/files?key=" +
        encodeURIComponent(apiKey),
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          file: {
            display_name: fileName,
          },
        }),
        cache: "no-store",
      }
    );

    // 7. Xử lý lỗi từ Gemini
    if (!response.ok) {
      const detail = await response.text();

      console.error("[UPLOAD] Gemini error:", {
        status: response.status,
        detail,
      });

      return NextResponse.json(
        {
          error: "Không thể khởi tạo phiên tải video lên Gemini.",
          detail,
        },
        { status: response.status }
      );
    }

    // 8. Nhận đường dẫn tải video
    const uploadUrl = response.headers.get("x-goog-upload-url");

    if (!uploadUrl) {
      console.error("[UPLOAD] Missing upload URL");

      return NextResponse.json(
        { error: "Gemini không trả về đường dẫn tải video." },
        { status: 502 }
      );
    }

    // 9. Trả kết quả cho website
    console.log("[UPLOAD] Upload session created successfully");

    return NextResponse.json({
      success: true,
      uploadUrl,
    });

  } catch (error) {
    console.error("[UPLOAD] Unexpected error:", error);

    return NextResponse.json(
      {
        error: "Đã xảy ra lỗi khi chuẩn bị tải video.",
        detail:
          error instanceof Error
            ? error.message
            : "Lỗi không xác định.",
      },
      { status: 500 }
    );
  }
}
