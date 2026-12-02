
"use client";

import { useEffect, useRef, useState } from "react";

type Stage =
  | "idle"
  | "preparing"
  | "uploading"
  | "processing"
  | "analyzing"
  | "completed"
  | "error";

const wait = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDuration(seconds: number) {
  if (!Number.isFinite(seconds)) return "";
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);
  return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

async function readResponse(response: Response) {
  const text = await response.text();

  try {
    return JSON.parse(text);
  } catch {
    throw new Error("Máy chủ trả về dữ liệu không hợp lệ.");
  }
}

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState("");
  const [duration, setDuration] = useState(0);
  const [stage, setStage] = useState<Stage>("idle");
  const [message, setMessage] = useState("");
  const [progress, setProgress] = useState(0);
  const [analysis, setAnalysis] = useState("");
  const [error, setError] = useState("");
  const [inputMode, setInputMode] = useState<"upload" | "url">("upload");
  const [dragging, setDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!file) {
      setVideoUrl("");
      return;
    }

    const url = URL.createObjectURL(file);
    setVideoUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  const isWorking = [
    "preparing",
    "uploading",
    "processing",
    "analyzing"
  ].includes(stage);

  function chooseFile(selectedFile?: File) {
    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("video/")) {
      setError("Vui lòng chọn một tệp video hợp lệ.");
      return;
    }

    if (selectedFile.size > 2 * 1024 * 1024 * 1024) {
      setError("Video vượt quá giới hạn 2 GB.");
      return;
    }

    setFile(selectedFile);
    setDuration(0);
    setAnalysis("");
    setError("");
    setStage("idle");
    setProgress(0);
    setMessage("");
  }

  async function analyzeVideo() {
    if (!file || isWorking) return;

    setError("");
    setAnalysis("");
    setProgress(0);

    try {
      // BƯỚC 1: Yêu cầu Gemini tạo đường dẫn tải video
      setStage("preparing");
      setMessage("Đang chuẩn bị tải video lên Gemini...");

      const initResponse = await fetch("/api/video/upload-url", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          fileName: file.name,
          mimeType: file.type,
          fileSize: file.size
        })
      });

      const initData = await readResponse(initResponse);

      if (!initResponse.ok || !initData.uploadUrl) {
        throw new Error(
          initData.error || "Không thể chuẩn bị tải video."
        );
      }

      // BƯỚC 2: Tải trực tiếp video từ trình duyệt lên Gemini
      setStage("uploading");
      setMessage("Đang tải video lên Gemini...");
      setProgress(10);

      const uploadResponse = await fetch(initData.uploadUrl, {
        method: "POST",
        headers: {
          "X-Goog-Upload-Offset": "0",
          "X-Goog-Upload-Command": "upload, finalize"
        },
        body: file
      });

      const uploadData = await readResponse(uploadResponse);

      if (!uploadResponse.ok) {
        throw new Error(
          uploadData.error?.message ||
          uploadData.error ||
          "Tải video lên Gemini thất bại."
        );
      }

      const fileUri = uploadData.file?.uri;
      const mimeType = uploadData.file?.mimeType || file.type;

      if (!fileUri) {
        throw new Error("Gemini không trả về thông tin video.");
      }

      setProgress(55);

      // BƯỚC 3: Chờ Gemini xử lý video
      setStage("processing");
      setMessage("Gemini đang xử lý video. Vui lòng chờ...");

      let ready = false;

      for (let attempt = 0; attempt < 120; attempt++) {
        const statusResponse = await fetch("/api/video/status", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ fileUri })
        });

        const statusData = await readResponse(statusResponse);

        if (!statusResponse.ok) {
          throw new Error(
            statusData.error || "Không kiểm tra được trạng thái video."
          );
        }

        if (statusData.state === "ACTIVE") {
          ready = true;
          break;
        }

        if (statusData.state === "FAILED") {
          throw new Error("Gemini xử lý video thất bại.");
        }

        setProgress(Math.min(55 + Math.floor(attempt / 4), 80));
        await wait(5000);
      }

      if (!ready) {
        throw new Error(
          "Gemini xử lý video quá lâu. Bà hãy thử lại với video ngắn hơn nhé."
        );
      }

      // BƯỚC 4: Gửi video cho AI phân tích
      setStage("analyzing");
      setMessage("AI đang xem video và biên soạn tài liệu song ngữ...");
      setProgress(85);

      const analyzeResponse = await fetch("/api/video/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          fileUri,
          mimeType
        })
      });

      const analyzeData = await readResponse(analyzeResponse);

      if (!analyzeResponse.ok) {
        throw new Error(
          analyzeData.error || "AI chưa thể phân tích video."
        );
      }

      if (!analyzeData.analysis) {
        throw new Error("AI chưa trả về nội dung phân tích.");
      }

      setAnalysis(analyzeData.analysis);
      setStage("completed");
      setProgress(100);
      setMessage("Phân tích video hoàn tất!");

    } catch (err) {
      console.error(err);

      const message =
        err instanceof Error ? err.message : "Đã xảy ra lỗi.";

      setError(
        message.includes("Failed to fetch")
          ? "Không thể kết nối để tải video. Có thể trình duyệt đang chặn kết nối đến Gemini. Bà hãy thử lại hoặc dùng trình duyệt khác."
          : message
      );

      setStage("error");
      setMessage("Chưa thể hoàn thành phân tích.");
    }
  }

  function resetAll() {
    setFile(null);
    setDuration(0);
    setAnalysis("");
    setError("");
    setStage("idle");
    setProgress(0);
    setMessage("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  const statusColor =
    stage === "error"
      ? "#dc6464"
      : stage === "completed"
      ? "#38866c"
      : "#8068b5";

  return (
    <main style={styles.page}>
      <aside style={styles.sidebar}>
        <div style={styles.brand}>
          <div style={styles.logo}>L</div>
          <div>
            <div style={styles.brandName}>LAVENDER LEARN</div>
            <div style={styles.brandSub}>AI LEARNING STUDIO</div>
          </div>
        </div>

        <div style={styles.sideLabel}>WORKSPACE</div>
        <div style={styles.sideActive}>✦　Tạo tài liệu mới</div>
        <div style={styles.sideItem}>▤　Thư viện tài liệu</div>
        <div style={styles.sideItem}>◷　Lịch sử phân tích</div>

        <div style={styles.sideLabel}>HỆ THỐNG</div>
        <div style={styles.sideItem}>⚙　Cài đặt</div>

        <div style={styles.sidebarBottom}>
          <div style={styles.avatar}>L</div>
          <div>
            <div style={styles.profileName}>My Learning Space</div>
            <div style={styles.profileSub}>Personal workspace</div>
          </div>
        </div>
      </aside>

      <section style={styles.main}>
        <header style={styles.topbar}>
          <span style={styles.breadcrumb}>Workspace　/　Tạo tài liệu</span>
          <span style={styles.topTag}>✦ AI POWERED</span>
        </header>

        <div style={styles.content}>
          <div style={styles.hero}>
            <div style={styles.eyebrow}>YOUR AI LEARNING ASSISTANT</div>
            <h1 style={styles.heading}>
              Biến bài giảng thành
              <br />
              <span style={{ color: "#9278bd" }}>tài liệu học tập</span>
            </h1>
            <p style={styles.description}>
              Tải video bài giảng lên và để AI phân tích, hệ thống hóa
              kiến thức, biên soạn tài liệu song ngữ Hàn – Việt.
            </p>
          </div>

          <div style={styles.featureGrid}>
            <div style={styles.feature}>
              <div style={styles.featureIcon}>◉</div>
              <div style={styles.featureTitle}>Phân tích video</div>
              <div style={styles.featureText}>AI đọc nội dung bài giảng</div>
            </div>
            <div style={styles.feature}>
              <div style={styles.featureIcon}>▤</div>
              <div style={styles.featureTitle}>Hệ thống kiến thức</div>
              <div style={styles.featureText}>Sắp xếp theo từng chủ đề</div>
            </div>
            <div style={styles.feature}>
              <div style={styles.featureIcon}>文</div>
              <div style={styles.featureTitle}>Song ngữ Hàn – Việt</div>
              <div style={styles.featureText}>Biên soạn và đối chiếu</div>
            </div>
            <div style={styles.feature}>
              <div style={styles.featureIcon}>⇩</div>
              <div style={styles.featureTitle}>Xuất tài liệu</div>
              <div style={styles.featureText}>Chuẩn bị cho DOCX và PDF</div>
            </div>
          </div>

          <section style={styles.workspace}>
            <div style={styles.sectionHeading}>
              <div>
                <h2 style={styles.sectionTitle}>Tạo tài liệu mới</h2>
                <p style={styles.sectionSub}>
                  Bắt đầu bằng cách tải video bài giảng của bà lên.
                </p>
              </div>
              <span style={styles.stepTag}>STEP 01</span>
            </div>

            <div style={styles.tabs}>
              <button
                style={inputMode === "upload" ? styles.tabActive : styles.tab}
                onClick={() => setInputMode("upload")}
              >
                ↑　Tải video lên
              </button>
              <button
                style={inputMode === "url" ? styles.tabActive : styles.tab}
                onClick={() => setInputMode("url")}
              >
                ↗　Đường dẫn video
              </button>
            </div>

            {inputMode === "upload" ? (
              <div
                style={{
                  ...styles.dropzone,
                  borderColor: dragging ? "#9278bd" : "#dcd3eb",
                  background: dragging ? "#f4effb" : "#fcfbfe"
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  chooseFile(e.dataTransfer.files?.[0]);
                }}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  hidden
                  onChange={(e) => chooseFile(e.target.files?.[0])}
                />

                {!file ? (
                  <>
                    <div style={styles.uploadIcon}>↑</div>
                    <h3 style={styles.dropTitle}>
                      Kéo thả video vào đây
                    </h3>
                    <p style={styles.dropText}>
                      hoặc chọn video từ thiết bị của bà
                    </p>
                    <button
                      style={styles.chooseButton}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      Chọn video
                    </button>
                    <p style={styles.note}>
                      Hỗ trợ các định dạng video phổ biến · Giới hạn ứng dụng 2 GB
                    </p>
                  </>
                ) : (
                  <div style={styles.fileBox}>
                    <div style={styles.videoIcon}>▶</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={styles.fileName}>{file.name}</div>
                      <div style={styles.fileInfo}>
                        {formatSize(file.size)}
                        {duration > 0
                          ? ` · ${formatDuration(duration)}`
                          : ""}
                      </div>
                    </div>
                    <button
                      style={styles.removeButton}
                      onClick={resetAll}
                      disabled={isWorking}
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div style={styles.urlBox}>
                <p style={styles.dropText}>
                  Tính năng nhập đường dẫn video sẽ được bổ sung ở phiên bản
                  tiếp theo. Hiện tại bà hãy sử dụng chức năng tải video lên nhé.
                </p>
              </div>
            )}

            {videoUrl && (
              <div style={styles.preview}>
                <div style={styles.previewTitle}>XEM TRƯỚC VIDEO</div>
                <video
                  src={videoUrl}
                  controls
                  playsInline
                  style={styles.video}
                  onLoadedMetadata={(e) =>
                    setDuration(e.currentTarget.duration)
                  }
                />
              </div>
            )}

            {file && (
              <div style={styles.actionArea}>
                <button
                  style={{
                    ...styles.analyzeButton,
                    opacity: isWorking ? 0.65 : 1
                  }}
                  onClick={analyzeVideo}
                  disabled={isWorking}
                >
                  {isWorking ? "Đang xử lý..." : "✦　Phân tích bằng AI"}
                </button>
                <p style={styles.actionNote}>
                  Video sẽ được gửi đến Gemini để phân tích nội dung.
                </p>
              </div>
            )}

            {isWorking && (
              <div style={styles.statusBox}>
                <div style={styles.statusHeader}>
                  <span style={{ color: statusColor }}>✦　{message}</span>
                  <span>{progress}%</span>
                </div>
                <div style={styles.progressTrack}>
                  <div
                    style={{
                      ...styles.progressFill,
                      width: `${progress}%`
                    }}
                  />
                </div>
                <p style={styles.statusHint}>
                  Vui lòng giữ trang web mở trong khi xử lý.
                </p>
              </div>
            )}

            {stage === "error" && (
              <div style={styles.errorBox}>
                <strong>Chưa hoàn thành</strong>
                <p>{error}</p>
                <button
                  style={styles.retryButton}
                  onClick={analyzeVideo}
                >
                  Thử phân tích lại
                </button>
              </div>
            )}

            {stage === "completed" && (
              <div style={styles.successBox}>
                <strong>✓　Phân tích hoàn tất</strong>
                <p>{message}</p>
              </div>
            )}
          </section>

          {analysis && (
            <section style={styles.resultSection}>
              <div style={styles.resultHeader}>
                <div>
                  <div style={styles.eyebrow}>AI GENERATED CONTENT</div>
                  <h2 style={styles.sectionTitle}>
                    Tài liệu phân tích bài giảng
                  </h2>
                </div>
                <button
                  style={styles.copyButton}
                  onClick={() =>
                    navigator.clipboard.writeText(analysis)
                  }
                >
                  Sao chép nội dung
                </button>
              </div>
              <div style={styles.analysisContent}>{analysis}</div>
              <p style={styles.resultNote}>
                Đây là bản nội dung AI tạo ra. Bà nên kiểm tra lại thuật ngữ,
                bản dịch và mốc thời gian trước khi sử dụng.
              </p>
            </section>
          )}

          <footer style={styles.footer}>
            LAVENDER LEARN · AI LEARNING STUDIO
          </footer>
        </div>
      </section>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    display: "flex",
    background: "#faf9fc",
    color: "#393344",
    fontFamily: "Arial, sans-serif"
  },
  sidebar: {
    width: 245,
    flexShrink: 0,
    background: "#fff",
    borderRight: "1px solid #eeeaf3",
    padding: "28px 18px",
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh"
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 11,
    padding: "0 8px",
    marginBottom: 52
  },
  logo: {
    width: 38,
    height: 38,
    borderRadius: 12,
    background: "#9278bd",
    color: "#fff",
    display: "grid",
    placeItems: "center",
    fontSize: 22,
    fontWeight: 700
  },
  brandName: {
    fontSize: 13,
    fontWeight: 800,
    letterSpacing: 1.1
  },
  brandSub: {
    fontSize: 9,
    color: "#9b91a8",
    letterSpacing: 1.5,
    marginTop: 4
  },
  sideLabel: {
    fontSize: 10,
    color: "#aaa1b4",
    letterSpacing: 1.4,
    padding: "0 10px",
    marginBottom: 13,
    marginTop: 12
  },
  sideActive: {
    background: "#f1edf8",
    color: "#785eaa",
    borderRadius: 9,
    padding: "13px 11px",
    fontSize: 13,
    fontWeight: 700,
    marginBottom: 7
  },
  sideItem: {
    padding: "13px 11px",
    color: "#777080",
    fontSize: 13,
    marginBottom: 5
  },
  sidebarBottom: {
    marginTop: "auto",
    borderTop: "1px solid #eeeaf3",
    paddingTop: 20,
    display: "flex",
    gap: 10,
    alignItems: "center"
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: "50%",
    background: "#e9e1f4",
    color: "#8068b5",
    display: "grid",
    placeItems: "center",
    fontWeight: 700
  },
  profileName: { fontSize: 12, fontWeight: 700 },
  profileSub: { fontSize: 10, color: "#a49baa", marginTop: 4 },
  main: { flex: 1, minWidth: 0 },
  topbar: {
    height: 66,
    background: "#fff",
    borderBottom: "1px solid #eeeaf3",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 5%"
  },
  breadcrumb: { fontSize: 12, color: "#91889a" },
  topTag: {
    fontSize: 10,
    color: "#8068b5",
    background: "#f3eff9",
    padding: "8px 12px",
    borderRadius: 20,
    letterSpacing: 1
  },
  content: {
    maxWidth: 1050,
    margin: "0 auto",
    padding: "48px 5% 30px"
  },
  hero: { marginBottom: 32 },
  eyebrow: {
    color: "#9278bd",
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: 700,
    marginBottom: 13
  },
  heading: {
    fontSize: "clamp(30px, 4vw, 44px)",
    lineHeight: 1.2,
    letterSpacing: -1.5,
    margin: 0,
    fontWeight: 750
  },
  description: {
    color: "#827a8b",
    fontSize: 14,
    lineHeight: 1.8,
    maxWidth: 580,
    marginTop: 17
  },
  featureGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
    gap: 12,
    marginBottom: 32
  },
  feature: {
    background: "#fff",
    border: "1px solid #eeeaf3",
    borderRadius: 12,
    padding: 17
  },
  featureIcon: { color: "#9278bd", fontSize: 21, marginBottom: 12 },
  featureTitle: { fontSize: 12, fontWeight: 700 },
  featureText: { fontSize: 11, color: "#99909f", marginTop: 6 },
  workspace: {
    background: "#fff",
    border: "1px solid #eeeaf3",
    borderRadius: 16,
    padding: "25px",
    boxShadow: "0 8px 30px rgba(55, 40, 75, 0.03)"
  },
  sectionHeading: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12
  },
  sectionTitle: { fontSize: 19, margin: 0, fontWeight: 750 },
  sectionSub: { fontSize: 12, color: "#99909f", marginTop: 8 },
  stepTag: {
    color: "#9278bd",
    background: "#f4f0f9",
    borderRadius: 6,
    padding: "7px 10px",
    fontSize: 10,
    letterSpacing: 1
  },
  tabs: {
    display: "flex",
    gap: 22,
    borderBottom: "1px solid #eeeaf3",
    marginTop: 25
  },
  tab: {
    background: "none",
    border: "none",
    padding: "13px 3px",
    color: "#99909f",
    cursor: "pointer",
    fontSize: 12
  },
  tabActive: {
    background: "none",
    border: "none",
    borderBottom: "2px solid #9278bd",
    padding: "13px 3px",
    color: "#8068b5",
    cursor: "pointer",
    fontSize: 12,
    fontWeight: 700
  },
  dropzone: {
    border: "1.5px dashed #dcd3eb",
    borderRadius: 12,
    minHeight: 230,
    marginTop: 22,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: 22,
    textAlign: "center"
  },
  uploadIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    background: "#f0ebf8",
    color: "#9278bd",
    display: "grid",
    placeItems: "center",
    fontSize: 25,
    marginBottom: 14
  },
  dropTitle: { fontSize: 15, margin: 0 },
  dropText: { fontSize: 12, color: "#99909f", marginTop: 9 },
  chooseButton: {
    border: "1px solid #9278bd",
    background: "#fff",
    color: "#8068b5",
    borderRadius: 8,
    padding: "10px 22px",
    marginTop: 12,
    cursor: "pointer",
    fontWeight: 700
  },
  note: { fontSize: 10, color: "#aaa1b4", marginTop: 16 },
  fileBox: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: 14,
    textAlign: "left"
  },
  videoIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    background: "#f0ebf8",
    color: "#9278bd",
    display: "grid",
    placeItems: "center"
  },
  fileName: {
    fontSize: 13,
    fontWeight: 700,
    overflowWrap: "anywhere"
  },
  fileInfo: { fontSize: 11, color: "#99909f", marginTop: 7 },
  removeButton: {
    border: "none",
    background: "#f6f3f8",
    borderRadius: 8,
    padding: 10,
    color: "#8c8297",
    cursor: "pointer"
  },
  preview: { marginTop: 25 },
  previewTitle: {
    fontSize: 10,
    letterSpacing: 1.4,
    color: "#99909f",
    marginBottom: 10
  },
  video: {
    width: "100%",
    maxHeight: 390,
    background: "#17151b",
    borderRadius: 10
  },
  urlBox: {
    marginTop: 22,
    padding: 25,
    background: "#faf9fc",
    borderRadius: 10
  },
  actionArea: { textAlign: "center", marginTop: 25 },
  analyzeButton: {
    background: "#8068b5",
    color: "#fff",
    border: "none",
    borderRadius: 9,
    padding: "14px 28px",
    fontSize: 13,
    fontWeight: 700,
    cursor: "pointer"
  },
  actionNote: { color: "#aaa1b4", fontSize: 10, marginTop: 10 },
  statusBox: {
    marginTop: 22,
    padding: 18,
    background: "#faf8fd",
    borderRadius: 10
  },
  statusHeader: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 12,
    fontWeight: 700
  },
  progressTrack: {
    height: 7,
    background: "#e9e3f0",
    borderRadius: 10,
    marginTop: 14,
    overflow: "hidden"
  },
  progressFill: {
    height: "100%",
    background: "#9278bd",
    borderRadius: 10,
    transition: "width 0.4s"
  },
  statusHint: { fontSize: 10, color: "#aaa1b4", marginBottom: 0 },
  errorBox: {
    marginTop: 20,
    padding: 17,
    background: "#fff5f4",
    border: "1px solid #f2d8d5",
    borderRadius: 10,
    color: "#b34f4f",
    fontSize: 12
  },
  retryButton: {
    background: "#fff",
    color: "#b34f4f",
    border: "1px solid #e8b9b4",
    borderRadius: 7,
    padding: "8px 14px",
    cursor: "pointer"
  },
  successBox: {
    marginTop: 20,
    padding: 17,
    background: "#f1f8f4",
    border: "1px solid #d5e9dc",
    borderRadius: 10,
    color: "#38866c",
    fontSize: 12
  },
  resultSection: {
    background: "#fff",
    border: "1px solid #eeeaf3",
    borderRadius: 16,
    padding: 25,
    marginTop: 25
  },
  resultHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    flexWrap: "wrap"
  },
  copyButton: {
    border: "1px solid #dcd3eb",
    background: "#fff",
    color: "#8068b5",
    borderRadius: 8,
    padding: "9px 13px",
    cursor: "pointer",
    fontSize: 11
  },
  analysisContent: {
    whiteSpace: "pre-wrap",
    overflowWrap: "anywhere",
    fontSize: 13,
    lineHeight: 1.85,
    color: "#514a59",
    marginTop: 22
  },
  resultNote: {
    borderTop: "1px solid #eeeaf3",
    paddingTop: 15,
    color: "#99909f",
    fontSize: 11,
    lineHeight: 1.6
  },
  footer: {
    textAlign: "center",
    color: "#b2aabb",
    fontSize: 9,
    letterSpacing: 1.5,
    padding: "35px 0 10px"
  }
};
