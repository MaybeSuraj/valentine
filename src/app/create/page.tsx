"use client";

import { useCallback, useRef, useState } from "react";
import BackgroundScene from "@/components/BackgroundScene";

interface Preview {
  file: File;
  url: string;
}

export default function CreatePage() {
  const [senderName, setSenderName] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [message, setMessage] = useState("");
  const [previews, setPreviews] = useState<Preview[]>([]);
  const [uploading, setUploading] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []);
      if (previews.length + files.length > 4) {
        setError("You can upload a maximum of 4 images");
        return;
      }
      setError(null);
      const newPreviews = files.map((file) => ({
        file,
        url: URL.createObjectURL(file),
      }));
      setPreviews((prev) => [...prev, ...newPreviews]);
      if (fileInputRef.current) fileInputRef.current.value = "";
    },
    [previews.length]
  );

  const removeImage = useCallback((index: number) => {
    setPreviews((prev) => {
      const copy = [...prev];
      URL.revokeObjectURL(copy[index].url);
      copy.splice(index, 1);
      return copy;
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !recipientName.trim() || !message.trim()) {
      setError("Please fill in all fields");
      return;
    }

    setUploading(true);
    setError(null);

    try {
      let imageUrls: string[] = [];

      // Upload images first if any
      if (previews.length > 0) {
        const formData = new FormData();
        previews.forEach((p) => formData.append("files", p.file));

        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        if (!uploadRes.ok) {
          const data = await uploadRes.json();
          throw new Error(data.error || "Failed to upload images");
        }

        const uploadData = await uploadRes.json();
        imageUrls = uploadData.urls;
      }

      // Create valentine
      const res = await fetch("/api/valentine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderName: senderName.trim(),
          recipientName: recipientName.trim(),
          message: message.trim(),
          images: imageUrls,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to create valentine");
      }

      const data = await res.json();
      setGeneratedUrl(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setUploading(false);
    }
  };

  const handleCopy = async () => {
    if (!generatedUrl) return;
    await navigator.clipboard.writeText(generatedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Success view
  if (generatedUrl) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-linear-to-b from-[#ffe4ec] via-[#ffd6e0] to-[#ffc2d1] text-rose-950">
        <BackgroundScene />
        <main className="relative z-10 mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 py-12 text-center">
          <div className="create-card">
            <div className="mb-2 text-5xl">💌</div>
            <h2 className="text-2xl font-bold text-rose-800">
              Your Valentine is Ready!
            </h2>
            <p className="mt-2 text-sm text-rose-600">
              Share this link with {recipientName} to make their day special
            </p>

            <div className="mt-6 flex items-center gap-2 rounded-xl border border-rose-200 bg-white/70 px-4 py-3">
              <p className="flex-1 truncate text-sm font-medium text-rose-700">
                {generatedUrl}
              </p>
              <button
                type="button"
                onClick={handleCopy}
                className="shrink-0 rounded-lg bg-rose-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-rose-600"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={generatedUrl}
                className="rounded-full bg-rose-500 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-rose-600"
              >
                Preview
              </a>
              <button
                type="button"
                onClick={() => {
                  setGeneratedUrl(null);
                  setSenderName("");
                  setRecipientName("");
                  setMessage("");
                  setPreviews([]);
                }}
                className="rounded-full border border-rose-300 bg-white px-6 py-2.5 text-sm font-semibold text-rose-700 shadow-sm transition hover:border-rose-400"
              >
                Create Another
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-b from-[#ffe4ec] via-[#ffd6e0] to-[#ffc2d1] text-rose-950">
      <BackgroundScene />

      <main className="relative z-10 mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 py-12">
        <div className="create-card">
          <div className="mb-1 text-center text-4xl">💝</div>
          <h1 className="text-center text-2xl font-bold text-rose-800 sm:text-3xl">
            Create Your Valentine
          </h1>
          <p className="mt-1 text-center text-sm text-rose-500">
            Craft a personalized message and share it with someone special
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {/* Sender name */}
            <div>
              <label
                htmlFor="senderName"
                className="mb-1.5 block text-sm font-semibold text-rose-700"
              >
                Your Name
              </label>
              <input
                id="senderName"
                type="text"
                maxLength={50}
                placeholder="Enter your name"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="create-input"
              />
            </div>

            {/* Recipient name */}
            <div>
              <label
                htmlFor="recipientName"
                className="mb-1.5 block text-sm font-semibold text-rose-700"
              >
                Their Name
              </label>
              <input
                id="recipientName"
                type="text"
                maxLength={50}
                placeholder="Who is this for?"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="create-input"
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-sm font-semibold text-rose-700"
              >
                Your Message
              </label>
              <textarea
                id="message"
                rows={4}
                maxLength={500}
                placeholder="Write something from the heart..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="create-input resize-none"
              />
              <p className="mt-1 text-right text-xs text-rose-400">
                {message.length}/500
              </p>
            </div>

            {/* Image Upload */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-rose-700">
                Add Photos{" "}
                <span className="font-normal text-rose-400">
                  (optional, max 4)
                </span>
              </label>

              {/* Preview grid */}
              {previews.length > 0 && (
                <div className="mb-3 grid grid-cols-2 gap-3">
                  {previews.map((p, i) => (
                    <div key={i} className="upload-preview-item">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.url}
                        alt={`Upload ${i + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="upload-preview-remove"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {previews.length < 4 && (
                <label className="upload-dropzone">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <span className="text-2xl">📷</span>
                  <span className="text-sm font-medium text-rose-600">
                    Click to add photos
                  </span>
                  <span className="text-xs text-rose-400">
                    {previews.length}/4 uploaded
                  </span>
                </label>
              )}
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={uploading}
              className="create-submit-btn"
            >
              {uploading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="create-spinner" />
                  Creating...
                </span>
              ) : (
                "Create & Get Link 💕"
              )}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
