"use client";

import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function QuizPage() {
  const [username, setUsername] = useState("");
  const [start, setStart] = useState(false);

  const questions = [
    {
      question: "Apa fungsi utama Android Studio?",
      options: [
        "Untuk membuat aplikasi iOS",
        "Untuk membuat aplikasi Android",
        "Untuk membuat website",
        "Untuk membuat game PC",
      ],
      answer: "Untuk membuat aplikasi Android",
    },
    {
      question: "Bahasa pemrograman apa yang paling umum digunakan di Android Studio?",
      options: ["Python", "Java dan Kotlin", "Ruby", "C#"],
      answer: "Java dan Kotlin",
    },
    {
      question: "File layout di Android Studio biasanya ditulis menggunakan apa?",
      options: ["HTML", "CSS", "XML", "JSON"],
      answer: "XML",
    },
    {
      question: "Folder mana yang menyimpan file layout?",
      options: ["res/layout", "src/layout", "assets/ui", "app/layout"],
      answer: "res/layout",
    },
    {
      question: "Apa nama file konfigurasi utama untuk sebuah project Android?",
      options: ["index.html", "main.config", "build.gradle", "manifest.xml"],
      answer: "build.gradle",
    },
    {
      question: "Android Manifest berfungsi untuk apa?",
      options: [
        "Mengatur UI",
        "Menyimpan resource",
        "Mendaftarkan komponen aplikasi",
        "Mengatur database",
      ],
      answer: "Mendaftarkan komponen aplikasi",
    },
    {
      question: "File mana yang digunakan untuk menyimpan gambar di Android Studio?",
      options: ["res/drawable", "res/layout", "src/images", "app/assets"],
      answer: "res/drawable",
    },
    {
      question: "Apa itu Activity dalam Android?",
      options: [
        "Halaman antarmuka pengguna",
        "Background service",
        "File konfigurasi",
        "Library tambahan",
      ],
      answer: "Halaman antarmuka pengguna",
    },
    {
      question: "Extension file layout adalah?",
      options: [".html", ".xml", ".java", ".css"],
      answer: ".xml",
    },
    {
      question: "Library apa yang digunakan untuk membuat UI berbasis material design?",
      options: ["Bootstrap", "Material Components", "UIKit", "Tailwind"],
      answer: "Material Components",
    },
    {
      question: "Apa fungsi Logcat di Android Studio?",
      options: [
        "Membuat UI",
        "Melihat error dan log aplikasi",
        "Menjalankan emulator",
        "Menginstal APK",
      ],
      answer: "Melihat error dan log aplikasi",
    },
    {
      question: "Perintah untuk menampilkan teks di Kotlin adalah?",
      options: ["print()", "console.log()", "echo()", "printf()"],
      answer: "print()",
    },
    {
      question: "Nama folder untuk menyimpan file suara adalah?",
      options: ["res/raw", "res/sound", "assets/audio", "src/raw"],
      answer: "res/raw",
    },
    {
      question: "APK adalah singkatan dari?",
      options: [
        "Android Package",
        "Application Kit",
        "Android Programming Kit",
        "App Package Key",
      ],
      answer: "Android Package",
    },
    {
      question: "Emulator Android berfungsi untuk?",
      options: [
        "Mengedit kode",
        "Mencoba aplikasi tanpa perangkat fisik",
        "Membuat grafik",
        "Menyimpan data",
      ],
      answer: "Mencoba aplikasi tanpa perangkat fisik",
    },
  ];

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // ⬇️ State baru untuk menyimpan jawaban
  const [answers, setAnswers] = useState<
    { question: string; correct: string; selected: string | null }[]
  >([]);

  const current = questions[index];

  function submitAnswer() {
    if (selected === null) return;

    const userAnswer = current.options[selected];

    // simpan jawaban user
    setAnswers((prev) => [
      ...prev,
      {
        question: current.question,
        correct: current.answer,
        selected: userAnswer,
      },
    ]);

    if (userAnswer === current.answer) setScore(score + 1);

    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  }

return (
  <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4 font-sans">
    <Card className="w-full max-w-md bg-white shadow-lg border border-blue-300 rounded-2xl p-5">

      <CardHeader className="pb-2">
        <CardTitle className="text-xl sm:text-2xl font-bold text-blue-900 text-center">
          Quiz NgodingYuk
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">

        {!start ? (
          // =====================
          // FORM USERNAME (MOBILE)
          // =====================
          <div className="text-center space-y-4">
            <p className="text-blue-800 text-base">
              Masukkan username sebelum memulai quiz
            </p>

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              className="w-full px-4 py-3 border border-blue-300 rounded-lg
              focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
            />

            <Button
              className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-xl"
              onClick={() => username.trim() !== "" && setStart(true)}
              disabled={username.trim() === ""}
            >
              Mulai Quiz
            </Button>
          </div>

        ) : !finished ? (
          // =========================
          // MODE PERTANYAAN (MOBILE)
          // =========================
          <div className="space-y-4">

            <p className="text-blue-700 text-sm">
              Pengguna: <span className="font-semibold">{username}</span>
            </p>

            {/* Progress bar tebal (mobile friendly) */}
            <div>
              <div className="w-full bg-blue-200 rounded-full h-3">
                <div
                  className="bg-blue-600 h-3 rounded-full transition-all"
                  style={{
                    width: `${((index + 1) / questions.length) * 100}%`,
                  }}
                />
              </div>
              <p className="text-xs text-blue-600 mt-1 text-center">
                Pertanyaan {index + 1} / {questions.length}
              </p>
            </div>

            <h3 className="text-base sm:text-lg font-semibold text-blue-800">
              {index + 1}. {current.question}
            </h3>

            {/* Jawaban */}
            <div className="space-y-3">
              {current.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => setSelected(i)}
                  className={`w-full text-left px-4 py-3 rounded-xl border font-medium transition-all
                    ${
                      selected === i
                        ? "bg-blue-600 text-white border-blue-700"
                        : "bg-blue-100 text-blue-900 border-blue-300"
                    }`}
                >
                  {opt}
                </button>
              ))}
            </div>

          </div>

        ) : (
          // ==============================
          // HASIL QUIZ (MOBILE FRIENDLY)
          // ==============================
          <div className="space-y-6">

            <div className="text-center space-y-2">
              {(() => {
                const nilai = Math.round((score / questions.length) * 100);

                return (
                  <>
                    <h3 className="text-xl font-bold text-blue-900">Quiz Selesai!</h3>

                    <p className="text-blue-700">
                      {username}, skor kamu{" "}
                      <span className="font-bold text-blue-900 text-xl">
                        {score}
                      </span>{" "}
                      dari {questions.length}
                    </p>

                    <p className="text-lg">
                      Nilai:
                      <span className="font-bold text-blue-900 text-2xl ml-2">
                        {nilai}
                      </span>
                    </p>

                    <p className="text-blue-600 text-sm">
                      {nilai >= 80
                        ? "Luar biasa! Kamu hebat! 🎉"
                        : nilai >= 60
                        ? "Bagus! Terus belajar! 💪"
                        : "Jangan menyerah, kamu pasti bisa lebih baik! 🔥"}
                    </p>
                  </>
                );
              })()}
            </div>

            {/* Scroll Jawaban */}
            <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
              {answers.map((ans, i) => {
                const isCorrect = ans.selected === ans.correct;

                return (
                  <div
                    key={i}
                    className={`rounded-xl p-4 border ${
                      isCorrect
                        ? "bg-green-100 border-green-400"
                        : "bg-red-100 border-red-400"
                    }`}
                  >
                    <p className="font-semibold text-blue-900">
                      {i + 1}. {ans.question}
                    </p>

                    <p className="text-sm mt-1">
                      Jawaban kamu:{" "}
                      <span
                        className={`font-semibold ${
                          isCorrect ? "text-green-700" : "text-red-700"
                        }`}
                      >
                        {ans.selected}
                      </span>
                    </p>

                    {!isCorrect && (
                      <p className="text-sm mt-1 text-blue-900">
                        Jawaban benar: <span className="font-bold">{ans.correct}</span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        )}
      </CardContent>

      {/* ===================
          FOOTER BUTTON MOBILE
      =================== */}
      <CardFooter className="flex justify-center mt-4">
        {start && !finished && (
          <Button
            className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-xl"
            onClick={submitAnswer}
            disabled={selected === null}
          >
            {index + 1 === questions.length ? "Selesai" : "Selanjutnya"}
          </Button>
        )}

        {finished && (
         <div className="flex flex-col w-full gap-3">
  <Button
    className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-xl"
    onClick={() => window.location.reload()}
  >
    Coba Lagi
  </Button>

  <Button
    className="bg-gray-600 hover:bg-gray-700 text-white w-full py-3 rounded-xl"
    onClick={() => (window.location.href = "/")}
  >
    Home
  </Button>
</div>

        )}
      </CardFooter>

    </Card>
  </div>
);

}
