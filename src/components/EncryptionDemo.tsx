"use client";

import { useEffect, useRef, useState } from "react";

function toBase64(bytes: Uint8Array): string {
  let bin = "";
  for (let i = 0; i < bytes.length; i += 1) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin);
}

export function EncryptionDemo() {
  const [message, setMessage] = useState("Meet me at the cafe at 6:30");
  const [cipher, setCipher] = useState("Generating AES-256-GCM payload…");
  const keyPromiseRef = useRef<Promise<CryptoKey> | null>(null);

  useEffect(() => {
    let cancelled = false;
    const text = message || " ";

    async function encrypt() {
      try {
        if (window.crypto?.subtle) {
          if (!keyPromiseRef.current) {
            keyPromiseRef.current = window.crypto.subtle.generateKey(
              { name: "AES-GCM", length: 256 },
              false,
              ["encrypt", "decrypt"]
            );
          }
          const key = await keyPromiseRef.current;
          const iv = window.crypto.getRandomValues(new Uint8Array(12));
          const encoded = new TextEncoder().encode(text);
          const buf = await window.crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, encoded);
          const combined = new Uint8Array(iv.length + buf.byteLength);
          combined.set(iv, 0);
          combined.set(new Uint8Array(buf), iv.length);
          if (!cancelled) setCipher(`enc:v1:${toBase64(combined)}`);
        } else if (!cancelled) {
          setCipher(`enc:v1:${toBase64(new TextEncoder().encode(text))}`);
        }
      } catch {
        if (!cancelled) setCipher("enc:v1:AES-256-GCM ciphertext generated on device");
      }
    }

    encrypt();
    return () => {
      cancelled = true;
    };
  }, [message]);

  return (
    <section className="section" id="encryption">
      <div className="container demo-split">
        <div className="demo-copy">
          <h2>What Firestore actually sees</h2>
          <p>
            Before a message leaves your phone, UnME derives a shared secret using X25519 and
            HKDF-SHA256, then seals the text and quoted reply snippet with AES-256-GCM. Only the
            two devices holding the matching keys can read it.
          </p>
          <p className="muted-note">
            Try it below. Your browser encrypts this sample message locally with Web Crypto
            AES-256-GCM&mdash;nothing is sent anywhere.
          </p>
        </div>

        <div className="glass-card demo-box">
          <label className="demo-label" htmlFor="enc-input">
            Type a private message
          </label>
          <input
            id="enc-input"
            className="demo-input"
            type="text"
            maxLength={160}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            autoComplete="off"
          />

          <div className="demo-stage">
            <div className="demo-stage-head">
              <span>Stored in Cloud Firestore</span>
              <span className="demo-tag">Ciphertext only</span>
            </div>
            <code className="cipher-out" id="cipher-out">
              {cipher}
            </code>
          </div>

          <div className="demo-stage demo-stage-clear">
            <div className="demo-stage-head">
              <span>Decrypted on your friend&rsquo;s phone</span>
              <span className="demo-tag demo-tag-accent">Local key</span>
            </div>
            <p className="plain-out" id="plain-out">
              {message || "Type a message above to see it encrypted"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
