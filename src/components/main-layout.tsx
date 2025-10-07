"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, Map, MessageSquare, User, Menu } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { CampusConnectLogo } from "@/components/icons";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Events", icon: Calendar },
  { href: "/map", label: "Map", icon: Map },
  { href: "/feed", label: "Feed", icon: MessageSquare },
  { href: "/profile", label: "Profile", icon: User },
];

function NavLink({
  href,
  label,
  icon: Icon,
  isActive,
}: {
  href: string;
  label: string;
  icon: React.ElementType;
  isActive: boolean;
}) {
  return (
    <Link href={href} legacyBehavior passHref>
      <a
        className={cn(
          "flex flex-col items-center justify-center gap-1 rounded-md p-2 text-sm font-medium transition-colors md:flex-row md:justify-start md:gap-3 md:px-3 md:py-2",
          isActive
            ? "bg-primary/10 text-primary"
            : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
        )}
      >
        <Icon className="h-6 w-6 md:h-5 md:w-5" />
        <span className="text-xs md:text-sm">{label}</span>
      </a>
    </Link>
  );
}

function SidebarNav() {
    const pathname = usePathname();
    return (
        <nav className="flex flex-col gap-2 px-4">
            {navItems.map((item) => (
                <NavLink key={item.href} {...item} isActive={pathname === item.href} />
            ))}
        </nav>
    );
}


export function MainLayout({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  const pathname = usePathname();

  if (isMobile) {
    return (
      <div className="flex flex-col min-h-screen">
        <header className="flex items-center justify-between p-4 border-b bg-card">
          <div className="flex items-center gap-3">
             <CampusConnectLogo className="h-8 w-8 text-primary" />
              <h1 className="font-headline text-xl font-bold">Campus Connect</h1>
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open navigation</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 pt-10 w-64">
                <SidebarNav />
            </SheetContent>
          </Sheet>
        </header>

        <main className="flex-1 bg-background">{children}</main>
        
        <footer className="sticky bottom-0 z-10 border-t bg-card/95 backdrop-blur-sm">
          <nav className="grid grid-cols-4 gap-2 p-2">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                {...item}
                isActive={pathname === item.href}
              />
            ))}
          </nav>
        </footer>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 h-screen w-64 border-r bg-card flex-shrink-0">
        <div className="flex h-full flex-col">
          <header className="flex items-center gap-3 p-4 border-b">
            <CampusConnectLogo className="h-8 w-8 text-primary" />
            <h1 className="font-headline text-xl font-bold">Campus Connect</h1>
          </header>
          <div className="flex-1 py-4">
             <SidebarNav />
          </div>
        </div>
      </aside>
      <main className="flex-1 bg-background overflow-y-auto">{children}</main>
    </div>
  );
}
