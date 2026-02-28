"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SheetProps {
    children?: React.ReactNode;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}

export function Sheet({ children, open, onOpenChange }: SheetProps) {
    return <div className="hidden">{children}</div>; // Logical wrapper
}

export function SheetTrigger({ children, asChild }: { children: React.ReactNode; asChild?: boolean }) {
    return <>{children}</>;
}

export function SheetContent({
    children,
    side = "right",
    className
}: {
    children: React.ReactNode;
    side?: "left" | "right" | "top" | "bottom";
    className?: string;
}) {
    // We'll handle the actual rendering via a portal-like state in the Navbar for now 
    // since the official Shadcn component didn't install.
    return (
        <div className={cn(
            "fixed inset-y-0 z-50 h-full w-3/4 border-l bg-background p-6 shadow-lg transition ease-in-out duration-300 sm:max-w-sm",
            className
        )}>
            {children}
        </div>
    );
}

export function SheetHeader({ children, className }: { children: React.ReactNode; className?: string }) {
    return <div className={cn("flex flex-col space-y-2 text-center sm:text-left", className)}>{children}</div>;
}

export function SheetTitle({ children, className }: { children: React.ReactNode; className?: string }) {
    return <h2 className={cn("text-lg font-semibold text-foreground", className)}>{children}</h2>;
}
