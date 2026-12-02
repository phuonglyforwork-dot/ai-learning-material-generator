
"use client";

import { useRef, useState } from "react";
import {
  UploadCloud,
  Video,
  FileVideo,
  Trash2,
  Play,
  Clock,
  HardDrive,
  Sparkles,
  BookOpen,
  History,
  Settings,
  LayoutDashboard,
  Search,
  Bell,
  Languages,
  FileText,
  GraduationCap,
  Menu,
  X,
  CheckCircle2,
} from "lucide-react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState("");
  const [activeTab, setActiveTab] = useState("upload");
  const [activeMenu, setActiveMenu] = useState("Tổng quan");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [duration, setDuration] = useState<number | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (selectedFile?: File) => {
    if (!selectedFile) return;

    setError("");

    if (!selectedFile.type.startsWith("video/")) {
      setError("Vui lòng chọn một tệp video hợp lệ.");
      return;
    }

    if (selectedFile.size > 2 * 1024 * 1024 * 1024) {
      setError("Video vượt quá giới hạn thử nghiệm 2 GB.");
      return;
    }

    setFile(selectedFile);
    setVideoUrl(URL.createObjectURL(selectedFile));
  };

  const removeFile = () => {
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    setFile(null);
    setVideoUrl("");
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return (bytes / 1024).toFixed(1) + " KB";
    }
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };
const formatDuration = (seconds: number) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hours > 0) {
    return `${hours} giờ ${minutes} phút ${secs} giây`;
  }

  return `${minutes} phút ${secs} giây`;
};
  const menuItems = [
    { name: "Tổng quan", icon: LayoutDashboard },
    { name: "Không gian làm việc", icon: Video },
    { name: "Thư viện tài liệu", icon: BookOpen },
    { name: "Lịch sử", icon: History },
    { name: "Cài đặt", icon: Settings },
  ];

  return (
    <main className="app">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap');

        * { box-sizing: border-box; }
        body {
          margin: 0;
          font-family: 'Be Vietnam Pro', sans-serif;
          background: #f8f7fc;
          color: #29243b;
        }
        button { font-family: inherit; cursor: pointer; }
        .app { min-height: 100vh; display: flex; }
        .sidebar {
          width: 250px; background: #fff; border-right: 1px solid #eeeaf5;
          padding: 28px 18px; display: flex; flex-direction: column;
          flex-shrink: 0;
        }
        .brand { display:flex; align-items:center; gap:12px; padding:0 10px; margin-bottom:42px; }
        .brand-icon {
          width:42px;height:42px;border-radius:14px;
          background:linear-gradient(135deg,#9b7be8,#7151c8);
          color:white;display:grid;place-items:center;
        }
        .brand-name { font-size:16px;font-weight:800;letter-spacing:.3px; }
        .brand-sub { font-size:10px;color:#9991aa;margin-top:3px; }
        .nav-label { font-size:10px;font-weight:700;color:#aaa2b7;letter-spacing:1.3px;padding:0 12px;margin-bottom:12px; }
        .nav-item {
          display:flex;align-items:center;gap:12px;padding:12px;
          border-radius:11px;color:#827b91;font-size:12px;font-weight:600;
          margin-bottom:5px;text-decoration:none;border:0;background:transparent;width:100%;text-align:left;
        }
        .nav-item.active { background:#f1ecfc;color:#795ac9; }
        .nav-item:hover { background:#f7f4fc; }
        .sidebar-bottom { margin-top:auto;background:#f7f4fc;padding:16px;border-radius:14px; }
        .sidebar-bottom p { font-size:11px;line-height:1.7;color:#777086;margin:8px 0 0; }
        .main { flex:1;min-width:0;padding:28px 38px 40px; }
        .topbar { display:flex;align-items:center;justify-content:space-between;margin-bottom:30px; }
        .breadcrumb { font-size:12px;color:#a49db1; }
        .top-actions { display:flex;align-items:center;gap:12px; }
        .search-box { display:flex;align-items:center;gap:8px;background:white;border:1px solid #eeeaf5;border-radius:10px;padding:10px 13px;color:#aaa2b7;font-size:11px; }
        .icon-btn { width:38px;height:38px;border:1px solid #eeeaf5;background:white;border-radius:11px;color:#827b91;display:grid;place-items:center; }
        .welcome {
          background:linear-gradient(115deg,#eee8fc,#f7f3ff);
          border:1px solid #e9e0fb;border-radius:20px;padding:28px 32px;
          display:flex;align-items:center;justify-content:space-between;margin-bottom:25px;
        }
        .welcome h1 { font-size:23px;margin:0 0 9px;color:#443365; }
        .welcome p { font-size:12px;color:#817593;margin:0;line-height:1.8; }
        .welcome-art { width:100px;height:100px;border-radius:28px;background:#fff9;display:grid;place-items:center;color:#9375d7; }
        .section-title { font-size:15px;font-weight:700;margin:0 0 6px; }
        .section-desc { font-size:11px;color:#9991a7;margin:0 0 18px; }
        .workspace { background:white;border:1px solid #eeeaf5;border-radius:18px;padding:25px;margin-bottom:25px; }
        .tabs { display:flex;gap:8px;border-bottom:1px solid #f0edf5;margin-bottom:22px; }
        .tab { padding:11px 15px;border:0;background:transparent;color:#9991a7;font-size:11px;font-weight:600;border-bottom:2px solid transparent; }
        .tab.active { color:#795ac9;border-bottom-color:#795ac9; }
        .upload-area {
          border:1.5px dashed #cfc1ec;background:#fbfaff;border-radius:15px;
          padding:32px 20px;text-align:center;transition:.2s;
        }
        .upload-area:hover { border-color:#9576d8;background:#f7f3ff; }
        .upload-icon { width:55px;height:55px;border-radius:17px;background:#eee8fc;color:#8969d2;display:grid;place-items:center;margin:0 auto 14px; }
        .upload-area h3 { font-size:14px;margin:0 0 8px; }
        .upload-area p { font-size:11px;color:#9991a7;margin:0 0 18px; }
        .primary-btn { border:0;background:#8263cb;color:white;border-radius:10px;padding:12px 19px;font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:8px; }
        .primary-btn:hover { background:#704fbd; }
        .primary-btn:disabled { opacity:.45;cursor:not-allowed; }
        .secondary-btn { border:1px solid #e8e1f2;background:white;color:#7d6b9e;border-radius:9px;padding:9px 13px;font-size:10px;font-weight:600; }
        .file-card { border:1px solid #e9e3f3;background:#fcfbfe;border-radius:13px;padding:15px;display:flex;align-items:center;gap:13px;margin-top:18px; }
        .file-icon { width:42px;height:42px;border-radius:12px;background:#eee8fc;color:#8969d2;display:grid;place-items:center;flex-shrink:0; }
        .file-info { flex:1;min-width:0; }
        .file-name { font-size:11px;font-weight:700;overflow-wrap:anywhere; }
        .file-meta { display:flex;gap:13px;margin-top:7px;font-size:10px;color:#9991a7;flex-wrap:wrap; }
        .video-preview { margin-top:20px;background:#171421;border-radius:14px;overflow:hidden; }
        .video-preview video { width:100%;max-height:440px;display:block;background:#171421; }
        .preview-label { color:white;font-size:10px;padding:11px 14px;background:#242031;display:flex;align-items:center;gap:7px; }
        .error { background:#fff0f0;color:#c34c4c;border:1px solid #f4d4d4;padding:12px;border-radius:9px;font-size:11px;margin-top:14px; }
        .success-note { display:flex;gap:8px;align-items:center;color:#5c9b79;font-size:10px;margin-top:15px; }
        .url-input { width:100%;border:1px solid #e9e3f3;border-radius:10px;padding:13px;font-family:inherit;font-size:11px;outline:none;margin-bottom:14px; }
        .url-input:focus { border-color:#9b80d9; }
        .feature-grid { display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-bottom:25px; }
        .feature { background:white;border:1px solid #eeeaf5;border-radius:15px;padding:17px; }
        .feature-icon { width:37px;height:37px;border-radius:11px;background:#f1ecfc;color:#8969d2;display:grid;place-items:center;margin-bottom:13px; }
        .feature h3 { font-size:11px;margin:0 0 6px; }
        .feature p { font-size:10px;line-height:1.7;color:#9991a7;margin:0; }
        .bottom-grid { display:grid;grid-template-columns:1.3fr 1fr;gap:15px; }
        .bottom-card { background:white;border:1px solid #eeeaf5;border-radius:15px;padding:20px; }
        .empty { text-align:center;padding:24px 10px;color:#aaa2b7;font-size:10px; }
        .empty-icon { margin-bottom:10px;color:#b4a5d5; }
        .footer { color:#aaa2b7;font-size:10px;text-align:center;margin-top:35px; }
        .mobile-toggle { display:none; }
        @media(max-width:1000px) {
          .feature-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
          .main { padding:24px; }
        }
        @media(max-width:700px) {
          .sidebar { display:none; }
          .main { padding:18px 14px 30px; }
          .welcome { padding:22px; }
          .welcome h1 { font-size:19px; }
          .welcome-art { width:65px;height:65px; }
          .feature-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
          .bottom-grid { grid-template-columns:1fr; }
          .search-box { display:none; }
          .mobile-toggle { display:grid; }
          .workspace { padding:17px; }
        }
      `}</style>

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><GraduationCap size={23} /></div>
          <div>
            <div className="brand-name">LAVENDER LEARN</div>
            <div className="brand-sub">AI LEARNING STUDIO</div>
          </div>
        </div>

        <div className="nav-label">MENU CHÍNH</div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              className={`nav-item ${activeMenu === item.name ? "active" : ""}`}
              onClick={() => setActiveMenu(item.name)}
            >
              <Icon size={17} />
              {item.name}
            </button>
          );
        })}

        <div className="sidebar-bottom">
          <Sparkles size={18} color="#8969d2" />
          <p><b>Học tập thông minh hơn</b><br />Biến bài giảng thành tài liệu học tập song ngữ với AI.</p>
        </div>
      </aside>

      <section className="main">
        <header className="topbar">
          <div className="breadcrumb">
            Không gian học tập / <b style={{ color: "#795ac9" }}>{activeMenu}</b>
          </div>
          <div className="top-actions">
            <div className="search-box"><Search size={14} /> Tìm kiếm...</div>
            <button className="icon-btn"><Bell size={16} /></button>
            <button className="icon-btn mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)}>
              {mobileMenu ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </header>

        <div className="welcome">
          <div>
            <div style={{ fontSize: 10, color: "#8c70c7", fontWeight: 700, marginBottom: 10 }}>
              YOUR PERSONAL LEARNING ASSISTANT
            </div>
            <h1>Chào mừng đến với Lavender Learn!</h1>
            <p>Biến video bài giảng thành tài liệu học tập song ngữ Hàn – Việt.<br />
              Học tập có hệ thống, ghi nhớ hiệu quả và chủ động hơn mỗi ngày.</p>
          </div>
          <div className="welcome-art"><GraduationCap size={48} /></div>
        </div>

        <h2 className="section-title">Không gian làm việc</h2>
        <p className="section-desc">Bắt đầu bằng cách tải video bài giảng hoặc nhập đường dẫn video.</p>

        <section className="workspace">
          <div className="tabs">
            <button className={`tab ${activeTab === "upload" ? "active" : ""}`} onClick={() => setActiveTab("upload")}>
              <UploadCloud size={14} style={{ verticalAlign: "middle", marginRight: 6 }} />
              Tải video lên
            </button>
            <button className={`tab ${activeTab === "url" ? "active" : ""}`} onClick={() => setActiveTab("url")}>
              <Languages size={14} style={{ verticalAlign: "middle", marginRight: 6 }} />
              Đường dẫn video
            </button>
          </div>

          {activeTab === "upload" ? (
            <>
              <div
                className="upload-area"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  handleFile(e.dataTransfer.files?.[0]);
                }}
              >
                <div className="upload-icon"><UploadCloud size={27} /></div>
                <h3>Kéo thả video vào đây</h3>
                <p>Hoặc chọn video từ thiết bị của bạn để bắt đầu.</p>
                <button className="primary-btn" onClick={() => inputRef.current?.click()}>
                  <FileVideo size={15} /> Chọn video
                </button>
                <input
                  ref={inputRef}
                  type="file"
                  accept="video/*"
                  hidden
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
                <p style={{ marginTop: 15, marginBottom: 0 }}>Hỗ trợ video phổ biến như MP4, MOV, WEBM. Giới hạn thử nghiệm 2 GB.</p>
              </div>

              {error && <div className="error">{error}</div>}

              {file && (
                <>
                  <div className="file-card">
                    <div className="file-icon"><Video size={21} /></div>
                    <div className="file-info">
                      <div className="file-name">{file.name}</div>
                      <div className="file-meta">
                        <span><HardDrive size={11} style={{ verticalAlign: "middle" }} /> {formatSize(file.size)}</span>
                        <span><FileVideo size={11} style={{ verticalAlign: "middle" }} /> {file.type || "Video"}</span>
                      </div>
                    </div>
                    <button className="secondary-btn" onClick={removeFile}>
                      <Trash2 size={13} /> Xóa
                    </button>
                  </div>

                  <div className="video-preview">
                    <div className="preview-label"><Play size={13} /> XEM TRƯỚC VIDEO</div>
                    <video src={videoUrl} controls playsInline />
                  </div>

                  <div className="success-note">
                    <CheckCircle2 size={15} />
                    Video đã được mở thành công trên trình duyệt. Tệp chưa được tải lên máy chủ.
                  </div>

                  <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20 }}>
                    <button className="primary-btn" disabled>
                      <Sparkles size={15} /> Phân tích bài giảng bằng AI
                    </button>
                  </div>
                  <p style={{ color: "#aaa2b7", fontSize: 10, textAlign: "right", marginTop: 9 }}>
                    Chức năng phân tích AI sẽ được phát triển ở bước tiếp theo.
                  </p>
                </>
              )}
            </>
          ) : (
            <div style={{ padding: "20px 0" }}>
              <h3 style={{ fontSize: 13, marginTop: 0 }}>Nhập đường dẫn video</h3>
              <p style={{ color: "#9991a7", fontSize: 11, lineHeight: 1.7 }}>
                Nhập đường dẫn trực tiếp đến tệp video mà bạn có quyền sử dụng. Một số nền tảng có thể không hỗ trợ do yêu cầu đăng nhập hoặc giới hạn truy cập.
              </p>
              <input className="url-input" placeholder="https://example.com/lecture.mp4" />
              <button className="primary-btn" disabled><Sparkles size={15} /> Kiểm tra đường dẫn</button>
              <p style={{ fontSize: 10, color: "#aaa2b7", marginTop: 12 }}>Chức năng kiểm tra đường dẫn sẽ được phát triển ở bước tiếp theo.</p>
            </div>
          )}
        </section>

        <h2 className="section-title">Quy trình học tập</h2>
        <p className="section-desc">Các công cụ hỗ trợ biến bài giảng thành hệ thống kiến thức hoàn chỉnh.</p>

        <div className="feature-grid">
          <div className="feature">
            <div className="feature-icon"><Video size={19} /></div>
            <h3>Phân tích video</h3>
            <p>Trích xuất nội dung và mốc thời gian từ bài giảng.</p>
          </div>
          <div className="feature">
            <div className="feature-icon"><BookOpen size={19} /></div>
            <h3>Hệ thống kiến thức</h3>
            <p>Tổ chức nội dung theo chủ đề và cấu trúc logic.</p>
          </div>
          <div className="feature">
            <div className="feature-icon"><Languages size={19} /></div>
            <h3>Tài liệu song ngữ</h3>
            <p>Trình bày kiến thức bằng tiếng Hàn và tiếng Việt.</p>
          </div>
          <div className="feature">
            <div className="feature-icon"><FileText size={19} /></div>
            <h3>Xuất tài liệu</h3>
            <p>Chuẩn bị tài liệu để xuất Word và PDF.</p>
          </div>
        </div>

        <div className="bottom-grid">
          <div className="bottom-card">
            <h3 style={{ fontSize: 12, margin: 0 }}>Thư viện tài liệu</h3>
            <div className="empty">
              <BookOpen className="empty-icon" size={27} />
              <div>Chưa có tài liệu nào được tạo.</div>
            </div>
          </div>
          <div className="bottom-card">
            <h3 style={{ fontSize: 12, margin: 0 }}>Hoạt động gần đây</h3>
            <div className="empty">
              <Clock className="empty-icon" size={27} />
              <div>Lịch sử hoạt động sẽ hiển thị tại đây.</div>
            </div>
          </div>
        </div>

        <footer className="footer">LAVENDER LEARN · AI LEARNING STUDIO · 2026</footer>
      </section>
    </main>
  );
}
