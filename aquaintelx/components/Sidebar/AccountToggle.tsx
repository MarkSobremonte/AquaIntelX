import React from "react";
import Image from "next/image";
import logo from "@/app/logo.png";


export default function AccountToggle() {
  return (
    <div className="border-b mb-4 mt-2 pb-4 border-stone-300">
      <button className="flex p-0.5 hover:bg-stone-200 rounded transition-colors duration-200 gap-2 w-full items-center">
        <Image src={logo} alt="User Avatar" className="size-8 rounded shrink-0 bg-stone-800 shadow"/>
        <div className="text-start">
            <span className="text-sm font-bold block">AquaIntelX</span>
            <span className="text-xs block text-stone-500">@aquaintelx</span>
        </div>
      </button>
    </div>
  );
}
