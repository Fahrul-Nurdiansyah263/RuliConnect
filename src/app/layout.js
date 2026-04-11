import { Geist, Geist_Mono, Fira_Sans, Syne } from "next/font/google";
import "./globals.css";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const firaSans = Fira_Sans({
  variable: "--font-fira-sans",
  subsets: ["latin"],
  weight: ['400', '600', '700'],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ['700', '800'],
});

export const metadata = {
  title: {
    default: "RuliConnect",
    template: "%s | RuliConnect"
  },
  description: "Platform social media mini",
   icons: {
    icon: [
      { url: "/pyromaniac.png", type: "image/png" },
    ],
    shortcut: "/pyromaniac.png",
    apple: "/pyromaniac.png",
  },
};



export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${firaSans.variable} ${syne.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
