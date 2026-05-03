import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Discord Voice Transcriber – Real-time Transcription for Discord",
  description: "Transcribe Discord voice channels in real-time with speaker identification, searchable history, and automatic meeting notes. $12/mo."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e277ead8-a0b6-43b2-bca9-e537c8acf135"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
