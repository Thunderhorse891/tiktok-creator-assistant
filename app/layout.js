import "./globals.css";

export const metadata = {
  title: "Still Haven TikTok Video Assistant",
  description: "Production-ready local draft video generation and review workflow"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
