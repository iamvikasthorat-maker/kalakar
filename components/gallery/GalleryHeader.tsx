"use client";

import { useState } from "react";
import {
  FolderOpen,
  Images,
  Video,
  ImagePlus,
} from "lucide-react";

import GalleryUploadModal from "./GalleryUploadModal";

interface GalleryHeaderProps {
  total: number;
  images: number;
  videos: number;
}

export default function GalleryHeader({
  total,
  images,
  videos,
}: GalleryHeaderProps) {
  const [openUpload, setOpenUpload] = useState(false);

  return (
    <>
      <div className="mb-8 rounded-2xl border bg-white p-6 shadow-sm">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Portfolio Gallery
            </h2>

            <p className="mt-2 text-slate-500">
              Showcase your best work to attract more customers.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOpenUpload(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-xl"
          >
            <ImagePlus size={20} />
            Upload Photos & Videos
          </button>

        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">

          <StatCard
            icon={<FolderOpen size={24} />}
            label="Total Media"
            value={total}
          />

          <StatCard
            icon={<Images size={24} />}
            label="Images"
            value={images}
          />

          <StatCard
            icon={<Video size={24} />}
            label="Videos"
            value={videos}
          />

        </div>

      </div>

      <GalleryUploadModal
        open={openUpload}
        onClose={() => setOpenUpload(false)}
      />
    </>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-xl bg-slate-50 p-5 transition hover:bg-slate-100">
      <div className="mb-3 text-purple-600">
        {icon}
      </div>

      <div className="text-2xl font-bold">
        {value}
      </div>

      <div className="text-sm text-slate-500">
        {label}
      </div>
    </div>
  );
}