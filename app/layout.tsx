import { Navbar } from "@/components/shared/navbar";
import "./globals.css";
import { Toaster } from "sonner";
import { getMe } from "@/service/getMe";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const user = await getMe();
  // console.log(user);

// console.log(user);
  return (
    <html lang="en">
      <body>
        <Navbar user={user} />
        {children}
        <Toaster />
      </body>
    </html>
  );
}