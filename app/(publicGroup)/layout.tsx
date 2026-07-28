import Link from "next/link";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <header className="border-b p-5">
        <nav className="flex gap-5">
          <Link href="/">Home</Link>
          <Link href="/news">News</Link>
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
        </nav>
      </header>

      <main className="p-5">{children}</main>
    </div>
  );
}