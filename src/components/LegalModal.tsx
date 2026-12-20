"use client";

import { useEffect, useRef } from "react";
import { LEGAL_CONTENT, LegalKind } from "@/data/content";

interface LegalModalProps {
  kind: LegalKind | null;
  onClose: () => void;
}

export function LegalModal({ kind, onClose }: LegalModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!kind) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [kind, onClose]);

  if (!kind) return null;
  const data = LEGAL_CONTENT[kind];

  return (
    <div
      className="modal-backdrop"
      id="legal-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel glass-card modal-legal">
        <div className="modal-head">
          <h3 id="legal-modal-title">{data.title}</h3>
          <button
            ref={closeRef}
            type="button"
            className="icon-close"
            id="legal-modal-close"
            aria-label="Close"
            onClick={onClose}
          >
            &times;
          </button>
        </div>
        <div className="legal-body" id="legal-modal-body">
          {data.sections.map(([heading, body]) => (
            <div key={heading}>
              <h4>{heading}</h4>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
