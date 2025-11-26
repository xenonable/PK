"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Logo from "@/components/splashscreen/Logo";
import Spinner from "@/components/splashscreen/Spinner";

export default function LoadingPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 5000;
    const interval = 50;
    const increment = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => Math.min(prev + increment, 100));
    }, interval);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const redirectTimer = setTimeout(() => {
      router.push("/home");
    }, 5000);

    return () => clearTimeout(redirectTimer);
  }, [router]);

  return (
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
  style={{
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    gap: "20px",
    background: "#1e40af", // biru (Tailwind blue-800)
    color: "white",         // supaya teks terlihat jelas
  }}
>
      {/* Logo responsif */}
      <div
        style={{
          transform: "scale(0.8)",
        }}
      >
        <Logo size={80} />
      </div>

      {/* Spinner responsif */}
      <div
        style={{
          transform: "scale(0.8)",
        }}
      >
        <Spinner />
      </div>

      {/* Text responsif */}
      <p
        style={{
          fontSize: "1rem",
          opacity: 0.7,
          textAlign: "center",
        }}
      >
        Loading… {Math.round(progress)}%
      </p>

      {/* Progress bar responsif */}
      <div
        style={{
          width: "100%",             // full width mobile
          maxWidth: "260px",         // but limited on desktop
          height: "8px",
          background: "#ddd",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <motion.div
          style={{ height: "100%", background: "black" }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: "linear" }}
        />
      </div>
    </motion.div>
  );
}
