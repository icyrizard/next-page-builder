"use client";

import { Provider } from "@/components/admin-ui/provider";
import React from "react";

type LayoutProps = {
  children: React.ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return <Provider>{children}</Provider>;
}
