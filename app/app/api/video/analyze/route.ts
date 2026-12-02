
export const maxDuration = 60;

import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Chưa cấu hình Gemini API Key." },
        { status: 500 }
      );
    }

    const { fileUri, mimeType } = await request.json();

    if (!fileUri || !mimeType) {
      return NextResponse.json(
        { error: "Thiếu thông tin video." },
        { status: 400 }
      );
    }

    const fileId = String(fileUri).split("/").pop();

    if (!fileId) {
      return NextResponse.json(
        { error: "Đường dẫn video không hợp lệ." },
        { status: 400 }
      );
    }

    const fileResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/files/${fileId}`,
      {
        headers: {
          "x-goog-api-key": apiKey,
        },
        cache: "no-store",
      }
    );

    const fileData = await fileResponse.json();

    if (!fileResponse.ok) {
      return NextResponse.json(
        { error: "Không thể kiểm tra video.", detail: fileData },
        { status: fileResponse.status }
      );
    }

    if (fileData.state === "PROCESSING") {
      return NextResponse.json(
        { status: "processing", message: "Gemini đang xử lý video." },
        { status: 202 }
      );
    }

    if (fileData.state !== "ACTIVE") {
      return NextResponse.json(
        { error: "Video chưa sẵn sàng hoặc xử lý thất bại." },
        { status: 400 }
      );
    }

    const prompt = `
Bạn là chuyên gia phân tích bài giảng và biên soạn tài liệu
học thuật song ngữ Hàn - Việt.

Hãy xem và phân tích video bài giảng được cung cấp.

YÊU CẦU:
1. Xác định chủ đề và mục tiêu học tập.
2. Phân tích lời giảng và nội dung trên slide.
3. Hệ thống hóa khái niệm, định nghĩa, nguyên tắc và phân loại.
4. Ghi lại ví dụ của giảng viên.
5. Giải thích kiến thức khó bằng tiếng Việt.
6. Tạo bảng so sánh khi phù hợp.
7. Ghi mốc thời gian cho từng nội dung.
8. Tạo 5 câu hỏi ôn tập kèm đáp án.
9. Tạo bảng thuật ngữ tiếng Hàn - tiếng Việt.

CẤU TRÚC TÀI LIỆU:
I. Tổng quan bài giảng
II. Mục tiêu học tập
III. Nội dung chi tiết theo chủ đề
IV. Khái niệm và kiến thức trọng tâm
V. Ví dụ và ứng dụng
VI. Bảng so sánh
VII. Tổng kết
VIII. Câu hỏi ôn tập và đáp án
IX. Bảng từ vựng Hàn - Việt
X. Mốc thời gian

QUY TẮC:
- Bám sát nội dung thực tế trong video.
- Không tự bịa kiến thức hoặc ví dụ.
- Giữ nguyên thuật ngữ tiếng Hàn quan trọng.
- Trình bày từng phần bằng tiếng Hàn và tiếng Việt.
- Phân biệt nội dung nguồn với giải thích bổ sung của AI.
- Nếu không nghe rõ, phải ghi rõ chưa xác định.
- Không tự tạo mốc thời gian thiếu căn cứ.
- Trình bày chi tiết, có tiêu đề và phân cấp rõ ràng.
`;

    const aiResponse = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                { text: prompt },
                {
                  fileData: {
                    mimeType,
                    fileUri,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            maxOutputTokens: 8192,
          },
        }),
      }
    );

    const result = await aiResponse.json();

    if (!aiResponse.ok) {
      return NextResponse.json(
        {
          error: "Gemini chưa thể phân tích video.",
          detail: result,
        },
        { status: aiResponse.status }
      );
    }

    const analysis = result.candidates?.[0]?.content?.parts
      ?.map((part: { text?: string }) => part.text || "")
      .join("\n");

    if (!analysis) {
      return NextResponse.json(
        { error: "AI không trả về nội dung phân tích." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      status: "completed",
      analysis,
      model: "gemini-3.8-flash",
    });
  } catch (error) {
    console.error("Video analysis error:", error);

    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi phân tích video." },
      { status: 500 }
    );
  }
}
