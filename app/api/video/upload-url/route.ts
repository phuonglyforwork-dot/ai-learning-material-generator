
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Chưa cấu hình GEMINI_API_KEY trên Vercel." },
        { status: 500 }
      );
    }

    const { fileName, mimeType, fileSize } = await request.json();

    if (!fileName || !mimeType || !fileSize) {
      return NextResponse.json(
        { error: "Thiếu thông tin video." },
        { status: 400 }
      );
    }

    if (!mimeType.startsWith("video/")) {
      return NextResponse.json(
        { error: "Tệp tải lên không phải video." },
        { status: 400 }
      );
    }

    if (fileSize > 2 * 1024 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Video vượt quá giới hạn 2 GB." },
        { status: 400 }
      );
    }

    // Chuyển tiếp Origin của website đến Gemini
    const origin = request.headers.get("origin");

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
      }
    );

    if (!response.ok) {
      const detail = await response.text();

      return NextResponse.json(
        {
          error: "Không thể khởi tạo tải video lên Gemini.",
          detail,
        },
        { status: response.status }
      );
    }

    const uploadUrl = response.headers.get("x-goog-upload-url");

    if (!uploadUrl) {
      return NextResponse.json(
        { error: "Gemini không trả về đường dẫn tải video." },
        { status: 502 }
      );
    }

    return NextResponse.json({ uploadUrl });
  } catch (error) {
    console.error("Gemini upload initialization error:", error);

    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi chuẩn bị tải video." },
      { status: 500 }
    );
  }
}
