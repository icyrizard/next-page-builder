"use client";

import React from "react";
import { AppStateProvider } from "@/components/state/app-state";

type LayoutProps = {
  children: React.ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="h-full w-full">
      <AppStateProvider>{children}</AppStateProvider>
      {/*<ScrollBackTo />*/}
    </div>
  );
}
