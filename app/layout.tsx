import "./globals.css";

export const metadata = {
  title: "JobNova · Job Board",
  description: "Job board with recommendations"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
