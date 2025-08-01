import React from "react";
import Link from "next/link";
import { menuItems } from "@/components/blocks/navbar";
import { DotIcon } from "lucide-react";

export function Footer() {
  return (
    <div className="flex flex-col justify-center min-h-[20rem] px-8">
      <div className="flex justify-between mx-auto container">
        <h1 className="text-3xl font-header mb-4 md:mb-0">F{"\'"}leau</h1>
        <div className="flex flex-col gap-3">
          {menuItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="hover:text-gray-400 font-body text-xl cursor-pointer hover:text-secondary transition-colors flex items-center"
            >
              <DotIcon /> <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
