
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const startedAt = Date.now();

  try {
    console.log("[VIDEO STATUS] Request received");

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.error("[VIDEO STATUS] Missing API key");

      return NextResponse.json(
        { error: "Chưa cấu hình Gemini API Key." },
        { status: 500 }
      );
    }

    const { fileUri } = await request.json();

    if (!fileUri || typeof fileUri !== "string") {
      return NextResponse.json(
        { error: "Thiếu đường dẫn video." },
        { status: 400 }
      );
    }

    const fileId = fileUri.split("/").pop();

    if (!fileId || !/^[-\w]+$/.test(fileId)) {
      return NextResponse.json(
        { error: "Đường dẫn video không hợp lệ." },
        { status: 400 }
      );
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/files/${fileId}`,
      {
        headers: {
          "x-goog-api-key": apiKey
        },
        cache: "no-store"
      }
    );

    const data = await response.json();

    console.log("[VIDEO STATUS] Gemini response:", {
      httpStatus: response.status,
      state: data.state,
      elapsedMs: Date.now() - startedAt
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          error: "Không thể kiểm tra trạng thái video.",
          detail: data
        },
        { status: response.status }
      );
    }

    return NextResponse.json({
      state: data.state,
      mimeType: data.mimeType,
      uri: data.uri
    });

  } catch (error) {
    console.error("[VIDEO STATUS] Error:", error);

    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi kiểm tra video." },
      { status: 500 }
    );
  }
}
