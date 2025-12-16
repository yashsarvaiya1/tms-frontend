"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  DollarSign, 
  Users, 
  UserCheck, 
  Receipt,
  Menu,
  Layers
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { VisuallyHidden } from '@/components/ui/visually-hidden';
import { useState } from 'react';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Fees', href: '/fees', icon: DollarSign },
  { name: 'Students', href: '/students', icon: Users },
  { name: 'Active Students', href: '/active-students', icon: UserCheck },
  { name: 'Batches', href: '/batch', icon: Layers },
  { name: 'Payments', href: '/payments', icon: Receipt },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const NavLinks = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      {navigation.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        
        return (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => setOpen(false)}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:bg-accent",
              mobile ? "text-base" : "text-sm",
              isActive 
                ? "bg-accent text-accent-foreground font-medium" 
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className={cn("h-5 w-5", isActive && "text-primary")} />
            <span>{item.name}</span>
          </Link>
        );
      })}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container flex h-14 sm:h-16 items-center px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg sm:text-xl">
          <LayoutDashboard className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
          <span>Tuition <span className="hidden sm:inline">Management</span></span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex ml-8 gap-1 flex-1">
          <NavLinks />
        </nav>

        {/* Mobile Navigation */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden ml-auto">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 sm:w-80">
            <VisuallyHidden>
              <SheetTitle>Navigation Menu</SheetTitle>
              <SheetDescription>Main navigation menu for the application</SheetDescription>
            </VisuallyHidden>
            <div className="flex items-center justify-between m-4">
              <div className="flex items-center gap-2 font-bold text-lg">
                <LayoutDashboard className="h-5 w-5 text-primary" />
                <span>TMS</span>
              </div>
            </div>
            <nav className="flex flex-col gap-2">
              <NavLinks mobile />
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
