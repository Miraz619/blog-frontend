"use client";

import Link from "next/link";
import { User, Settings, LogOut } from "lucide-react";
import { logout } from "@/service/logout";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type NavbarProps = {
  user: any;
};

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({ user }: NavbarProps) {
//   console.log(user);
 const router = useRouter();

const handleUserMenuAction = async (action: string) => {
  if (action === "logout") {
    await logout();

    toast.success("User Logged Out Successfully!");

    router.push("/login");
  }
};
  return (
    <nav className="border-b">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/">
          <span className="text-2xl font-bold">
            NextJs Press
          </span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium"
            >
              {item.label}
            </Link>
          ))}
        </div>

       {user.success ? (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="outline" size="icon">
        <User className="h-4 w-4" />
      </Button>
    </DropdownMenuTrigger>

    <DropdownMenuContent align="end">
      <DropdownMenuLabel>
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium">
            {user.data?.profile.name}
          </p>

          <p className="text-xs text-muted-foreground">
            {user.data?.profile.email}
          </p>
        </div>
      </DropdownMenuLabel>

      <DropdownMenuSeparator />

      <DropdownMenuItem>
        <User className="mr-2 h-4 w-4" />
        Profile
      </DropdownMenuItem>

      <DropdownMenuItem>
        <Settings className="mr-2 h-4 w-4" />
        Settings
      </DropdownMenuItem>

      <DropdownMenuSeparator />

     <DropdownMenuItem
  onClick={async () => {
    await handleUserMenuAction("logout");
  }}
>
  <LogOut className="mr-2 h-4 w-4" />
  Logout
</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
) : (
  <Link href="/login">
    <Button className="cursor-pointer">Login</Button>
  </Link>
)}
      </div>
    </nav>
  );
}