"use client";
// import { useRouter } from "next/navigation";

const chapters = [
  {
    id: 0,
    title: "Pengenalan HTML",
    description: "Memahami dasar-dasar HTML dan bagaimana struktur dokumen bekerja.",
    page: "html/pengenalan"
  },
  {
    id: 1,
    title: "Elemen & Tag HTML",
    description: "Belajar berbagai macam tag HTML dan cara penggunaannya.",
    page: "html/elements"
  },
  {
    id: 2,
    title: "Teks, page & Media",
    description: "Mengelola teks, hyperpage, gambar, dan video dalam HTML.",
    page: "html/mengelola"
  },
  {
    id: 3,
    title: "Form HTML",
    description: "Membuat form, input, dan cara mengelola data pengguna.",
    page: "/html/forms"
  },
  {
    id: 4,
    title: "Semantic HTML",
    description: "Menggunakan elemen semantic untuk struktur yang lebih rapi & SEO friendly.",
    page: "html/semantic"
  }
];

export default function CourseHtml() {
  // const router = useRouter();

  return (
    <div className="min-h-screen bg-blue-50 p-6 font-sans">
      {/* Hero Section */}
      <div className="relative w-full h-48 md:h-64 mb-8 rounded-xl overflow-hidden shadow-lg">
        <img
          src="/assets/logo/profil.png"
          width={400}
          height={400}
          alt="Hero gambar untuk kursus HTML - Belajar HTML dari dasar hingga mahir"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900/50 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-100 drop-shadow-lg mb-2">
              HTML Course
            </h1>
            <p className="text-blue-200 text-lg md:text-xl">
              Mulai perjalanan Anda dalam dunia web development dengan HTML.
            </p>
          </div>
        </div>
      </div>

      {/* Chapters Section */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-8 text-center">
          Jalur Pembelajaran HTML
        </h2>
        <div className="relative">
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-1 bg-blue-600 rounded-full"></div>

          <div className="space-y-8">
            {chapters.map((chapter, index) => (
              <div key={chapter.id} className="relative flex items-start space-x-4 md:space-x-6">
                <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg md:text-xl shadow-lg z-10">
                  {index + 1}
                </div>

                <div
                  className="flex-1 p-6 border border-blue-200 rounded-xl shadow-sm bg-white hover:shadow-lg hover:bg-blue-50 transition-all duration-300 cursor-pointer group"
                  onClick={() => (window.location.href = chapter.page)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && (window.location.href = chapter.page)}
                  aria-label={`Navigasi ke ${chapter.title}`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg md:text-xl font-semibold text-blue-900 group-hover:text-blue-700 transition-colors">
                        {chapter.title}
                      </h3>
                      <p className="text-blue-700 text-sm md:text-base mt-2">
                        {chapter.description}
                      </p>
                    </div>
                    <div className="text-blue-600 group-hover:text-blue-800 transition-colors">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-12 text-center">
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300 border border-blue-500"
          onClick={() => (window.location.href = "/home")}
        >
          Kembali ke Daftar Kursus
        </button>
      </div>
    </div>
  );
}
