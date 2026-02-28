"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Wallet, LayoutDashboard, History, PieChart as ChartIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Transaksi", href: "/transactions", icon: History },
    { name: "Laporan", href: "/reports", icon: ChartIcon },
];

export function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = React.useState(false);

    // Prevent scroll when mobile menu is open
    React.useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [open]);

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/20">
                            <Wallet className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <span className="hidden text-xl font-bold tracking-tight sm:inline-block">
                            Duitku<span className="text-primary">.v2</span>
                        </span>
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-1">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all rounded-lg hover:bg-accent",
                                    isActive
                                        ? "bg-accent text-accent-foreground shadow-sm"
                                        : "text-muted-foreground"
                                )}
                            >
                                <item.icon className={cn("h-4 w-4", isActive && "text-primary")} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    <ThemeToggle />

                    {/* Mobile Menu Toggle */}
                    <div className="md:hidden">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-9 w-9 relative z-50"
                            onClick={() => setOpen(!open)}
                        >
                            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                            <span className="sr-only">Toggle menu</span>
                        </Button>

                        {/* Mobile Menu Overlay */}
                        {open && (
                            <div
                                className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200"
                                onClick={() => setOpen(false)}
                            >
                                <div
                                    className="fixed inset-y-0 right-0 z-50 w-[80%] max-w-[300px] border-l bg-background p-6 shadow-2xl animate-in slide-in-from-right duration-300 ease-in-out"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <div className="flex items-center gap-2 mb-8 mt-2">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                                            <Wallet className="h-4 w-4 text-primary-foreground" />
                                        </div>
                                        <span className="font-bold text-lg">Duitku.v2</span>
                                    </div>

                                    <nav className="flex flex-col gap-2">
                                        {navigation.map((item) => {
                                            const isActive = pathname === item.href;
                                            return (
                                                <Link
                                                    key={item.name}
                                                    href={item.href}
                                                    onClick={() => setOpen(false)}
                                                    className={cn(
                                                        "flex items-center gap-3 px-4 py-3 text-base font-medium transition-all rounded-xl",
                                                        isActive
                                                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                                            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                                    )}
                                                >
                                                    <item.icon className="h-5 w-5" />
                                                    {item.name}
                                                </Link>
                                            );
                                        })}
                                    </nav>

                                    <div className="absolute bottom-10 left-6 right-6 p-6 border rounded-2xl bg-muted/50">
                                        <p className="text-xs text-muted-foreground text-center italic">
                                            "Kelola uang lebih cerdas bersama Duitku.v2"
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-[10px] font-bold border shadow-sm">
                        JD
                    </div>
                </div>
            </div>
        </header>
    );
}
