import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
          <Link href="/" style={{ marginRight: "10px" }}>
            Home
          </Link>
          <Link href="/checkticket">Check Ticket</Link>
        </nav>

        <main style={{ padding: "20px" }}>{children}</main>
      </body>
    </html>
  );
}