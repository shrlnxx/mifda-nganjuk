"use client";

import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileLines,
  faCircleCheck,
  faCheck,
  faCircleInfo,
} from "@fortawesome/free-solid-svg-icons";
import { getStoredPsbSettings, DEFAULT_PSB_SETTINGS } from "@/lib/data/psbSettings";
import { PsbSyarat } from "@/types";

export default function PsbSyaratCard() {
  const [syaratList, setSyaratList] = useState<PsbSyarat[]>(DEFAULT_PSB_SETTINGS.syaratList);

  useEffect(() => {
    const s = getStoredPsbSettings();
    setSyaratList(s.syaratList);

    const handleUpdate = () => {
      const updated = getStoredPsbSettings();
      setSyaratList(updated.syaratList);
    };
    window.addEventListener("mifda_psb_settings_updated", handleUpdate);
    return () => {
      window.removeEventListener("mifda_psb_settings_updated", handleUpdate);
    };
  }, []);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-surface-container-low border border-surface-container flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <FontAwesomeIcon icon={faFileLines} className="w-4 h-4 text-primary" />
        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
          Ketentuan & Persyaratan Penerimaan Santri
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
        {syaratList.map((item, idx) => (
          <div
            key={item.id || idx}
            className="p-3 bg-surface-container-lowest rounded-xl border border-surface-container flex items-start gap-2.5 text-xs shadow-2xs"
          >
            <div
              className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold ${
                item.wajib
                  ? "bg-primary-fixed text-primary"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              <FontAwesomeIcon icon={faCheck} className="w-2.5 h-2.5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-bold text-slate-900 leading-tight">
                  {item.judul}
                </span>
                {item.wajib && (
                  <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-red-50 text-red-600 border border-red-200">
                    Wajib
                  </span>
                )}
              </div>
              {item.deskripsi && (
                <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                  {item.deskripsi}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

