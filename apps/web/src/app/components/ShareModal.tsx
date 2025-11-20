/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState } from "react";
import axios from "axios";

type Props = { assetId: string; onClose: () => void };
export default function ShareModal({ assetId, onClose }: Props) {
  const [password, setPassword] = useState("");
  const [hours, setHours] = useState(24);
  const [max, setMax] = useState<number | "">("");
  const [link, setLink] = useState<string | null>(null);

  async function createShare() {
    const { data } = await axios.post(
      `${process.env.NEXT_PUBLIC_API}/api/shares`,
      {
        assetId,
        password: password || undefined,
        expiresInHours: hours || undefined,
        maxDownloads: max === "" ? undefined : Number(max),
      },
      { headers: { "X-User-Id": "demo-user" } }
    );
    setLink(data.url);
  }

  return (
    <dialog className="modal modal-open">
      <div className="modal-box">
        <h3 className="font-bold text-lg">Create share link</h3>
        <div className="mt-3 space-y-3">
          <label className="form-control">
            <div className="label">
              <span className="label-text">Password (optional)</span>
            </div>
            <input
              className="input input-bordered"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <label className="form-control">
            <div className="label">
              <span className="label-text">Expires in (hours)</span>
            </div>
            <input
              type="number"
              className="input input-bordered"
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              min={1}
              max={720}
            />
          </label>
          <label className="form-control">
            <div className="label">
              <span className="label-text">Max downloads (optional)</span>
            </div>
            <input
              type="number"
              className="input input-bordered"
              value={max as any}
              onChange={(e) =>
                setMax(e.target.value === "" ? "" : Number(e.target.value))
              }
              min={1}
            />
          </label>
          {link ? (
            <div className="alert alert-success text-sm break-all">{link}</div>
          ) : null}
        </div>
        <div className="modal-action">
          <button className="btn" onClick={onClose}>
            Close
          </button>
          <button className="btn btn-primary" onClick={createShare}>
            Create
          </button>
        </div>
      </div>
    </dialog>
  );
}
