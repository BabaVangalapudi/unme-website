export type ThemeId = "forest" | "midnight" | "daylight";
export type LegalKind = "terms" | "privacy";

export interface ScreenItem {
  id: string;
  title: string;
  desc: string;
  src: string;
  alt: string;
}

export const THEME_COLORS: Record<ThemeId, string> = {
  forest: "#0d100f",
  midnight: "#0a0f17",
  daylight: "#f4f7f5",
};

export const THEMES: { id: ThemeId; name: string; subtitle: string; swatchClass: string }[] = [
  { id: "forest", name: "Forest", subtitle: "Emerald dark", swatchClass: "swatch-forest" },
  { id: "midnight", name: "Midnight", subtitle: "Ocean dark", swatchClass: "swatch-midnight" },
  { id: "daylight", name: "Daylight", subtitle: "Clean light", swatchClass: "swatch-daylight" },
];

export const SCREENSHOTS: ScreenItem[] = [
  {
    id: "login",
    title: "Sign in",
    desc: "Email or Google Auth in one clean sheet.",
    src: "/assets/screenshots/login.jpg",
    alt: "UnME Sign in screen",
  },
  {
    id: "signup",
    title: "Create account",
    desc: "Sign up, then claim a unique private handle.",
    src: "/assets/screenshots/signup.jpg",
    alt: "UnME Create account screen",
  },
  {
    id: "inbox",
    title: "Chats inbox",
    desc: "Unread filters, favorites, read ticks, and search.",
    src: "/assets/screenshots/homescreen.png",
    alt: "UnME Chats inbox screen",
  },
  {
    id: "connect",
    title: "Connect & invites",
    desc: "Expiring invite codes or exact-handle requests.",
    src: "/assets/screenshots/coonect.jpg",
    alt: "UnME Connect and invite codes screen",
  },
  {
    id: "avatars",
    title: "Custom avatars",
    desc: "Choose from built-in illustrated display pictures.",
    src: "/assets/screenshots/dp_change.jpg",
    alt: "UnME Display picture picker screen",
  },
  {
    id: "settings",
    title: "Settings & control",
    desc: "3 themes, encryption info, block list, and full erasure.",
    src: "/assets/screenshots/settings.jpg",
    alt: "UnME Settings and themes screen",
  },
];

export const FAQS: { question: string; answer: string }[] = [
  {
    question: "Do I still get notifications when the app is closed?",
    answer:
      "Yes. UnME runs a quiet Android background sync service that marks incoming messages as delivered and sends private alerts for new messages, friend requests, and accepted requests even when the app is swiped away. On phones with aggressive battery saving, set UnME’s battery mode to Unrestricted and avoid Force stop.",
  },
  {
    question: "Can strangers find my email or username?",
    answer:
      "No. There is no public user list or search directory. Your email is handled only by Firebase Authentication and never written to Firestore. People can only reach you if they have your expiring invite code or your exact handle.",
  },
  {
    question: "What happens when I delete my account?",
    answer:
      "From Settings → Delete account, UnME permanently erases your Firebase login, profile, handle, invite codes, friend links on both sides, requests, block list, presence status, every direct message sent or received, and all local encryption keys.",
  },
  {
    question: "Is there an iPhone / iOS version?",
    answer:
      "UnME is currently built and tested for Android. You can install the signed APK directly on Android devices.",
  },
  {
    question: "Are there any ads, trackers, or subscriptions?",
    answer:
      "No. UnME includes zero ads, zero analytics SDKs, and zero location tracking. Your theme, avatar selection, and encryption keys stay on your device.",
  },
];

export const LEGAL_CONTENT: Record<LegalKind, { title: string; sections: [string, string][] }> = {
  terms: {
    title: "Terms & Conditions",
    sections: [
      ["1. Acceptance", "By creating an account or using UnME, you agree to these terms."],
      [
        "2. Accounts & handles",
        "Sign in with email/password or Google Sign-In and choose a unique handle (3–24 lowercase letters, digits, or underscores). No public directory exists.",
      ],
      [
        "3. Invite-only connections",
        "You connect only via expiring invite codes or accepted friend requests. Removing or blocking disables messaging immediately on both sides.",
      ],
      [
        "4. Ephemeral encrypted messaging",
        "Messages are encrypted on-device with X25519 + AES-256-GCM and expire within 24 hours, or immediately after reading in Burn mode.",
      ],
      [
        "5. Account deletion",
        "Settings → Delete account erases your Firebase login, profile, handle, invites, friend edges, requests, block list, presence, direct messages, and local keys.",
      ],
    ],
  },
  privacy: {
    title: "Privacy Policy",
    sections: [
      [
        "1. Authentication",
        "Handled by Firebase Authentication. Your email is never stored in Firestore profiles or shown to other users.",
      ],
      [
        "2. Private Firestore rules",
        "Profiles are owner-only. Handle lookups and invite codes cannot be listed. Presence is visible strictly to mutual friends.",
      ],
      [
        "3. End-to-end encryption",
        "Private X25519 keys never leave your device. Cloud Firestore only stores AES-256-GCM ciphertext.",
      ],
      [
        "4. Private notifications",
        'Lockscreen notifications display only generic text ("New message", "New friend request", "Friend request accepted") without leaking sender names or content.',
      ],
      ["5. Zero tracking", "No ads, analytics SDKs, or location tracking are included."],
    ],
  },
};

export const DOWNLOAD_APK_URL = "https://github.com/BabaVangalapudi";
export const SAMPLE_INVITE_CODE = "UNME-7K4M9P";
