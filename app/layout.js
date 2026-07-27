import "./globals.css";

export const metadata = {
  title: "SESI 80 Anos",
  description: "Mural Vivo — SESI 80 Anos"
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
