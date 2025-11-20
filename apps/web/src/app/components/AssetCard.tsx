/* eslint-disable @next/next/no-img-element */
"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import { Asset } from "../lib/types";

type Props = { asset: Asset; onShare: (id: string) => void };

function fmtBytes(n: number) {
  if (!n) return "0 B";
  const k = 1024,
    units = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(n) / Math.log(k));
  return `${(n / Math.pow(k, i)).toFixed(1)} ${units[i]}`;
}

export default function AssetCard({ asset, onShare }: Props) {
  const [thumb, setThumb] = useState<string | null>(null);

  useEffect(() => {
    if (asset.isImage) {
      axios
        .get(`${process.env.NEXT_PUBLIC_API}/api/assets/${asset.id}/thumb`, {
          headers: { "X-User-Id": "demo-user" },
        })
        .then((res) => setThumb(res.data.url))
        .catch(() => setThumb(null));
    }
  }, [asset]);

  return (
    <div className="card bg-base-100 shadow-md">
      <figure className="aspect-video overflow-hidden bg-base-200">
        {asset.isImage && thumb ? (
          <img
            src={thumb}
            alt={asset.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl">
            📄
          </div>
        )}
      </figure>
      <div className="card-body p-4">
        <h2 className="card-title text-sm truncate" title={asset.name}>
          {asset.name}
        </h2>
        <p className="text-xs opacity-70">
          {fmtBytes(asset.size)} · {new Date(asset.createdAt).toLocaleString()}
        </p>
        <div className="card-actions justify-end mt-2">
          <button className="btn btn-sm" onClick={() => onShare(asset.id)}>
            Share
          </button>
        </div>
      </div>
    </div>
  );
}
