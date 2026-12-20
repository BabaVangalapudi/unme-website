"use client";

import { useState } from "react";

type TimerMode = "24h" | "burn";

export function VanishPreview() {
  const [mode, setMode] = useState<TimerMode>("24h");

  return (
    <section className="section">
      <div className="container vanish-split">
        <div className="vanish-copy">
          <h2>Auto-deleting messages</h2>
          <p>
            Choose how long a message sticks around right from the top of every chat. Standard
            chats expire automatically within 24 hours. Switch to Burn mode for sensitive messages
            that are deleted from Firestore the moment your friend reads them and closes the chat.
          </p>
          <div className="mode-switch" role="group" aria-label="Message timer preview">
            <button
              type="button"
              className={`mode-btn${mode === "24h" ? " is-active" : ""}`}
              aria-pressed={mode === "24h"}
              onClick={() => setMode("24h")}
            >
              24h auto-delete
            </button>
            <button
              type="button"
              className={`mode-btn${mode === "burn" ? " is-active" : ""}`}
              aria-pressed={mode === "burn"}
              onClick={() => setMode("burn")}
            >
              Burn after reading
            </button>
          </div>
        </div>

        <div className="glass-card vanish-preview" id="vanish-preview" data-mode={mode}>
          <div className="vp-head">
            <img src="/assets/avatars/avatar_6.jpg" alt="" />
            <div>
              <strong>kiran</strong>
              <span>Online</span>
            </div>
            <span className="vp-pill" id="vp-pill">
              {mode === "burn" ? "Burn" : "24h"}
            </span>
          </div>
          <div className="vp-bubble vp-peer">Did you see the door code?</div>
          <div className="vp-bubble vp-mine">
            <span id="vp-msg">
              {mode === "burn"
                ? "Sending it now — disappears immediately after reading."
                : "Sending it over — this clears automatically in 24 hours."}
            </span>
            <small id="vp-meta">
              {mode === "burn"
                ? "Today · Delivered · Burns after reading"
                : "Today · Delivered · Auto-deletes in 24h"}
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}
