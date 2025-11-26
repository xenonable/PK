
import Navbar from "@/components/Navbar";
import React from "react";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="relative flex flex-col h-screen w-full">
      {/* Konten scrollable dengan padding bawah untuk menghindari tertutup navbar */}
      <div className="flex-1 overflow-auto pb-24"> {/* Ditingkatkan pb dari 20 ke 24 untuk akomodasi BottomNavbar yang memiliki bottom-4 dan tinggi sekitar 20-24 unit */}
        {children}
      </div>

      {/* BottomNavbar langsung tanpa wrapper div, karena sudah memiliki fixed positioning sendiri */}
      <Navbar/>
    </main>
  );
}
