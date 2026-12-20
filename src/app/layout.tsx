import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UnME — Private, invite-only chat for Android",
  description:
    "End-to-end encrypted, invite-only Android messaging with disappearing chats, private lockscreen alerts, and zero public directory.",
  openGraph: {
    title: "UnME — Private, invite-only chat for Android",
    description:
      "End-to-end encrypted, invite-only Android messaging with disappearing chats, private lockscreen alerts, and zero public directory.",
    type: "website",
  },
  appleWebApp: {
    title: "UnME",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d100f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="forest" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/assets/fonts/PlusJakartaSans-Regular.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/fonts/PlusJakartaSans-Bold.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
