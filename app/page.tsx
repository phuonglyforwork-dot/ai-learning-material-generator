
"use client";

import { useState } from "react";
import {
  GraduationCap,
  Video,
  BrainCircuit,
  Languages,
  FileDown,
  UploadCloud,
  Link as LinkIcon,
  FileVideo,
  Clock,
  BookOpen,
  Settings,
  History,
  Sparkles,
  Menu,
  X,
} from "lucide-react";

export default function Home() {
  const [videoUrl, setVideoUrl] = useState("");
  const [fileName, setFileName] = useState("");
  const [activeTab, setActiveTab] = useState("upload");
  const [menuOpen, setMenuOpen] = useState(false);

  const features = [
    {
      icon: Video,
      title: "Tải video bài giảng",
      desc: "Tải video trực tiếp từ máy tính",
    },
    {
      icon: BrainCircuit,
      title: "Phân tích bằng AI",
      desc: "Trích xuất và hệ thống kiến thức",
    },
    {
      icon: Languages,
      title: "Song ngữ Hàn - Việt",
      desc: "Biên soạn nội dung hai ngôn ngữ",
    },
    {
      icon: FileDown,
      title: "Xuất tài liệu",
      desc: "Tải tài liệu DOCX và PDF",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
              <GraduationCap size={25} />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">
                AI Learning Studio
              </h1>
              <p className="text-xs text-slate-500">
                Korean - Vietnamese Learning Assistant
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#" className="text-blue-600">Trang chủ</a>
            <a href="#features" className="hover:text-blue-600">Tính năng</a>
            <a href="#workspace" className="hover:text-blue-600">Tạo tài liệu</a>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 hover:bg-slate-100 md:hidden"
            aria-label="Mở menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <nav className="flex flex-col gap-3 border-t px-5 py-4 text-sm md:hidden">
            <a href="#">Trang chủ</a>
            <a href="#features">Tính năng</a>
            <a href="#workspace">Tạo tài liệu</a>
          </nav>
        )}
      </header>

      <section className="mx-auto max-w-7xl px-5 pb-12 pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
              <Sparkles size={16} />
              Trợ lý AI dành cho giáo dục
            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">
              Biến bài giảng thành
              <span className="block text-blue-600">
                tài liệu học tập
              </span>
              chuyên nghiệp
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-500">
              Tự động phân tích video bài giảng tiếng Hàn, hệ thống hóa kiến thức
              và tạo tài liệu học tập song ngữ Hàn - Việt một cách khoa học.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#workspace"
                className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
              >
                Bắt đầu tạo tài liệu
              </a>
              <a
                href="#features"
                className="rounded-xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Khám phá tính năng
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-7 shadow-xl shadow-blue-100/50">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Quy trình xử lý
                </p>
                <h3 className="mt-1 text-xl font-bold text-slate-900">
                  Từ video đến tài liệu
                </h3>
              </div>
              <div className="rounded-xl bg-white p-3 text-blue-600 shadow-sm">
                <BrainCircuit size={27} />
              </div>
            </div>

            <div className="space-y-4">
              {[
                ["01", "Video bài giảng", "Đầu vào"],
                ["02", "Nhận diện lời giảng", "Chuyển giọng nói thành văn bản"],
                ["03", "Phân tích kiến thức", "AI hệ thống hóa nội dung"],
                ["04", "Tài liệu Hàn - Việt", "DOCX / PDF"],
              ].map(([number, title, desc]) => (
                <div
                  key={number}
                  className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-600">
                    {number}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">{title}</p>
                    <p className="mt-1 text-xs text-slate-500">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-5 py-12">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Tính năng nổi bật
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            Hỗ trợ toàn bộ quá trình học tập
          </h2>
          <p className="mt-3 text-slate-500">
            Từ xử lý video đến biên soạn và xuất bản tài liệu.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Icon size={25} />
                </div>
                <h3 className="font-bold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="workspace" className="mx-auto max-w-5xl px-5 py-14">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Workspace
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            Tạo tài liệu học tập mới
          </h2>
          <p className="mt-3 text-slate-500">
            Bắt đầu bằng cách tải video hoặc nhập đường dẫn.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg md:p-9">
          <div className="mb-7 flex gap-3 border-b border-slate-100 pb-4">
            <button
              onClick={() => setActiveTab("upload")}
              className={`rounded-xl px-4 py-3 text-sm font-semibold ${
                activeTab === "upload"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              <UploadCloud className="mr-2 inline" size={17} />
              Tải video
            </button>

            <button
              onClick={() => setActiveTab("link")}
              className={`rounded-xl px-4 py-3 text-sm font-semibold ${
                activeTab === "link"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              <LinkIcon className="mr-2 inline" size={17} />
              Nhập đường dẫn
            </button>
          </div>

          {activeTab === "upload" ? (
            <label className="flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/40 p-8 text-center transition hover:border-blue-400 hover:bg-blue-50">
              <div className="mb-4 rounded-2xl bg-white p-4 text-blue-600 shadow-sm">
                <UploadCloud size={35} />
              </div>
              <h3 className="text-lg font-bold text-slate-800">
                Kéo thả video vào đây
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Hoặc nhấn để chọn video từ máy tính
              </p>
              <p className="mt-4 text-xs text-slate-400">
                Định dạng hỗ trợ dự kiến: MP4, MOV, WEBM
              </p>
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={(event) =>
                  setFileName(event.target.files?.[0]?.name || "")
                }
              />
              {fileName && (
                <div className="mt-5 flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-medium text-blue-700 shadow-sm">
                  <FileVideo size={18} />
                  {fileName}
                </div>
              )}
            </label>
          ) : (
            <div className="flex min-h-64 flex-col justify-center">
              <label className="mb-3 text-sm font-semibold text-slate-700">
                Đường dẫn video
              </label>
              <input
                type="url"
                value={videoUrl}
                onChange={(event) => setVideoUrl(event.target.value)}
                placeholder="https://..."
                className="w-full rounded-xl border border-slate-200 px-4 py-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
              <p className="mt-3 text-xs text-slate-400">
                Chỉ sử dụng đường dẫn video mà bạn có quyền truy cập và xử lý.
              </p>
            </div>
          )}

          <div className="mt-7 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Ngôn ngữ bài giảng
              </label>
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
                Tiếng Hàn
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Ngôn ngữ tài liệu
              </label>
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
                Tiếng Hàn - Tiếng Việt
              </div>
            </div>
          </div>

          <button
            disabled
            className="mt-7 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-bold text-white opacity-60"
          >
            <Sparkles size={19} />
            Phân tích bài giảng
          </button>
          <p className="mt-3 text-center text-xs text-slate-400">
            Chức năng phân tích AI sẽ được kết nối ở bước tiếp theo.
          </p>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-5 py-8 text-center">
        <p className="font-semibold text-slate-700">AI Learning Studio</p>
        <p className="mt-2 text-sm text-slate-400">
          Công cụ hỗ trợ tạo tài liệu học tập song ngữ Hàn - Việt.
        </p>
      </footer>
    </main>
  );
}
