"use client";

import { ClipboardEvent, useState } from "react";
import { Upload, Copy, Check } from "lucide-react";

interface AdminImageFieldProps {
  label: string;
  value: string;
  folder?: string;
  onChange: (newUrl: string) => void;
  onUploadFile: (file: File, folder: string) => Promise<string | null>;
}

export function AdminImageField({
  label,
  value,
  folder = "gallery",
  onChange,
  onUploadFile,
}: AdminImageFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleFile(file: File) {
    setUploading(true);
    try {
      const url = await onUploadFile(file, folder);
      if (url) onChange(url);
    } finally {
      setUploading(false);
    }
  }

  async function handlePaste(e: ClipboardEvent<HTMLDivElement>) {
    const items = Array.from(e.clipboardData?.items || []);
    const imageItem = items.find((item) => item.type.startsWith("image/"));
    if (imageItem) {
      e.preventDefault();
      const file = imageItem.getAsFile();
      if (file) {
        await handleFile(file);
      }
    }
  }

  return (
    <div className="admin-field" onPaste={handlePaste}>
      <label>{label}</label>
      <div
        style={{
          border: "1px solid #ded6c5",
          padding: 10,
          background: "#fbfaf7",
          display: "grid",
          gap: 10,
        }}
      >
        {value ? (
          <img
            src={value}
            alt={label}
            style={{
              width: "100%",
              height: 150,
              objectFit: "cover",
              border: "1px solid #ded6c5",
            }}
          />
        ) : (
          <div
            style={{
              height: 100,
              display: "grid",
              placeItems: "center",
              background: "#efeae0",
              color: "#6e685d",
              fontSize: 12,
            }}
          >
            No image selected — Upload or Ctrl+V paste an image
          </div>
        )}

        <div className="admin-actions" style={{ alignItems: "center" }}>
          <label
            className="btn-sm gold"
            style={{
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Upload size={13} />
            {uploading ? "Uploading…" : "Add / Upload Image"}
            <input
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (f) await handleFile(f);
              }}
            />
          </label>
          <span style={{ fontSize: 11, color: "#6e685d" }}>
            or press <strong>Ctrl+V</strong> to paste image
          </span>

          {value && (
            <button
              type="button"
              className="btn-sm"
              style={{ display: "inline-flex", alignItems: "center", gap: 5 }}
              onClick={async () => {
                await navigator.clipboard.writeText(value);
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
              }}
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? "Copied" : "Copy"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
