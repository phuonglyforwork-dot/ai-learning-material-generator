
"use client";

import { useState } from "react";
import {
  GraduationCap,
  LayoutDashboard,
  FilePlus2,
  FolderOpen,
  History,
  Settings,
  Search,
  Bell,
  ChevronDown,
  UploadCloud,
  Link2,
  FileVideo,
  Sparkles,
  BookOpen,
  Clock3,
  FileText,
  Languages,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  PlayCircle,
  BookMarked,
} from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("upload");
  const [activeMenu, setActiveMenu] = useState("Tổng quan");
  const [videoUrl, setVideoUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const menuItems = [
    { name: "Tổng quan", icon: LayoutDashboard, href: "#overview" },
    { name: "Tạo tài liệu mới", icon: FilePlus2, href: "#workspace" },
    { name: "Thư viện tài liệu", icon: FolderOpen, href: "#library" },
    { name: "Lịch sử hoạt động", icon: History, href: "#history" },
  ];

  return (
    <main className="app-shell">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap');

        * { box-sizing: border-box; }

        html { scroll-behavior: smooth; }

        body {
          margin: 0;
          background: #f8f6fc;
          color: #302a3d;
          font-family: 'Be Vietnam Pro', Arial, sans-serif;
        }

        button, input { font: inherit; }

        button { cursor: pointer; }

        .app-shell {
          min-height: 100vh;
          background: #f8f6fc;
        }

        .sidebar {
          width: 258px;
          position: fixed;
          inset: 0 auto 0 0;
          background: #fff;
          border-right: 1px solid #eee9f5;
          padding: 27px 18px;
          display: flex;
          flex-direction: column;
          z-index: 30;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 9px 34px;
        }

        .brand-icon {
          width: 43px;
          height: 43px;
          border-radius: 14px;
          display: grid;
          place-items: center;
          color: white;
          background: linear-gradient(145deg, #b69af4, #8063c5);
          box-shadow: 0 5px 14px #a78bfa40;
        }

        .brand-name {
          font-size: 15px;
          font-weight: 800;
          letter-spacing: -.5px;
        }

        .brand-sub {
          color: #a39bad;
          font-size: 10px;
          margin-top: 3px;
        }

        .nav-label {
          color: #aaa2b5;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.3px;
          padding: 0 12px;
          margin: 8px 0 12px;
        }

        .nav-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          border: 0;
          background: transparent;
          color: #82798f;
          padding: 13px 12px;
          border-radius: 11px;
          text-align: left;
          font-size: 12px;
          font-weight: 500;
          margin-bottom: 5px;
          transition: .2s;
        }

        .nav-item:hover {
          background: #f8f5fd;
          color: #8063c5;
        }

        .nav-item.active {
          color: #7555ba;
          background: #f1ebfc;
          font-weight: 700;
        }

        .sidebar-bottom { margin-top: auto; }

        .help-card {
          background: linear-gradient(145deg, #f3edfc, #faf8ff);
          border: 1px solid #ece4fa;
          padding: 17px;
          border-radius: 15px;
          margin: 12px 3px 22px;
        }

        .help-card p {
          font-size: 11px;
          line-height: 1.7;
          color: #82798f;
          margin: 8px 0 12px;
        }

        .help-link {
          color: #7859bd;
          font-size: 11px;
          font-weight: 700;
          text-decoration: none;
        }

        .profile {
          border-top: 1px solid #f0edf4;
          padding: 19px 5px 0;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #e9defb;
          color: #795bb8;
          display: grid;
          place-items: center;
          font-weight: 800;
          font-size: 13px;
        }

        .profile-name { font-size: 11px; font-weight: 700; }
        .profile-role { color: #aaa2b5; font-size: 10px; margin-top: 3px; }

        .main-area {
          margin-left: 258px;
          min-height: 100vh;
        }

        .topbar {
          height: 76px;
          background: #fff;
          border-bottom: 1px solid #eee9f5;
          padding: 0 42px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 20;
        }

        .breadcrumb {
          font-size: 12px;
          color: #a49bae;
        }

        .breadcrumb strong {
          color: #574b68;
          font-weight: 600;
        }

        .top-actions {
          display: flex;
          align-items: center;
          gap: 17px;
        }

        .search-box {
          width: 215px;
          height: 38px;
          border: 1px solid #eee9f5;
          border-radius: 10px;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0 12px;
          color: #aaa2b5;
        }

        .search-box input {
          width: 100%;
          border: 0;
          outline: none;
          font-size: 11px;
          background: transparent;
          color: #574b68;
        }

        .icon-button {
          width: 37px;
          height: 37px;
          border: 1px solid #eee9f5;
          background: white;
          border-radius: 10px;
          color: #82798f;
          display: grid;
          place-items: center;
        }

        .page-content {
          max-width: 1320px;
          margin: auto;
          padding: 34px 42px 55px;
        }

        .welcome-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 27px;
        }

        .eyebrow {
          color: #9275ca;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .welcome-title {
          font-size: 26px;
          line-height: 1.4;
          letter-spacing: -.8px;
          font-weight: 800;
          color: #302a3d;
          margin: 9px 0 7px;
        }

        .welcome-desc {
          color: #948ba0;
          font-size: 12px;
          line-height: 1.8;
          margin: 0;
        }

        .date-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          background: white;
          border: 1px solid #eee9f5;
          border-radius: 10px;
          padding: 11px 14px;
          font-size: 11px;
          color: #82798f;
          white-space: nowrap;
        }

        .hero-card {
          position: relative;
          overflow: hidden;
          border-radius: 20px;
          padding: 30px 33px;
          color: white;
          background: linear-gradient(115deg, #8062bf, #a48bd9 70%, #c2a8ed);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          min-height: 192px;
          box-shadow: 0 10px 25px #9174c522;
        }

        .hero-card::after {
          content: "";
          position: absolute;
          width: 280px;
          height: 280px;
          border: 1px solid #ffffff25;
          border-radius: 50%;
          right: 55px;
          top: -145px;
          box-shadow: 0 0 0 35px #ffffff0b, 0 0 0 70px #ffffff08;
        }

        .hero-content { position: relative; z-index: 1; }

        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #ffffff25;
          border: 1px solid #ffffff30;
          padding: 6px 10px;
          border-radius: 30px;
          font-size: 10px;
          font-weight: 600;
        }

        .hero-title {
          font-size: 22px;
          font-weight: 800;
          margin: 13px 0 7px;
          letter-spacing: -.5px;
        }

        .hero-desc {
          font-size: 11px;
          color: #f0eafa;
          line-height: 1.8;
          max-width: 490px;
          margin: 0;
        }

        .hero-button {
          position: relative;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          background: white;
          color: #7555b7;
          padding: 12px 17px;
          border: 0;
          border-radius: 10px;
          font-size: 11px;
          font-weight: 700;
          white-space: nowrap;
          transition: .2s;
        }

        .hero-button:hover { transform: translateY(-2px); }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 32px 0 16px;
        }

        .section-title {
          font-size: 15px;
          font-weight: 800;
          color: #40364f;
          margin: 0;
        }

        .section-sub {
          color: #a39bad;
          font-size: 10px;
          margin-top: 5px;
        }

        .feature-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }

        .feature-card {
          border: 1px solid #eee9f5;
          background: white;
          border-radius: 15px;
          padding: 19px 17px;
          transition: .2s;
        }

        .feature-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 9px 22px #6c568b10;
        }

        .feature-icon {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          color: #8465c4;
          background: #f1ebfc;
          margin-bottom: 14px;
        }

        .feature-title {
          font-size: 11px;
          font-weight: 700;
          color: #4b415a;
          margin: 0;
        }

        .feature-desc {
          font-size: 10px;
          color: #a39bad;
          line-height: 1.7;
          margin: 7px 0 0;
        }

        .workspace {
          background: white;
          border: 1px solid #eee9f5;
          border-radius: 18px;
          padding: 25px;
          margin-top: 34px;
          scroll-margin-top: 95px;
        }

        .workspace-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 22px;
        }

        .workspace-heading h3 {
          font-size: 15px;
          font-weight: 800;
          margin: 0;
        }

        .workspace-heading p {
          color: #a39bad;
          font-size: 10px;
          margin: 6px 0 0;
        }

        .step-label {
          color: #9478c8;
          font-size: 10px;
          font-weight: 700;
          background: #f5f0fc;
          padding: 8px 11px;
          border-radius: 8px;
        }

        .tabs {
          display: flex;
          gap: 8px;
          border-bottom: 1px solid #f0edf4;
          margin-bottom: 20px;
        }

        .tab {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 15px;
          border: 0;
          background: transparent;
          color: #9a91a6;
          font-size: 11px;
          font-weight: 600;
          border-bottom: 2px solid transparent;
        }

        .tab.active {
          color: #7656b8;
          border-bottom-color: #9575d1;
        }

        .upload-zone {
          min-height: 205px;
          border: 1.5px dashed #d9c9f2;
          border-radius: 14px;
          background: #fbf9fe;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          text-align: center;
          padding: 25px;
          cursor: pointer;
          transition: .2s;
        }

        .upload-zone:hover {
          border-color: #a78bfa;
          background: #f8f4ff;
        }

        .upload-icon {
          width: 49px;
          height: 49px;
          display: grid;
          place-items: center;
          color: #8768c7;
          background: #eee6fb;
          border-radius: 15px;
          margin-bottom: 13px;
        }

        .upload-title {
          font-size: 12px;
          font-weight: 700;
          color: #574b68;
        }

        .upload-desc {
          font-size: 10px;
          color: #a39bad;
          margin-top: 7px;
        }

        .format-note {
          color: #b0a8b9;
          font-size: 9px;
          margin-top: 13px;
        }

        .file-input { display: none; }

        .selected-file {
          display: flex;
          align-items: center;
          gap: 9px;
          background: #f3effa;
          color: #7555b7;
          border-radius: 9px;
          padding: 10px 13px;
          margin-top: 13px;
          font-size: 10px;
          font-weight: 600;
        }

        .url-input {
          width: 100%;
          height: 46px;
          border: 1px solid #e9e2f2;
          border-radius: 10px;
          padding: 0 14px;
          outline: none;
          font-size: 11px;
          color: #574b68;
          background: #fcfbfe;
        }

        .url-input:focus {
          border-color: #a78bfa;
          box-shadow: 0 0 0 3px #a78bfa20;
        }

        .url-note {
          color: #a39bad;
          font-size: 10px;
          margin-top: 10px;
        }

        .settings-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          margin-top: 22px;
        }

        .setting-box {
          border: 1px solid #eee9f5;
          border-radius: 11px;
          padding: 13px 14px;
        }

        .setting-label {
          font-size: 10px;
          color: #a39bad;
          margin-bottom: 7px;
        }

        .setting-value {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #574b68;
          font-size: 11px;
          font-weight: 600;
        }

        .analyze-button {
          width: 100%;
          height: 46px;
          border: 0;
          border-radius: 11px;
          margin-top: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          background: #8d70c8;
          color: white;
          font-size: 11px;
          font-weight: 700;
          opacity: .55;
          cursor: not-allowed;
        }

        .coming-note {
          color: #aaa2b5;
          text-align: center;
          font-size: 9px;
          margin-top: 10px;
        }

        .bottom-grid {
          display: grid;
          grid-template-columns: 1.2fr .8fr;
          gap: 16px;
          margin-top: 25px;
        }

        .bottom-card {
          border: 1px solid #eee9f5;
          border-radius: 15px;
          background: white;
          padding: 20px;
          scroll-margin-top: 95px;
        }

        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 23px 10px 12px;
          color: #aaa2b5;
        }

        .empty-icon {
          width: 42px;
          height: 42px;
          border-radius: 13px;
          background: #f4effb;
          color: #9a80cf;
          display: grid;
          place-items: center;
          margin-bottom: 10px;
        }

        .empty-state strong {
          color: #746a81;
          font-size: 11px;
        }

        .empty-state span {
          font-size: 10px;
          margin-top: 6px;
        }

        .status-row {
          display: flex;
          gap: 10px;
          align-items: center;
          padding: 10px 0;
          border-bottom: 1px solid #f3f0f6;
          font-size: 10px;
          color: #82798f;
        }

        .status-row:last-child { border: 0; }

        .status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #a88cda;
        }

        .footer {
          text-align: center;
          color: #aaa2b5;
          font-size: 9px;
          padding: 35px 0 8px;
        }

        .mobile-menu-button { display: none; }

        @media(max-width: 1100px) {
          .feature-grid { grid-template-columns: repeat(2, 1fr); }
          .page-content { padding-left: 28px; padding-right: 28px; }
          .topbar { padding: 0 28px; }
        }

        @media(max-width: 760px) {
          .sidebar {
            transform: translateX(-100%);
            transition: .25s;
            box-shadow: none;
          }

          .sidebar.mobile-open {
            transform: translateX(0);
            box-shadow: 10px 0 35px #302a3d20;
          }

          .main-area { margin-left: 0; }

          .topbar { height: 65px; padding: 0 17px; }

          .mobile-menu-button {
            display: grid;
            place-items: center;
            width: 36px;
            height: 36px;
            border: 1px solid #eee9f5;
            border-radius: 9px;
            background: white;
            color: #7656b8;
          }

          .topbar-left {
            display: flex;
            align-items: center;
            gap: 12px;
          }

          .search-box { display: none; }

          .page-content { padding: 25px 17px 40px; }

          .welcome-row { flex-direction: column; }
          .welcome-title { font-size: 22px; }

          .hero-card {
            padding: 24px;
            align-items: flex-start;
            flex-direction: column;
          }

          .hero-title { font-size: 19px; }
          .hero-card::after { right: -100px; }

          .feature-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
          .feature-card { padding: 15px 12px; }

          .workspace { padding: 17px; }
          .workspace-heading { align-items: flex-start; }
          .bottom-grid { grid-template-columns: 1fr; }
        }

        @media(max-width: 420px) {
          .feature-grid { grid-template-columns: 1fr 1fr; }
          .feature-title { font-size: 10px; }
          .feature-desc { font-size: 9px; }
          .settings-grid { grid-template-columns: 1fr; }
          .date-pill { font-size: 10px; }
          .tabs { gap: 0; }
          .tab { padding: 11px 9px; font-size: 10px; }
        }
      `}</style>

      <aside className={`sidebar ${mobileMenu ? "mobile-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <GraduationCap size={25} />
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
            <a
              key={item.name}
              href={item.href}
              className={`nav-item ${activeMenu === item.name ? "active" : ""}`}
              onClick={() => {
                setActiveMenu(item.name);
                setMobileMenu(false);
              }}
              style={{ textDecoration: "none" }}
            >
              <Icon size={17} />
              {item.name}
            </a>
          );
        })}

        <div className="nav-label" style={{ marginTop: 25 }}>PREFERENCES</div>

        <a
          href="#settings"
          className="nav-item"
          onClick={() => setMobileMenu(false)}
          style={{ textDecoration: "none" }}
        >
          <Settings size={17} />
          Cài đặt
        </a>

        <div className="sidebar-bottom">
          <div className="help-card">
            <Sparkles size={19} color="#896bc5" />
            <div style={{ fontSize: 11, fontWeight: 700, marginTop: 9 }}>
              Trợ lý học tập AI
            </div>
            <p>
              Hệ thống hóa kiến thức từ bài giảng và tạo tài liệu học tập song ngữ.
            </p>
            <a href="#workspace" className="help-link">
              Bắt đầu ngay →
            </a>
          </div>

          <div className="profile">
            <div className="avatar">L</div>
            <div>
              <div className="profile-name">My Workspace</div>
              <div className="profile-role">Personal account</div>
            </div>
            <ChevronDown size={15} color="#a39bad" style={{ marginLeft: "auto" }} />
          </div>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-button"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Mở menu"
            >
              {mobileMenu ? <X size={18} /> : <Menu size={18} />}
            </button>
            <div className="breadcrumb">
              Workspace / <strong>{activeMenu}</strong>
            </div>
          </div>

          <div className="top-actions">
            <div className="search-box">
              <Search size={15} />
              <input placeholder="Tìm kiếm..." />
            </div>
            <button className="icon-button" aria-label="Thông báo">
              <Bell size={16} />
            </button>
          </div>
        </header>

        <div className="page-content">
          <section id="overview">
            <div className="welcome-row">
              <div>
                <div className="eyebrow">ACADEMIC LEARNING PLATFORM</div>
                <h1 className="welcome-title">
                  Chào mừng đến với không gian học tập!
                </h1>
                <p className="welcome-desc">
                  Biến kiến thức từ video bài giảng thành tài liệu học tập
                  khoa học và chuyên nghiệp.
                </p>
              </div>
              <div className="date-pill">
                <Clock3 size={15} />
                AI-powered learning
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-content">
                <div className="hero-tag">
                  <Sparkles size={12} />
                  YOUR AI LEARNING ASSISTANT
                </div>
                <h2 className="hero-title">
                  Học tập thông minh hơn cùng AI
                </h2>
                <p className="hero-desc">
                  Tự động chuyển hóa bài giảng tiếng Hàn thành hệ thống kiến thức
                  song ngữ Hàn - Việt, đầy đủ ví dụ, hình ảnh và nội dung ôn tập.
                </p>
              </div>
              <button
                className="hero-button"
                onClick={() =>
                  document.getElementById("workspace")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
              >
                Tạo tài liệu mới <ArrowRight size={15} />
              </button>
            </div>
          </section>

          <section>
            <div className="section-heading">
              <div>
                <h2 className="section-title">Các tính năng chính</h2>
                <div className="section-sub">
                  Hỗ trợ quy trình xử lý và biên soạn tài liệu
                </div>
              </div>
            </div>

            <div className="feature-grid">
              {[
                {
                  icon: VideoIcon,
                  title: "Phân tích video",
                  desc: "Nhận diện lời giảng và trích xuất hình ảnh.",
                },
                {
                  icon: BookOpen,
                  title: "Hệ thống kiến thức",
                  desc: "Tổ chức nội dung theo chủ đề khoa học.",
                },
                {
                  icon: Languages,
                  title: "Biên soạn song ngữ",
                  desc: "Trình bày tiếng Hàn và tiếng Việt.",
                },
                {
                  icon: FileText,
                  title: "Xuất tài liệu",
                  desc: "Tạo tài liệu Word và PDF chuyên nghiệp.",
                },
              ].map((feature) => {
                const Icon = feature.icon;
                return (
                  <div className="feature-card" key={feature.title}>
                    <div className="feature-icon">
                      <Icon size={20} />
                    </div>
                    <h3 className="feature-title">{feature.title}</h3>
                    <p className="feature-desc">{feature.desc}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section id="workspace" className="workspace">
            <div className="workspace-heading">
              <div>
                <h3>Tạo tài liệu học tập mới</h3>
                <p>Bắt đầu bằng cách cung cấp video bài giảng của bạn.</p>
              </div>
              <div className="step-label">BƯỚC 01 / 04</div>
            </div>

            <div className="tabs">
              <button
                className={`tab ${activeTab === "upload" ? "active" : ""}`}
                onClick={() => setActiveTab("upload")}
              >
                <UploadCloud size={16} /> Tải video
              </button>
              <button
                className={`tab ${activeTab === "link" ? "active" : ""}`}
                onClick={() => setActiveTab("link")}
              >
                <Link2 size={16} /> Đường dẫn video
              </button>
            </div>

            {activeTab === "upload" ? (
              <label className="upload-zone">
                <div className="upload-icon">
                  <UploadCloud size={25} />
                </div>
                <div className="upload-title">
                  Kéo thả video hoặc nhấn để tải lên
                </div>
                <div className="upload-desc">
                  Chọn video bài giảng từ thiết bị của bạn
                </div>
                <div className="format-note">
                  Định dạng dự kiến: MP4, MOV, WEBM
                </div>
                <input
                  className="file-input"
                  type="file"
                  accept="video/mp4,video/quicktime,video/webm,video/*"
                  onChange={(event) =>
                    setFile(event.target.files?.[0] || null)
                  }
                />
                {file && (
                  <div className="selected-file">
                    <FileVideo size={17} />
                    {file.name}
                    <CheckCircle2 size={16} />
                  </div>
                )}
              </label>
            ) : (
              <div style={{ padding: "20px 2px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: 11,
                    fontWeight: 700,
                    marginBottom: 10,
                  }}
                >
                  Đường dẫn video bài giảng
                </label>
                <input
                  className="url-input"
                  type="url"
                  placeholder="Dán đường dẫn video tại đây..."
                  value={videoUrl}
                  onChange={(event) => setVideoUrl(event.target.value)}
                />
                <div className="url-note">
                  Chỉ sử dụng đường dẫn video mà bạn có quyền truy cập và xử lý.
                  Một số nền tảng có thể không cho phép truy cập trực tiếp.
                </div>
              </div>
            )}

            <div className="settings-grid">
              <div className="setting-box">
                <div className="setting-label">Ngôn ngữ bài giảng</div>
                <div className="setting-value">
                  Tiếng Hàn <Languages size={15} color="#9275ca" />
                </div>
              </div>
              <div className="setting-box">
                <div className="setting-label">Ngôn ngữ tài liệu</div>
                <div className="setting-value">
                  Hàn - Việt <BookMarked size={15} color="#9275ca" />
                </div>
              </div>
            </div>

            <button className="analyze-button" disabled>
              <Sparkles size={16} />
              Phân tích bài giảng bằng AI
            </button>
            <div className="coming-note">
              Chức năng xử lý video và AI sẽ được kết nối ở giai đoạn tiếp theo.
            </div>
          </section>

          <div className="bottom-grid">
            <section id="library" className="bottom-card">
              <div className="section-heading" style={{ margin: "0 0 8px" }}>
                <div>
                  <h2 className="section-title">Thư viện tài liệu</h2>
                  <div className="section-sub">
                    Các tài liệu đã tạo gần đây
                  </div>
                </div>
                <FolderOpen size={19} color="#9275ca" />
              </div>
              <div className="empty-state">
                <div className="empty-icon">
                  <FileText size={21} />
                </div>
                <strong>Chưa có tài liệu nào</strong>
                <span>Tài liệu của bạn sẽ xuất hiện tại đây.</span>
              </div>
            </section>

            <section id="history" className="bottom-card">
              <div className="section-heading" style={{ margin: "0 0 13px" }}>
                <div>
                  <h2 className="section-title">Lịch sử hoạt động</h2>
                  <div className="section-sub">Trạng thái hệ thống</div>
                </div>
                <History size={19} color="#9275ca" />
              </div>
              <div className="status-row">
                <span className="status-dot" />
                Giao diện đã sẵn sàng
              </div>
              <div className="status-row">
                <span className="status-dot" />
                Hệ thống AI đang chờ kết nối
              </div>
              <div className="status-row">
                <span className="status-dot" />
                Xuất tài liệu đang phát triển
              </div>
            </section>
          </div>

          <section id="settings" style={{ marginTop: 28 }}>
            <div className="section-heading">
              <div>
                <h2 className="section-title">Thiết lập không gian</h2>
                <div className="section-sub">
                  Cài đặt ngôn ngữ và định dạng tài liệu sẽ được bổ sung.
                </div>
              </div>
              <Settings size={18} color="#9275ca" />
            </div>
          </section>

          <footer className="footer">
            LAVENDER LEARN · AI Learning Studio
            <br />
            A smarter way to organize knowledge.
          </footer>
        </div>
      </div>
    </main>
  );
}

function VideoIcon({ size = 20 }: { size?: number }) {
  return <PlayCircle size={size} />;
}
