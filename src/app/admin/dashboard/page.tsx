
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Images,
  Upload,
  Trash2,
  Plus,
  Search,
  LogOut,
  Menu,
  X,
  ImagePlus,
  ShieldCheck,
  Eye,
  FolderOpen,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  RefreshCw,
  Film,
  Image as ImageIcon,
  CloudUpload,
  FileVideo,
} from "lucide-react";

type GalleryPhoto = {
  id: string;
  publicId: string;
  name: string;
  url: string;
  size: string;
  date: string;
  resourceType: "image" | "video";
  createdAt?: string;
  format?: string;
};

type ApiResponse = {
  success: boolean;
  message?: string;
  files?: GalleryPhoto[];
  file?: GalleryPhoto;
};

const MAX_FILE_SIZE = 10 * 1024 * 1024;

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [search, setSearch] = useState("");

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showUpload, setShowUpload] = useState(false);

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success"
  );

  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const messageTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // --------------------------------------------------
  // Notifications
  // --------------------------------------------------

  const showMessage = useCallback(
    (text: string, type: "success" | "error" = "success") => {
      setMessage(text);
      setMessageType(type);

      if (messageTimerRef.current) {
        clearTimeout(messageTimerRef.current);
      }

      messageTimerRef.current = setTimeout(() => {
        setMessage("");
      }, 4000);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (messageTimerRef.current) {
        clearTimeout(messageTimerRef.current);
      }
    };
  }, []);

  // --------------------------------------------------
  // Load permanent gallery files from Cloudinary
  // --------------------------------------------------

  const loadGallery = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/gallery", {
        method: "GET",
        cache: "no-store",
      });

      const data: ApiResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load gallery.");
      }

      setPhotos(data.files || []);
    } catch (error) {
      console.error("Gallery loading error:", error);

      showMessage(
        error instanceof Error
          ? error.message
          : "Unable to load gallery files.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  }, [showMessage]);

  useEffect(() => {
    loadGallery();
  }, [loadGallery]);

  // --------------------------------------------------
  // Local file previews
  // --------------------------------------------------

  useEffect(() => {
    const urls = selectedFiles.map((file) => URL.createObjectURL(file));

    setPreviews(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [selectedFiles]);

  // --------------------------------------------------
  // Navigation
  // --------------------------------------------------

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Gallery", icon: Images },
  ];

  // --------------------------------------------------
  // Select files
  // --------------------------------------------------

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return;

    const validFiles: File[] = [];
    const existingFiles = [...selectedFiles];

    Array.from(files).forEach((file) => {
      const isImage = file.type.startsWith("image/");
      const isVideo = file.type.startsWith("video/");

      if (!isImage && !isVideo) {
        showMessage(
          `${file.name}: Only image and video files are allowed.`,
          "error"
        );
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        showMessage(`${file.name} exceeds 10 MB.`, "error");
        return;
      }

      if (file.size === 0) {
        showMessage(`${file.name} is empty.`, "error");
        return;
      }

      validFiles.push(file);
    });

    setSelectedFiles([...existingFiles, ...validFiles]);

    // Allow selecting the same file again
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // --------------------------------------------------
  // Remove selected file before uploading
  // --------------------------------------------------

  const removeSelectedFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  // --------------------------------------------------
  // Upload files to Cloudinary
  // --------------------------------------------------

  const handleUpload = async () => {
    if (!selectedFiles.length) {
      showMessage("Please select at least one photo or video.", "error");
      return;
    }

    setUploading(true);

    let uploadedCount = 0;
    const failedFiles: string[] = [];

    try {
      for (const file of selectedFiles) {
        try {
          const formData = new FormData();
          formData.append("file", file);

          const response = await fetch("/api/gallery", {
            method: "POST",
            body: formData,
          });

          const data: ApiResponse = await response.json();

          if (!response.ok || !data.success) {
            throw new Error(data.message || "Upload failed.");
          }

          uploadedCount++;
        } catch (error) {
          console.error(`Upload failed: ${file.name}`, error);
          failedFiles.push(file.name);
        }
      }

      // Reload permanent files from Cloudinary
      await loadGallery();

      if (uploadedCount > 0) {
        setSelectedFiles([]);
        setShowUpload(false);
      }

      if (failedFiles.length === 0) {
        showMessage(`${uploadedCount} file(s) uploaded successfully.`);
      } else if (uploadedCount > 0) {
        showMessage(
          `${uploadedCount} uploaded. ${failedFiles.length} failed: ${failedFiles.join(", ")}`,
          "error"
        );
      } else {
        showMessage(
          `Upload failed: ${failedFiles.join(", ")}`,
          "error"
        );
      }
    } catch (error) {
      console.error("Upload process error:", error);

      showMessage(
        error instanceof Error ? error.message : "Upload failed.",
        "error"
      );
    } finally {
      setUploading(false);
    }
  };

  // --------------------------------------------------
  // Delete permanent Cloudinary file
  // --------------------------------------------------

  const handleDelete = async (id: string) => {
    const photo = photos.find((item) => item.id === id);

    if (!photo) {
      setDeleteId(null);
      return;
    }

    setDeleting(true);

    try {
      const response = await fetch("/api/gallery", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          publicId: photo.publicId,
          resourceType: photo.resourceType,
        }),
      });

      const data: ApiResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to delete file.");
      }

      setPhotos((prev) => prev.filter((item) => item.id !== id));

      setDeleteId(null);

      showMessage("File permanently deleted from gallery.");
    } catch (error) {
      console.error("Delete error:", error);

      showMessage(
        error instanceof Error ? error.message : "Delete failed.",
        "error"
      );
    } finally {
      setDeleting(false);
    }
  };

  // --------------------------------------------------
  // Logout
  // --------------------------------------------------

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
      });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      window.location.href = "/admin/login";
    }
  };

  // --------------------------------------------------
  // Search
  // --------------------------------------------------

  const filteredPhotos = photos.filter((photo) =>
    photo.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const imageCount = photos.filter(
    (photo) => photo.resourceType === "image"
  ).length;

  const videoCount = photos.filter(
    (photo) => photo.resourceType === "video"
  ).length;

  // --------------------------------------------------
  // Reusable file preview
  // --------------------------------------------------

  const renderMedia = (photo: GalleryPhoto) => {
    if (photo.resourceType === "video") {
      return (
        <video
          src={photo.url}
          controls
          muted
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />
      );
    }

    return (
      <img
        src={photo.url}
        alt={photo.name}
        loading="lazy"
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
    );
  };

  // --------------------------------------------------
  // Main UI
  // --------------------------------------------------

  return (
    <div className="min-h-screen bg-[#100904] text-[#f3e4ca]">

      {/* Mobile Header */}
      <header className="fixed top-0 z-40 flex h-[70px] w-full items-center justify-between border-b border-[#3b2a1b] bg-[#21170f] px-5 lg:hidden">

        <button
          onClick={() => setSidebarOpen(true)}
          className="rounded-xl border border-[#59432b] p-2 text-[#d6ad62] transition hover:bg-[#302315]"
          aria-label="Open menu"
        >
          <Menu size={21} />
        </button>

        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[3px] text-[#d6ad62]">
            NALKHEDA DHAM
          </p>
          <p className="text-sm font-bold text-[#f3e4ca]">Admin Panel</p>
        </div>

        <ShieldCheck className="text-[#d6ad62]" size={23} />
      </header>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <button
          aria-label="Close sidebar overlay"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[#3b2a1b] bg-[#21170f] transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex h-[90px] items-center justify-between border-b border-[#3b2a1b] px-6">

          <div>
            <p className="text-[11px] font-bold tracking-[3px] text-[#d6ad62]">
              NALKHEDA DHAM
            </p>
            <h2 className="mt-1 text-lg font-bold text-[#f3e4ca]">
              Admin Dashboard
            </h2>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-[#b8a58a] transition hover:bg-[#302315] lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 py-7">
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-[#80643a]">
            Main Menu
          </p>

          <div className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveTab(item.name);
                    setSidebarOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? "border border-[#80643a] bg-[#302315] text-[#e6c27d]"
                      : "text-[#b8a58a] hover:bg-[#302315] hover:text-[#f3e4ca]"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}

                  {active && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-[#d6ad62]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-auto p-5">
          <div className="mb-4 rounded-2xl border border-[#59432b] bg-[#17100a] p-4">
            <div className="mb-2 flex items-center gap-2">
              <ShieldCheck size={18} className="text-[#d6ad62]" />
              <span className="text-xs font-bold text-[#f3e4ca]">
                Admin Access
              </span>
            </div>

            <p className="text-[11px] leading-5 text-[#b8a58a]">
              Manage your website gallery and content from one place.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-950/40 hover:text-red-300"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen pt-[70px] lg:ml-[270px] lg:pt-0">

        {/* Topbar */}
        <div className="flex h-[90px] items-center justify-between border-b border-[#3b2a1b] bg-[#21170f] px-5 sm:px-8 lg:px-10">

          <div>
            <p className="text-xs text-[#b8a58a]">
              Welcome back, Admin
            </p>
            <h1 className="mt-1 text-xl font-bold text-[#f3e4ca]">
              {activeTab}
            </h1>
          </div>

          <div className="flex items-center gap-3">

            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold text-[#f3e4ca]">
                Administrator
              </p>
              <p className="text-[11px] text-[#b8a58a]">
                Website Manager
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#80643a] bg-[#302315] text-[#d6ad62]">
              <ShieldCheck size={20} />
            </div>

          </div>
        </div>

        <div className="p-5 sm:p-8 lg:p-10">

          {/* Notifications */}
          {message && (
            <div
              role="status"
              className={`mb-6 flex items-center gap-3 rounded-xl border p-4 text-sm ${
                messageType === "success"
                  ? "border-[#31583b] bg-[#172a1d] text-[#9bd3a6]"
                  : "border-red-900 bg-[#321a16] text-red-300"
              }`}
            >
              {messageType === "success" ? (
                <CheckCircle2 size={19} />
              ) : (
                <AlertCircle size={19} />
              )}
              <span>{message}</span>
            </div>
          )}

          {/* Dashboard Tab */}
          {activeTab === "Dashboard" && (
            <>

              {/* Welcome Banner */}
              <div className="relative mb-8 overflow-hidden rounded-3xl border border-[#59432b] bg-gradient-to-br from-[#2b1d10] via-[#21170f] to-[#100904] p-7 text-[#f3e4ca] shadow-xl sm:p-10">

                <div className="relative z-10 max-w-xl">
                  <p className="mb-3 text-xs font-semibold tracking-[3px] text-[#d6ad62]">
                    WEBSITE MANAGEMENT
                  </p>

                  <h2 className="text-2xl font-bold leading-tight text-[#f3e4ca] sm:text-3xl">
                    Welcome to Your Admin Dashboard
                  </h2>

                  <p className="mt-3 max-w-md text-sm leading-6 text-[#b8a58a]">
                    Manage your Maa Baglamukhi website gallery and keep your
                    visitors updated with beautiful photos and videos.
                  </p>

                  <button
                    onClick={() => setActiveTab("Gallery")}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#d6ad62] px-5 py-3 text-sm font-bold text-[#100904] transition hover:bg-[#e6c27d]"
                  >
                    Manage Gallery <ArrowUpRight size={17} />
                  </button>
                </div>

                <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border border-white/10" />
                <div className="pointer-events-none absolute -right-2 -top-12 h-48 w-48 rounded-full border border-[#d6ad62]/30" />

              </div>

              {/* Stats */}
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

                <div className="rounded-2xl border border-[#3b2a1b] bg-[#21170f] p-6 shadow-lg">
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl border border-[#59432b] bg-[#302315] p-3 text-[#d6ad62]">
                      <Images size={22} />
                    </div>
                    <span className="text-xs text-[#b8a58a]">
                      Gallery
                    </span>
                  </div>

                  <p className="mt-5 text-3xl font-bold text-[#f3e4ca]">
                    {loading ? "..." : photos.length}
                  </p>

                  <p className="mt-1 text-sm text-[#b8a58a]">
                    Files saved in Cloudinary
                  </p>
                </div>

                <div className="rounded-2xl border border-[#3b2a1b] bg-[#21170f] p-6 shadow-lg">
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl border border-[#59432b] bg-[#302315] p-3 text-[#d6ad62]">
                      <ImageIcon size={22} />
                    </div>
                    <span className="text-xs text-[#b8a58a]">
                      Images
                    </span>
                  </div>

                  <p className="mt-5 text-3xl font-bold text-[#f3e4ca]">
                    {loading ? "..." : imageCount}
                  </p>

                  <p className="mt-1 text-sm text-[#b8a58a]">
                    Saved photos
                  </p>
                </div>

                <div className="rounded-2xl border border-[#3b2a1b] bg-[#21170f] p-6 shadow-lg sm:col-span-2 xl:col-span-1">
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl border border-[#59432b] bg-[#302315] p-3 text-[#e6c27d]">
                      <Film size={22} />
                    </div>
                    <span className="text-xs text-[#b8a58a]">
                      Videos
                    </span>
                  </div>

                  <p className="mt-5 text-3xl font-bold text-[#f3e4ca]">
                    {loading ? "..." : videoCount}
                  </p>

                  <p className="mt-1 text-sm text-[#b8a58a]">
                    Saved videos
                  </p>
                </div>

              </div>

              {/* Quick Actions */}
              <div className="mt-8 rounded-2xl border border-[#3b2a1b] bg-[#21170f] p-6 shadow-lg">

                <h3 className="text-lg font-bold text-[#f3e4ca]">
                  Quick Actions
                </h3>

                <p className="mt-1 text-sm text-[#b8a58a]">
                  Quickly access the tools you need.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">

                  <button
                    onClick={() => {
                      setActiveTab("Gallery");
                      setShowUpload(true);
                    }}
                    className="flex items-center gap-4 rounded-xl border border-[#59432b] bg-[#17100a] p-5 text-left transition hover:border-[#d6ad62] hover:bg-[#302315]"
                  >
                    <div className="rounded-xl border border-[#80643a] bg-[#302315] p-3 text-[#d6ad62]">
                      <ImagePlus size={22} />
                    </div>

                    <div>
                      <p className="font-bold text-[#f3e4ca]">
                        Add Gallery Photos & Videos
                      </p>
                      <p className="mt-1 text-xs text-[#b8a58a]">
                        Upload files from your computer
                      </p>
                    </div>

                    <ArrowUpRight className="ml-auto text-[#d6ad62]" size={18} />
                  </button>

                  <Link
                    href="/gallery"
                    target="_blank"
                    className="flex items-center gap-4 rounded-xl border border-[#59432b] bg-[#17100a] p-5 transition hover:border-[#d6ad62] hover:bg-[#302315]"
                  >
                    <div className="rounded-xl border border-[#80643a] bg-[#302315] p-3 text-[#d6ad62]">
                      <Eye size={22} />
                    </div>

                    <div>
                      <p className="font-bold text-[#f3e4ca]">
                        View Website Gallery
                      </p>
                      <p className="mt-1 text-xs text-[#b8a58a]">
                        Open the public gallery page
                      </p>
                    </div>

                    <ArrowUpRight className="ml-auto text-[#d6ad62]" size={18} />
                  </Link>

                </div>
              </div>
            </>
          )}

          {/* Gallery Tab */}
          {activeTab === "Gallery" && (
            <>

              {/* Gallery Header */}
              <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                <div>
                  <h2 className="text-xl font-bold text-[#f3e4ca]">
                    Gallery Management
                  </h2>

                  <p className="mt-1 text-sm text-[#b8a58a]">
                    Upload and manage your permanent website gallery files.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">

                  <button
                    onClick={loadGallery}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#59432b] bg-[#21170f] px-4 py-3 text-sm font-semibold text-[#f3e4ca] transition hover:border-[#d6ad62] hover:bg-[#302315] disabled:opacity-50"
                  >
                    <RefreshCw
                      size={17}
                      className={loading ? "animate-spin" : ""}
                    />
                    Refresh
                  </button>

                  <button
                    onClick={() => setShowUpload(true)}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#d6ad62] px-5 py-3 text-sm font-bold text-[#100904] shadow-sm transition hover:bg-[#e6c27d]"
                  >
                    <Plus size={19} />
                    Add Photos / Videos
                  </button>

                </div>
              </div>

              {/* Search and Count */}
              <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-[#3b2a1b] bg-[#21170f] p-4 shadow-lg sm:flex-row sm:items-center sm:justify-between">

                <div className="relative w-full sm:max-w-sm">
                  <Search
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#b8a58a]"
                    size={18}
                  />

                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search photos or videos..."
                    className="w-full rounded-xl border border-[#59432b] bg-[#17100a] py-3 pl-10 pr-4 text-sm text-[#f3e4ca] outline-none transition placeholder:text-[#80643a] focus:border-[#d6ad62]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm text-[#b8a58a]">
                  <span>
                    Total Files:{" "}
                    <strong className="text-[#d6ad62]">
                      {photos.length}
                    </strong>
                  </span>

                  <span>
                    Images:{" "}
                    <strong className="text-[#d6ad62]">
                      {imageCount}
                    </strong>
                  </span>

                  <span>
                    Videos:{" "}
                    <strong className="text-[#d6ad62]">
                      {videoCount}
                    </strong>
                  </span>
                </div>

              </div>

              {/* Loading */}
              {loading ? (
                <div className="flex min-h-[350px] items-center justify-center rounded-2xl border border-[#3b2a1b] bg-[#21170f]">
                  <div className="flex flex-col items-center gap-3 text-[#d6ad62]">
                    <RefreshCw size={30} className="animate-spin" />
                    <p className="text-sm font-semibold text-[#b8a58a]">
                      Loading saved gallery...
                    </p>
                  </div>
                </div>
              ) : filteredPhotos.length > 0 ? (

                /* Photo / Video Grid */
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">

                  {filteredPhotos.map((photo) => (
                    <div
                      key={photo.id}
                      className="group overflow-hidden rounded-2xl border border-[#3b2a1b] bg-[#21170f] shadow-lg transition hover:-translate-y-1 hover:border-[#80643a] hover:shadow-2xl"
                    >

                      <div className="relative aspect-[4/3] overflow-hidden bg-[#17100a]">

                        {renderMedia(photo)}

                        <div className="absolute left-3 top-3 flex items-center gap-1 rounded-lg border border-[#80643a] bg-[#100904]/90 px-2.5 py-1.5 text-[10px] font-bold text-[#e6c27d] shadow">
                          {photo.resourceType === "video" ? (
                            <>
                              <FileVideo size={13} />
                              VIDEO
                            </>
                          ) : (
                            <>
                              <ImageIcon size={13} />
                              IMAGE
                            </>
                          )}
                        </div>

                        <button
                          onClick={() => setDeleteId(photo.id)}
                          aria-label={`Delete ${photo.name}`}
                          className="absolute right-3 top-3 rounded-xl border border-red-900/60 bg-[#21170f]/95 p-2 text-red-400 shadow-md transition hover:bg-red-950 hover:text-red-300"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>

                      <div className="p-4">

                        <p className="truncate text-sm font-bold text-[#f3e4ca]">
                          {photo.name}
                        </p>

                        <div className="mt-2 flex justify-between gap-2 text-xs text-[#b8a58a]">
                          <span>{photo.size}</span>
                          <span>{photo.date}</span>
                        </div>

                      </div>

                    </div>
                  ))}

                </div>
              ) : (

                /* Empty State */
                <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#59432b] bg-[#21170f] px-5 text-center">

                  <div className="mb-5 rounded-2xl border border-[#80643a] bg-[#302315] p-5 text-[#d6ad62]">
                    <Images size={35} />
                  </div>

                  <h3 className="text-lg font-bold text-[#f3e4ca]">
                    {search
                      ? "No matching files found"
                      : "Your gallery is empty"}
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-6 text-[#b8a58a]">
                    {search
                      ? "Try another search term."
                      : "Add your temple, pooja and havan photos or videos to get started."}
                  </p>

                  {!search && (
                    <button
                      onClick={() => setShowUpload(true)}
                      className="mt-6 flex items-center gap-2 rounded-xl bg-[#d6ad62] px-5 py-3 text-sm font-bold text-[#100904] transition hover:bg-[#e6c27d]"
                    >
                      <Upload size={17} />
                      Upload Files
                    </button>
                  )}

                </div>
              )}

            </>
          )}

        </div>
      </main>

      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">

          <div className="my-8 w-full max-w-xl rounded-3xl border border-[#59432b] bg-[#21170f] p-6 shadow-2xl sm:p-8">

            <div className="mb-6 flex items-center justify-between">

              <div>
                <h3 className="text-xl font-bold text-[#f3e4ca]">
                  Add Gallery Photos & Videos
                </h3>

                <p className="mt-1 text-sm text-[#b8a58a]">
                  Files will be permanently saved to Cloudinary.
                </p>
              </div>

              <button
                onClick={() => {
                  if (!uploading) {
                    setShowUpload(false);
                    setSelectedFiles([]);
                  }
                }}
                disabled={uploading}
                className="rounded-xl border border-[#59432b] bg-[#302315] p-2 text-[#b8a58a] transition hover:bg-[#3a2a17] hover:text-[#f3e4ca] disabled:opacity-40"
                aria-label="Close upload dialog"
              >
                <X size={20} />
              </button>

            </div>

            {/* Upload Area */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="flex w-full flex-col items-center rounded-2xl border-2 border-dashed border-[#80643a] bg-[#17100a] px-5 py-10 text-center transition hover:border-[#d6ad62] hover:bg-[#302315] disabled:opacity-50"
            >

              <div className="mb-4 rounded-2xl border border-[#80643a] bg-[#302315] p-4 text-[#d6ad62]">
                <CloudUpload size={29} />
              </div>

              <p className="font-bold text-[#f3e4ca]">
                Click to select photos or videos
              </p>

              <p className="mt-2 text-xs text-[#b8a58a]">
                JPG, PNG, WEBP, MP4, MOV · Maximum 10 MB per file
              </p>

            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              multiple
              hidden
              onChange={(e) => handleFileSelect(e.target.files)}
            />

            {/* Selected Files */}
            {previews.length > 0 && (
              <div className="mt-6">

                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-bold text-[#f3e4ca]">
                    Selected Files ({previews.length})
                  </p>

                  <button
                    onClick={() => setSelectedFiles([])}
                    disabled={uploading}
                    className="text-xs font-semibold text-red-400 hover:text-red-300 disabled:opacity-40"
                  >
                    Clear all
                  </button>
                </div>

                <div className="grid max-h-56 grid-cols-3 gap-3 overflow-y-auto">

                  {previews.map((url, index) => {
                    const file = selectedFiles[index];

                    if (!file) return null;

                    return (
                      <div
                        key={`${file.name}-${index}`}
                        className="relative"
                      >

                        <div className="aspect-square overflow-hidden rounded-xl border border-[#59432b] bg-[#17100a]">

                          {file.type.startsWith("video/") ? (
                            <video
                              src={url}
                              muted
                              playsInline
                              preload="metadata"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <img
                              src={url}
                              alt={file.name}
                              className="h-full w-full object-cover"
                            />
                          )}

                        </div>

                        <div className="mt-1">
                          <p className="truncate text-[10px] font-semibold text-[#d2bea0]">
                            {file.name}
                          </p>
                          <p className="text-[10px] text-[#80643a]">
                            {(file.size / (1024 * 1024)).toFixed(2)} MB
                          </p>
                        </div>

                        <button
                          onClick={() => removeSelectedFile(index)}
                          disabled={uploading}
                          className="absolute right-1 top-1 rounded-lg border border-[#59432b] bg-[#21170f] p-1.5 text-red-400 shadow transition hover:bg-red-950 disabled:opacity-40"
                          aria-label={`Remove ${file.name}`}
                        >
                          <X size={14} />
                        </button>

                      </div>
                    );
                  })}

                </div>
              </div>
            )}

            {/* Upload Progress */}
            {uploading && (
              <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#59432b] bg-[#17100a] p-4 text-sm text-[#e6c27d]">
                <RefreshCw size={19} className="animate-spin" />
                Uploading files to Cloudinary. Please wait...
              </div>
            )}

            {/* Modal Actions */}
            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

              <button
                onClick={() => {
                  if (!uploading) {
                    setShowUpload(false);
                    setSelectedFiles([]);
                  }
                }}
                disabled={uploading}
                className="rounded-xl border border-[#59432b] px-5 py-3 text-sm font-semibold text-[#b8a58a] transition hover:bg-[#302315] hover:text-[#f3e4ca] disabled:opacity-40"
              >
                Cancel
              </button>

              <button
                onClick={handleUpload}
                disabled={!selectedFiles.length || uploading}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#d6ad62] px-6 py-3 text-sm font-bold text-[#100904] transition hover:bg-[#e6c27d] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {uploading ? (
                  <>
                    <RefreshCw size={17} className="animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload size={17} />
                    Upload {selectedFiles.length > 0 ? `(${selectedFiles.length})` : "Files"}
                  </>
                )}
              </button>

            </div>

          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteId && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">

          <div className="w-full max-w-sm rounded-3xl border border-[#59432b] bg-[#21170f] p-7 text-center shadow-2xl">

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-red-900/60 bg-[#321a16] text-red-400">
              <Trash2 size={25} />
            </div>

            <h3 className="text-lg font-bold text-[#f3e4ca]">
              Delete this file?
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#b8a58a]">
              This file will be permanently removed from Cloudinary and your website gallery.
            </p>

            <div className="mt-7 flex gap-3">

              <button
                onClick={() => setDeleteId(null)}
                disabled={deleting}
                className="flex-1 rounded-xl border border-[#59432b] px-4 py-3 text-sm font-semibold text-[#b8a58a] transition hover:bg-[#302315] disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={() => handleDelete(deleteId)}
                disabled={deleting}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-red-500 disabled:opacity-50"
              >
                {deleting ? (
                  <>
                    <RefreshCw size={15} className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  "Delete"
                )}
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
