
import { NextResponse } from "next/server";

// Tăng thời gian chạy tối đa lên 300 giây (5 phút)
export const maxDuration = 300;

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Chưa cấu hình Gemini API Key trên Vercel." },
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

    // BƯỚC 1: Kiểm tra video trên Gemini
    const fileResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/files/${fileId}`,
      {
        headers: {
          "x-goog-api-key": apiKey
        },
        cache: "no-store"
      }
    );

    const fileData = await fileResponse.json();

    if (!fileResponse.ok) {
      return NextResponse.json(
        {
          error: "Không thể kiểm tra video trên Gemini.",
          detail: fileData
        },
        { status: fileResponse.status }
      );
    }

    if (fileData.state === "PROCESSING") {
      return NextResponse.json(
        {
          status: "processing",
          message: "Gemini vẫn đang xử lý video."
        },
        { status: 202 }
      );
    }

    if (fileData.state !== "ACTIVE") {
      return NextResponse.json(
        {
          error: "Video chưa sẵn sàng hoặc Gemini xử lý thất bại.",
          state: fileData.state
        },
        { status: 400 }
      );
    }

    // BƯỚC 2: Yêu cầu AI phân tích bài giảng
    const prompt = `
Bạn là chuyên gia phân tích bài giảng và biên soạn tài liệu
học thuật song ngữ Hàn - Việt.

Hãy xem và phân tích kỹ TOÀN BỘ video bài giảng được cung cấp,
bao gồm lời giảng của người dạy và nội dung hiển thị trên slide.

MỤC TIÊU:
Tạo một tài liệu học tập đầy đủ, chi tiết, có hệ thống,
giúp người học có thể sử dụng để ôn tập mà không cần xem lại
toàn bộ video.

YÊU CẦU PHÂN TÍCH:

1. Xác định chủ đề chính và mục tiêu học tập.
2. Phân chia nội dung bài giảng thành các chủ đề và mục nhỏ.
3. Ghi lại đầy đủ các kiến thức quan trọng mà giảng viên trình bày.
4. Phân tích khái niệm, định nghĩa, nguyên tắc và phân loại.
5. Ghi lại ví dụ, tình huống minh họa và ứng dụng thực tế.
6. Tạo bảng so sánh khi có các khái niệm dễ nhầm lẫn.
7. Kết hợp thông tin từ lời giảng và slide.
8. Ghi mốc thời gian cho từng nội dung khi có căn cứ.
9. Tạo câu hỏi ôn tập kèm đáp án.
10. Tạo bảng thuật ngữ tiếng Hàn - tiếng Việt.

CẤU TRÚC TÀI LIỆU:

I. Tổng quan bài giảng
II. Mục tiêu học tập
III. Dàn ý và hệ thống nội dung
IV. Nội dung kiến thức chi tiết theo từng chủ đề
V. Khái niệm, định nghĩa và nguyên tắc trọng tâm
VI. Ví dụ và ứng dụng
VII. Bảng so sánh và phân biệt
VIII. Tổng kết kiến thức
IX. Câu hỏi ôn tập và đáp án
X. Bảng thuật ngữ Hàn - Việt
XI. Mốc thời gian nội dung video

QUY TẮC SONG NGỮ:

- Trình bày kiến thức bằng cả tiếng Hàn và tiếng Việt.
- Mỗi nội dung tiếng Hàn cần có phần tiếng Việt tương ứng.
- Dịch tự nhiên, chính xác, phù hợp ngữ cảnh học thuật.
- Giữ nguyên thuật ngữ tiếng Hàn quan trọng và giải thích bằng tiếng Việt.
- Không dịch máy móc hoặc lược bỏ ý quan trọng.

QUY TẮC ĐỘ CHÍNH XÁC:

- Bám sát nội dung thực tế trong video.
- Không tự bịa kiến thức, ví dụ hoặc lời giảng.
- Không tự tạo mốc thời gian thiếu căn cứ.
- Nếu nội dung không nghe hoặc nhìn rõ, ghi rõ chưa xác định.
- Phân biệt nội dung giảng viên trình bày với phần giải thích bổ sung.
- Không chỉ tóm tắt sơ lược; cần hệ thống hóa kiến thức đầy đủ.
- Nếu không thể phân tích hết video, phải thông báo rõ phạm vi
  nội dung đã phân tích và không được giả vờ đã xem hết.

Hãy trình bày khoa học, có tiêu đề, phân cấp rõ ràng,
dễ đọc và thuận tiện chuyển thành tài liệu Word hoặc PDF.
`;

    const aiResponse = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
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
                    fileUri
                  }
                }
              ]
            }
          ],
          generationConfig: {
            maxOutputTokens: 8192,
            temperature: 0.3
          }
        })
      }
    );

    const result = await aiResponse.json();

    if (!aiResponse.ok) {
      return NextResponse.json(
        {
          error: "Gemini chưa thể phân tích video.",
          detail: result
        },
        { status: aiResponse.status }
      );
    }

    const analysis = result.candidates?.[0]?.content?.parts
      ?.map((part: { text?: string }) => part.text || "")
      .join("\n");

    if (!analysis) {
      return NextResponse.json(
        {
          error: "AI không trả về nội dung phân tích.",
          detail: result
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      status: "completed",
      analysis,
      model: "gemini-3.8-flash"
    });

  } catch (error) {
    console.error("Video analysis error:", error);

    return NextResponse.json(
      {
        error: "Đã xảy ra lỗi khi phân tích video.",
        detail:
          error instanceof Error
            ? error.message
            : "Lỗi không xác định."
      },
      { status: 500 }
    );
  }
}
