
"use client";

import { useRef, useState } from "react";
import {
  UploadCloud,
  Video,
  FileVideo,
  Trash2,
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
  Link as LinkIcon,
  FolderOpen,
  Play,
  AlertCircle,
} from "lucide-react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState("");
  const [activeTab, setActiveTab] = useState("upload");
  const [activeMenu, setActiveMenu] = useState("Tổng quan");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [error, setError] = useState("");
  const [duration, setDuration] = useState<number | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (selectedFile?: File) => {
    if (!selectedFile) return;

    setError("");
    setDuration(null);

    if (!selectedFile.type.startsWith("video/")) {
      setError("Vui lòng chọn một tệp video hợp lệ.");
      return;
    }

    if (selectedFile.size > 2 * 1024 * 1024 * 1024) {
      setError("Video vượt quá giới hạn 2 GB của giao diện hiện tại.");
      return;
    }

    setFile(selectedFile);
  };

  const removeFile = () => {
    setFile(null);
    setVideoUrl("");
    setDuration(null);
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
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
    { name: "Thư viện tài liệu", icon: BookOpen },
    { name: "Lịch sử", icon: History },
    { name: "Cài đặt", icon: Settings },
  ];

  return (
    <main className="app">
      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, Helvetica, sans-serif;
          background: #f8f7fc;
          color: #29243a;
        }

        button,
        input {
          font: inherit;
        }

        button {
          cursor: pointer;
        }

        .app {
          min-height: 100vh;
          display: flex;
        }

        .sidebar {
          width: 250px;
          background: white;
          border-right: 1px solid #eeeaf5;
          padding: 28px 18px;
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 11px;
          margin: 0 8px 42px;
        }

        .brand-icon {
          width: 42px;
          height: 42px;
          background: linear-gradient(135deg, #a78bfa, #8062d9);
          color: white;
          border-radius: 13px;
          display: grid;
          place-items: center;
        }

        .brand-name {
          font-size: 17px;
          font-weight: 800;
          letter-spacing: 1px;
          color: #514078;
        }

        .brand-sub {
          font-size: 11px;
          color: #a29ab1;
          margin-top: 4px;
        }

        .nav-label {
          font-size: 10px;
          font-weight: 700;
          color: #aaa3b7;
          letter-spacing: 1.5px;
          padding: 0 12px;
          margin-bottom: 12px;
        }

        .nav-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          border: none;
          background: transparent;
          color: #817a91;
          padding: 13px 14px;
          border-radius: 11px;
          text-align: left;
          margin-bottom: 5px;
          font-size: 13px;
        }

        .nav-item:hover,
        .nav-item.active {
          background: #f1edfc;
          color: #8062d9;
          font-weight: 700;
        }

        .sidebar-bottom {
          margin-top: auto;
          background: #f7f4ff;
          border-radius: 14px;
          padding: 17px;
        }

        .sidebar-bottom p {
          font-size: 12px;
          color: #777087;
          line-height: 1.6;
        }

        .main {
          flex: 1;
          min-width: 0;
        }

        .topbar {
          height: 76px;
          background: white;
          border-bottom: 1px solid #eeeaf5;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 38px;
        }

        .topbar-left {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #777087;
          font-size: 13px;
        }

        .topbar-right {
          display: flex;
          align-items: center;
          gap: 20px;
          color: #898296;
        }

        .content {
          max-width: 1250px;
          margin: auto;
          padding: 35px 38px 60px;
        }

        .welcome {
          background: linear-gradient(115deg, #eee8ff, #f8f5ff);
          border: 1px solid #e8e0fb;
          border-radius: 20px;
          padding: 32px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
        }

        .welcome h1 {
          font-size: 25px;
          margin: 0 0 12px;
          color: #463568;
        }

        .welcome p {
          color: #817494;
          font-size: 13px;
          line-height: 1.7;
          margin: 0;
          max-width: 560px;
        }

        .welcome-icon {
          width: 90px;
          height: 90px;
          border-radius: 25px;
          background: #e2d8ff;
          color: #8062d9;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .section-title {
          font-size: 17px;
          font-weight: 750;
          margin: 0 0 17px;
          color: #393047;
        }

        .features {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin-bottom: 32px;
        }

        .feature {
          background: white;
          border: 1px solid #eeeaf5;
          border-radius: 15px;
          padding: 19px;
        }

        .feature-icon {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border-radius: 11px;
          background: #f0ebff;
          color: #8062d9;
          margin-bottom: 13px;
        }

        .feature h3 {
          font-size: 13px;
          margin: 0 0 7px;
        }

        .feature p {
          font-size: 11px;
          line-height: 1.6;
          color: #9991a6;
          margin: 0;
        }

        .workspace {
          background: white;
          border: 1px solid #eeeaf5;
          border-radius: 18px;
          padding: 25px;
          margin-bottom: 28px;
        }

        .workspace-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          gap: 12px;
        }

        .workspace-header p {
          color: #9991a6;
          font-size: 12px;
          margin: 6px 0 0;
        }

        .tabs {
          display: flex;
          gap: 8px;
          margin-bottom: 20px;
        }

        .tab {
          padding: 10px 17px;
          border-radius: 9px;
          border: 1px solid #eeeaf5;
          background: white;
          color: #898296;
          font-size: 12px;
        }

        .tab.active {
          background: #f0ebff;
          color: #8062d9;
          border-color: #e3d9ff;
          font-weight: 700;
        }

        .upload-area {
          border: 1.5px dashed #cfc3ed;
          background: #fbfaff;
          border-radius: 15px;
          padding: 35px 20px;
          text-align: center;
          transition: 0.2s;
        }

        .upload-area:hover {
          border-color: #9275df;
          background: #f8f5ff;
        }

        .upload-icon {
          width: 58px;
          height: 58px;
          display: grid;
          place-items: center;
          border-radius: 17px;
          margin: 0 auto 15px;
          background: #eee8ff;
          color: #8062d9;
        }

        .upload-area h3 {
          font-size: 15px;
          margin: 0 0 8px;
        }

        .upload-area p {
          font-size: 12px;
          color: #9991a6;
          margin: 0 0 18px;
        }

        .primary-btn {
          border: none;
          border-radius: 10px;
          padding: 12px 19px;
          background: #8062d9;
          color: white;
          font-weight: 700;
          font-size: 12px;
        }

        .primary-btn:hover {
          background: #6d50c2;
        }

        .primary-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        .secondary-btn {
          border: 1px solid #e9e4f2;
          background: white;
          color: #777087;
          border-radius: 9px;
          padding: 9px 13px;
          font-size: 11px;
        }

        .file-card {
          border: 1px solid #e9e3f5;
          border-radius: 13px;
          padding: 16px;
          background: #fcfbff;
          margin-top: 18px;
        }

        .file-info {
          display: flex;
          align-items: center;
          gap: 13px;
          min-width: 0;
        }

        .file-icon {
          width: 43px;
          height: 43px;
          background: #eee8ff;
          color: #8062d9;
          border-radius: 11px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .file-name {
          font-size: 12px;
          font-weight: 700;
          overflow-wrap: anywhere;
        }

        .file-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
          font-size: 10px;
          color: #9991a6;
          margin-top: 7px;
        }

        .file-meta span {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .remove-btn {
          border: none;
          background: #fff0f0;
          color: #d46a6a;
          width: 34px;
          height: 34px;
          border-radius: 9px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .video-preview {
          margin-top: 17px;
          overflow: hidden;
          border-radius: 12px;
          background: #171421;
        }

        .video-preview video {
          display: block;
          width: 100%;
          max-height: 420px;
        }

        .url-input {
          display: flex;
          gap: 10px;
        }

        .url-input input {
          flex: 1;
          min-width: 0;
          padding: 12px 14px;
          border: 1px solid #e8e2f1;
          border-radius: 10px;
          outline: none;
          font-size: 12px;
        }

        .url-input input:focus {
          border-color: #a58be7;
        }

        .error {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #fff1f1;
          color: #c75d5d;
          border-radius: 9px;
          padding: 11px 13px;
          font-size: 12px;
          margin-top: 14px;
        }

        .analysis-area {
          margin-top: 20px;
          display: flex;
          justify-content: flex-end;
        }

        .empty-state {
          background: white;
          border: 1px solid #eeeaf5;
          border-radius: 17px;
          padding: 35px 20px;
          text-align: center;
        }

        .empty-icon {
          width: 52px;
          height: 52px;
          display: grid;
          place-items: center;
          background: #f2edff;
          color: #9278d7;
          border-radius: 15px;
          margin: 0 auto 13px;
        }

        .empty-state h3 {
          font-size: 14px;
          margin: 0 0 7px;
        }

        .empty-state p {
          color: #9991a6;
          font-size: 12px;
          margin: 0;
        }

        .mobile-menu {
          display: none;
          border: none;
          background: transparent;
          color: #71628f;
        }

        @media (max-width: 1000px) {
          .features {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {
          .sidebar {
            display: none;
          }

          .mobile-menu {
            display: block;
          }

          .topbar {
            padding: 0 18px;
          }

          .content {
            padding: 23px 16px 40px;
          }

          .welcome {
            padding: 23px;
          }

          .welcome h1 {
            font-size: 20px;
          }

          .welcome-icon {
            display: none;
          }

          .workspace {
            padding: 17px;
          }

          .features {
            gap: 9px;
          }

          .feature {
            padding: 14px;
          }

          .url-input {
            flex-direction: column;
          }

          .workspace-header {
            align-items: flex-start;
          }
        }
      `}</style>

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <GraduationCap size={23} />
          </div>
          <div>
            <div className="brand-name">LAVENDER LEARN</div>
            <div className="brand-sub">AI Learning Studio</div>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`nav-item ${
                activeMenu === item.name ? "active" : ""
              }`}
              onClick={() => setActiveMenu(item.name)}
            >
              <Icon size={17} />
              {item.name}
            </button>
          );
        })}

        <div className="sidebar-bottom">
          <Sparkles size={20} color="#8062d9" />
          <p>
            Biến bài giảng thành tài liệu học tập song ngữ cùng Lavender Learn.
          </p>
        </div>
      </aside>

      <section className="main">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu"
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              {mobileMenu ? <X size={20} /> : <Menu size={20} />}
            </button>
            <Search size={16} />
            <span>AI Learning Material Generator</span>
          </div>

          <div className="topbar-right">
            <Bell size={18} />
            <Languages size={19} />
          </div>
        </header>

        {mobileMenu && (
          <div style={{ background: "white", padding: 15 }}>
            {menuItems.map((item) => (
              <button
                key={item.name}
                className="nav-item"
                onClick={() => {
                  setActiveMenu(item.name);
                  setMobileMenu(false);
                }}
              >
                <item.icon size={17} />
                {item.name}
              </button>
            ))}
          </div>
        )}

        <div className="content">
          <section className="welcome">
            <div>
              <h1>Xin chào! Chào mừng đến với Lavender Learn 💜</h1>
              <p>
                Tạo tài liệu học tập song ngữ Hàn – Việt từ video bài giảng.
                Tải video lên và bắt đầu xây dựng kho kiến thức của riêng bạn.
              </p>
            </div>

            <div className="welcome-icon">
              <GraduationCap size={45} />
            </div>
          </section>

          <h2 className="section-title">Không gian học tập thông minh</h2>

          <section className="features">
            {[
              {
                icon: Video,
                title: "Phân tích video",
                desc: "Tiếp nhận và xử lý nội dung bài giảng.",
              },
              {
                icon: BookOpen,
                title: "Tổ chức kiến thức",
                desc: "Hệ thống hóa kiến thức theo từng chủ đề.",
              },
              {
                icon: Languages,
                title: "Song ngữ Hàn – Việt",
                desc: "Xây dựng tài liệu bằng hai ngôn ngữ.",
              },
              {
                icon: FileText,
                title: "Xuất tài liệu",
                desc: "Chuẩn bị tài liệu để xuất Word và PDF.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div className="feature" key={item.title}>
                  <div className="feature-icon">
                    <Icon size={19} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </section>

          {activeMenu === "Tổng quan" && (
            <>
              <section className="workspace">
                <div className="workspace-header">
                  <div>
                    <h2 className="section-title" style={{ margin: 0 }}>
                      Tạo tài liệu mới
                    </h2>
                    <p>Tải video bài giảng hoặc nhập đường dẫn video.</p>
                  </div>

                  <Sparkles size={21} color="#9278d7" />
                </div>

                <div className="tabs">
                  <button
                    className={`tab ${
                      activeTab === "upload" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("upload")}
                  >
                    <UploadCloud
                      size={14}
                      style={{ verticalAlign: "middle", marginRight: 6 }}
                    />
                    Tải video lên
                  </button>

                  <button
                    className={`tab ${
                      activeTab === "url" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("url")}
                  >
                    <LinkIcon
                      size={14}
                      style={{ verticalAlign: "middle", marginRight: 6 }}
                    />
                    Nhập đường dẫn
                  </button>
                </div>

                {activeTab === "upload" && (
                  <>
                    {!file ? (
                      <div
                        className="upload-area"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          handleFile(e.dataTransfer.files?.[0]);
                        }}
                      >
                        <div className="upload-icon">
                          <UploadCloud size={27} />
                        </div>

                        <h3>Kéo và thả video vào đây</h3>
                        <p>
                          Hoặc chọn video từ thiết bị của bạn
                          <br />
                          Hỗ trợ các định dạng video mà trình duyệt đọc được.
                        </p>

                        <button
                          className="primary-btn"
                          onClick={() => inputRef.current?.click()}
                        >
                          <FolderOpen
                            size={15}
                            style={{
                              verticalAlign: "middle",
                              marginRight: 7,
                            }}
                          />
                          Chọn video
                        </button>

                        <input
                          ref={inputRef}
                          type="file"
                          accept="video/*"
                          hidden
                          onChange={(e) =>
                            handleFile(e.target.files?.[0])
                          }
                        />
                      </div>
                    ) : (
                      <div className="file-card">
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: 12,
                          }}
                        >
                          <div className="file-info">
                            <div className="file-icon">
                              <FileVideo size={22} />
                            </div>

                            <div style={{ minWidth: 0 }}>
                              <div className="file-name">
                                {file.name}
                              </div>

                              <div className="file-meta">
                                <span>
                                  <HardDrive size={12} />
                                  {formatSize(file.size)}
                                </span>

                                <span>
                                  <FileVideo size={12} />
                                  {file.type || "Video"}
                                </span>

                                {duration !== null && (
                                  <span>
                                    <Clock size={12} />
                                    {formatDuration(duration)}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <button
                            className="remove-btn"
                            onClick={removeFile}
                            title="Xóa video"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="video-preview">
                          <video
                            src={URL.createObjectURL(file)}
                            controls
                            playsInline
                            onLoadedMetadata={(e) => {
                              setDuration(e.currentTarget.duration);
                            }}
                            onError={() => {
                              setError(
                                "Không thể đọc video. Hãy thử một tệp MP4 khác nhé."
                              );
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </>
                )}

                {activeTab === "url" && (
                  <div>
                    <div className="url-input">
                      <input
                        type="url"
                        placeholder="Dán đường dẫn video tại đây..."
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                      />

                      <button
                        className="primary-btn"
                        onClick={() =>
                          setError(
                            "Chức năng xử lý video từ đường dẫn sẽ được tích hợp ở giai đoạn tiếp theo."
                          )
                        }
                      >
                        Xác nhận
                      </button>
                    </div>

                    <p
                      style={{
                        fontSize: 11,
                        color: "#9991a6",
                        marginTop: 13,
                      }}
                    >
                      Lưu ý: Không phải đường dẫn video nào cũng có thể truy
                      cập trực tiếp. Video cần được phép truy cập và không
                      bị giới hạn bởi đăng nhập hoặc DRM.
                    </p>
                  </div>
                )}

                {error && (
                  <div className="error">
                    <AlertCircle size={16} />
                    {error}
                  </div>
                )}

                <div className="analysis-area">
                  <button className="primary-btn" disabled>
                    <Sparkles
                      size={15}
                      style={{
                        verticalAlign: "middle",
                        marginRight: 7,
                      }}
                    />
                    Phân tích bài giảng bằng AI
                  </button>
                </div>

                <p
                  style={{
                    textAlign: "right",
                    fontSize: 10,
                    color: "#aaa2b5",
                    marginBottom: 0,
                  }}
                >
                  Chức năng phân tích AI đang được phát triển.
                </p>
              </section>

              <h2 className="section-title">Thư viện tài liệu gần đây</h2>

              <section className="empty-state">
                <div className="empty-icon">
                  <BookOpen size={24} />
                </div>
                <h3>Chưa có tài liệu nào</h3>
                <p>
                  Các tài liệu được tạo sẽ xuất hiện tại đây.
                </p>
              </section>
            </>
          )}

          {activeMenu === "Thư viện tài liệu" && (
            <section className="empty-state">
              <div className="empty-icon">
                <BookOpen size={24} />
              </div>
              <h3>Thư viện của bạn đang trống</h3>
              <p>
                Tài liệu học tập sau khi được tạo sẽ được lưu tại đây.
              </p>
            </section>
          )}

          {activeMenu === "Lịch sử" && (
            <section className="empty-state">
              <div className="empty-icon">
                <History size={24} />
              </div>
              <h3>Chưa có lịch sử xử lý</h3>
              <p>
                Các hoạt động phân tích video sẽ được hiển thị tại đây.
              </p>
            </section>
          )}

          {activeMenu === "Cài đặt" && (
            <section className="empty-state">
              <div className="empty-icon">
                <Settings size={24} />
              </div>
              <h3>Cài đặt hệ thống</h3>
              <p>
                Khu vực cài đặt tài khoản và tùy chọn tài liệu sẽ được phát
                triển sau.
              </p>
            </section>
          )}

          <footer
            style={{
              textAlign: "center",
              color: "#aaa2b5",
              fontSize: 11,
              marginTop: 35,
            }}
          >
            © 2026 Lavender Learn · AI Learning Studio
          </footer>
        </div>
      </section>
    </main>
  );
}
