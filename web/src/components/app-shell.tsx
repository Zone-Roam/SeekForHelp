"use client";

import { ReactNode } from "react";
import { BottomNav } from "./bottom-nav";

interface AppShellProps {
  children: ReactNode;
  hideNav?: boolean;
}

export function AppShell({ children, hideNav }: AppShellProps) {
  return (
    <div className="mobile-container pb-20">
      {children}
      {!hideNav && <BottomNav />}
    </div>
  );
}
