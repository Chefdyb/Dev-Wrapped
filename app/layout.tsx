import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/fira-sans-extra-condensed/800.css";
import "@fontsource/fira-sans-extra-condensed/800-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dev Wrapped | Desmond Botchway, software engineer",
  description:
    "Full-stack software engineer in Ghana working in C#, .NET, SQL Server and Next.js. My year in code, mapped out.",
};

export const viewport: Viewport = {
  themeColor: "#d8f4f4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
