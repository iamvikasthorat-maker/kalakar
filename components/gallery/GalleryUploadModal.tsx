"use client";

import { X, UploadCloud, ShieldCheck } from "lucide-react";
import GalleryUploader from "./GalleryUploader";

interface GalleryUploadModalProps {
  open: boolean;
  onClose: () => void;
}

export default function GalleryUploadModal({
  open,
  onClose,
}: GalleryUploadModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-5">

      <div className="w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* Header */}

        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600 p-8 text-white">

          <div className="flex items-start justify-between">

            <div>

              <h2 className="text-3xl font-bold">
                Upload Portfolio
              </h2>

              <p className="mt-2 text-indigo-100">
                Showcase your best work and attract more customers.
              </p>

            </div>

            <button
              onClick={onClose}
              className="rounded-lg p-2 transition hover:bg-white/10"
            >
              <X />
            </button>

          </div>

        </div>

        {/* Body */}

        <div className="p-8">

          <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 p-12 text-center">

            <UploadCloud
              size={70}
              className="mx-auto text-indigo-600"
            />

            <h3 className="mt-6 text-2xl font-bold">
              Drag & Drop your files
            </h3>

            <p className="mt-3 text-slate-500">
              Images and videos supported.
            </p>

            <div className="mt-8 flex justify-center">
              <GalleryUploader
                onUploaded={() => {
                onClose();
             }}
            />
            </div>

          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">

            <Feature
              title="Images"
              text="JPG • PNG • WEBP • GIF"
            />

            <Feature
              title="Videos"
              text="MP4 • MOV • WEBM"
            />

            <Feature
              title="Secure"
              text="Cloudinary Protected"
            />

          </div>

          <div className="mt-8 flex items-center gap-3 rounded-xl bg-green-50 p-4">

            <ShieldCheck className="text-green-600" />

            <div>

              <div className="font-semibold">
                Secure Upload
              </div>

              <div className="text-sm text-slate-500">
                Your files are stored securely.
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

function Feature({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border bg-white p-5">

      <div className="font-semibold">
        {title}
      </div>

      <div className="mt-2 text-sm text-slate-500">
        {text}
      </div>

    </div>
  );
}