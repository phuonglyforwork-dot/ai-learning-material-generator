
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

    const fileId = fileUri.split("/").pop();

    if (!fileId) {
      return NextResponse.json(
        { error: "Đường dẫn video không hợp lệ." },
        { status: 400 }
      );
    }

    // Kiểm tra trạng thái xử lý video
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
        { error: "Không thể kiểm tra trạng thái video.", detail: fileData },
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
        { error: "Video chưa sẵn sàng hoặc Gemini xử lý thất bại." },
        { status: 400 }
      );
    }

    // Yêu cầu AI phân tích bài giảng
    const prompt = `
Bạn là chuyên gia phân tích bài giảng và biên soạn tài liệu
giảng dạy tiếng Hàn cho người Việt Nam.

Hãy xem và phân tích toàn bộ video bài giảng được cung cấp.

YÊU CẦU:

1. Xác định chủ đề và nội dung chính của bài giảng.
2. Phân tích lời giảng và nội dung xuất hiện trên slide.
3. Ghi lại các khái niệm, định nghĩa, nguyên tắc và phân loại.
4. Hệ thống hóa kiến thức theo từng chủ đề.
5. Ghi lại ví dụ mà giảng viên đưa ra.
6. Giải thích các nội dung khó hiểu bằng tiếng Việt.
7. Đưa ra các bảng so sánh khi nội dung có sự đối chiếu.
8. Ghi mốc thời gian tương ứng cho từng nội dung.
9. Tạo bảng thuật ngữ tiếng Hàn - tiếng Việt.
10. Tạo 5 câu hỏi ôn tập kèm đáp án.

QUY TẮC:

- Nội dung phải dựa trên video, không tự bịa kiến thức.
- Giữ nguyên thuật ngữ tiếng Hàn quan trọng.
- Mỗi phần trình bày bằng tiếng Hàn và tiếng Việt.
- Phân biệt nội dung giảng viên thực sự trình bày
  với phần giải thích bổ sung của AI.
- Nếu không nghe rõ hoặc không xác định được thông tin,
  hãy ghi rõ là chưa xác định.
- Không tự tạo mốc thời gian không có căn cứ.
- Trình bày chi tiết, có tiêu đề và phân cấp rõ ràng.

Hãy tạo tài liệu theo cấu trúc:

I. Tổng quan bài giảng
II. Mục tiêu học tập
III. Nội dung bài giảng theo từng chủ đề
IV. Khái niệm và kiến thức trọng tâm
V. Ví dụ và ứng dụng
VI. Bảng so sánh
VII. Tổng kết kiến thức
VIII. Câu hỏi ôn tập và đáp án
IX. Bảng từ vựng Hàn - Việt
X. Danh sách mốc thời gian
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
              parts: [
                { text: prompt },
                {
                  file_data: {
                    mime_type: mimeType,
                    file_uri: fileUri,
                  },
                },
              ],
            },
          ],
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
