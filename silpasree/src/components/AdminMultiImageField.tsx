"use client";

import { ClipboardEvent, useRef, useState } from "react";
import { Upload, X, Plus } from "lucide-react";

interface AdminMultiImageFieldProps {
  label: string;
  values: string[];
  folder?: string;
  onChange: (urls: string[]) => void;
  onUploadFile: (file: File, folder: string) => Promise<string | null>;
}

export function AdminMultiImageField({
  label,
  values,
  folder = "hero",
  onChange,
  onUploadFile,
}: AdminMultiImageFieldProps) {
  const [showPicker, setShowPicker] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  async function handleFiles(files: File[]) {
    if (!files.length) return;
    setUploading(true);
    try {
      const added: string[] = [];
      for (const file of files) {
        const url = await onUploadFile(file, folder);
        if (url) added.push(url);
      }
      if (added.length) {
        onChange([...values, ...added]);
        setShowPicker(false);
      }
    } finally {
      setUploading(false);
    }
  }

  async function handlePaste(e: ClipboardEvent<HTMLDivElement>) {
    const items = Array.from(e.clipboardData?.items || []);
    const imageFiles = items
      .filter((item) => item.type.startsWith("image/"))
      .map((item) => item.getAsFile())
      .filter((f): f is File => Boolean(f));

    if (imageFiles.length > 0) {
      e.preventDefault();
      await handleFiles(imageFiles);
    }
  }

  return (
    <div className="admin-field full" onPaste={handlePaste}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <label>{label}</label>
        <button
          type="button"
          className="btn-sm gold"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "8px 14px",
            fontSize: 12,
          }}
          onClick={() => setShowPicker((prev) => !prev)}
        >
          <Plus size={14} /> Add New Image
        </button>
      </div>

      {showPicker && (
        <div
          style={{
            border: "1px solid #D6AE50",
            background: "#fff",
            padding: 14,
            display: "grid",
            gap: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <strong style={{ fontSize: 12 }}>Select Image to Add</strong>
            <button
              type="button"
              className="btn-sm"
              onClick={() => setShowPicker(false)}
            >
              Close
            </button>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              style={{ display: "none" }}
              onChange={async (e) => {
                const files = Array.from(e.target.files || []);
                await handleFiles(files);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              className="btn-sm gold"
              style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
            >
              <Upload size={13} />
              {uploading ? "Uploading…" : "Choose Image from Device"}
            </button>
            <span style={{ fontSize: 12, color: "#6e685d" }}>
              or press <strong>Ctrl+V</strong> to paste an image
            </span>
          </div>
        </div>
      )}

      <div
        style={{
          border: "1px solid #ded6c5",
          padding: 12,
          background: "#fbfaf7",
          display: "grid",
          gap: 10,
        }}
      >
        <span style={{ fontSize: 11, color: "#6e685d", fontWeight: 500 }}>
          Currently Added Images ({values.length})
        </span>

        {values.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
              gap: 10,
            }}
          >
            {values.map((url, idx) => (
              <div
                key={`${url}-${idx}`}
                style={{
                  position: "relative",
                  border: "1px solid #ded6c5",
                  background: "#fff",
                }}
              >
                <img
                  src={url}
                  alt={`Slide ${idx + 1}`}
                  style={{ width: "100%", height: 110, objectFit: "cover" }}
                />
                <span
                  style={{
                    position: "absolute",
                    top: 6,
                    left: 6,
                    background: "rgba(16,16,16,.82)",
                    color: "#D6AE50",
                    fontSize: 10,
                    padding: "2px 7px",
                  }}
                >
                  #{idx + 1}
                </span>
                <button
                  type="button"
                  aria-label={`Remove slide ${idx + 1}`}
                  onClick={() => onChange(values.filter((_, i) => i !== idx))}
                  style={{
                    position: "absolute",
                    top: 6,
                    right: 6,
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    border: 0,
                    background: "rgba(155,34,34,.92)",
                    color: "#fff",
                    display: "grid",
                    placeItems: "center",
                    cursor: "pointer",
                  }}
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div
            style={{
              padding: 18,
              textAlign: "center",
              background: "#efeae0",
              color: "#6e685d",
              fontSize: 12,
            }}
          >
            No images added yet. Click &ldquo;Add New Image&rdquo; above to select an image.
          </div>
        )}
      </div>
    </div>
  );
}
