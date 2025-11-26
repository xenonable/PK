"use client";

import { useState } from "react"; // ⬅️ IMPORT untuk filter

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

// shadcn
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [search, setSearch] = useState(""); // ⬅️ STATE FILTER

  const courses = [
    {
      id: 1,
      title: "HTML Dasar",
      description: "Belajar struktur dasar HTML hingga semantic HTML.",
      image: "assets/logo/html.png",
      level: "Pemula",
      page: "home/courses/html"
    },
    {
      id: 2,
      title: "JavaScript Dasar",
      description: "Pelajari dasar-dasar JavaScript untuk pemula.",
      image: "assets/logo/javascript.png",
      level: "Pemula",
      page: "home/courses/javascript"
    },
    {
      id: 3,
      title: "CSS Pemula hingga Mahir",
      description: "Pahami styling, layout, responsive design, dan animasi.",
      image: "assets/logo/css.png",
      level: "Pemula",
      page: "home/courses/css"
    },
    {
      id: 4,
      title: "Android Studio",
      description: "Belajar Android Studio dari dasar hingga mahir.",
      image: "assets/logo/android studio.png",
      level: "Pemula",
      page: "home/courses/android-studio"
    },
    {
      id: 5,
      title: "Python",
      description: "Belajar Python dari dasar hingga mahir.",
      image: "assets/logo/python.png",
      level: "Pemula",
      page: "home/courses/python"
    },
    {
      id: 6,
      title: "C++",
      description: "Belajar C++ dari dasar hingga mahir.",
      image: "assets/logo/c++.png",
      level: "Pemula",
      page: "home/courses/cpp"
    },
  ];

  const reviews = [
    {
      name: "Andi Pratama",
      review: "Materinya sangat mudah dipahami dan terstruktur. Cocok untuk pemula!",
      image: "https://i.pravatar.cc/100?img=1",
      rating: 5,
    },
    {
      name: "Rina Setiawan",
      review: "Suka banget sama gaya penjelasannya. Tidak membosankan!",
      image: "https://i.pravatar.cc/100?img=2",
      rating: 4,
    },
    {
      name: "Dwi Rahma",
      review: "Platform belajar terbaik, materinya lengkap!",
      image: "https://i.pravatar.cc/100?img=3",
      rating: 5,
    },
    {
      name: "Bagus Firmansyah",
      review: "Sangat membantu untuk upgrade skill.",
      image: "https://i.pravatar.cc/100?img=4",
      rating: 4,
    },
  ];

  const heroImages = [
    { 
      src: "assets/logo/profil.jpg", 
      alt: "Gambar Hero 1 - Belajar Dengan Cara Baru",
      title: "Belajar Dengan Cara Baru",
      description: "Platform pembelajaran modern dengan materi interaktif dan terstruktur.",
      cta: "Mulai Belajar Sekarang"
    },
    { 
      src: "assets/logo/image.png", 
      alt: "Gambar Hero 2 - Kuasai Skill Baru",
      title: "Kuasai Skill Baru",
      description: "Tingkatkan kemampuan Anda melalui kursus berkualitas tinggi.",
      cta: "Jelajahi Kursus"
    },
    { 
      src: "assets/logo/image2.png", 
      alt: "Gambar Hero 3 - Belajar Dimana Saja",
      title: "Belajar Dimana Saja",
      description: "Akses materi edukasi kapan saja dan di perangkat apa pun.",
      cta: "Daftar Gratis"
    },
  ];

  return (
    <div className="min-h-screen bg-blue-50 font-sans"> {/* Background biru muda dominan */}

      {/* HERO SECTION */}
      <section className="relative h-80 sm:h-96 md:h-[500px]">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop={true}
          className="h-full"
        >
          {heroImages.map((image, index) => (
            <SwiperSlide key={index}>
              <div
                className="relative h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${image.src})` }}
              >
                <div className="absolute inset-0 bg-blue-900/60"></div> {/* Overlay biru gelap */}
                <div className="relative z-10 flex items-center justify-start h-full text-left text-white px-4 sm:px-6 lg:px-8">
                  <div className="max-w-4xl mt-36">
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-4 leading-tight text-blue-100"> {/* Teks biru muda */}
                      {image.title}
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl mb-6 max-w-2xl text-blue-200"> {/* Teks biru lebih terang */}
                      {image.description}
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* COURSE SECTION */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-blue-100"> {/* Background biru muda */}
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 leading-snug mb-4"> {/* Teks biru gelap */}
            Mari Belajar Bersama <span className="text-blue-600">NgodingYuk !!</span>
          </h2>
          <p className="text-blue-800 text-base md:text-lg leading-relaxed mt-4"> {/* Teks biru gelap */}
            <span className="font-semibold text-blue-900">Ngoding Yuk</span> adalah aplikasi pembelajaran pemrograman 
            yang dirancang untuk membantu pemula hingga tingkat menengah belajar coding dengan cara yang 
            <span className="text-blue-600 font-medium"> seru, interaktif,</span> dan <span className="text-blue-600 font-medium"> mudah dipahami</span>.  
            Menggunakan pendekatan belajar bertahap, aplikasi ini menyajikan materi mulai dari dasar—seperti logika pemrograman 
            dan sintaks—hingga topik lanjutan seperti pengembangan web, mobile, dan algoritma.
            <br /><br />
            Dengan tampilan yang ramah pengguna dan konten yang selalu diperbarui, Ngoding Yuk menjadi teman belajar ideal bagi siapa saja 
            yang ingin memulai karier di dunia teknologi atau sekadar memahami dasar-dasar coding.
          </p>
          <br /><br />
          {/* 🔍 INPUT FILTER */}
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 leading-snug mb-4"> {/* Teks biru gelap */}
            Pilih Materi <span className="text-blue-600">Favoritmu</span>
          </h2>
          <div className="mb-6 flex justify-center">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kursus berdasarkan judul..."
              className="w-full sm:w-1/2 px-4 py-2 border border-blue-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 bg-white" 
              aria-label="Cari kursus"
            />
          </div>

          {/* CARD LIST - Tetap horizontal scroll tanpa mengubah posisi */}
          <div className="flex gap-4 overflow-x-auto pb-4">
            {courses
              .filter((course) =>
                course.title.toLowerCase().includes(search.toLowerCase())
              )
              .map((course) => (
                <Card
                  key={course.id}
                  className="
                    min-w-[300px] sm:min-w-[220px]
                    shadow-lg hover:shadow-2xl transition duration-300 
                    hover:-translate-y-2 rounded-xl overflow-hidden bg-white border border-blue-200
                  " 
                >
                  <img
                    src={course.image}
                    width= {300}
                    height={300}
                    alt={`Gambar kursus ${course.title}`}
                    className="w-full h-40 sm:h-48 object-cover"
                  />
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-blue-900">{course.title}</CardTitle> {/* Teks biru gelap */}
                    <CardDescription className="text-sm text-blue-700"> {/* Teks biru */}
                      {course.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full border border-blue-300"> {/* Badge biru */}
                      {course.level}
                    </span>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white transition duration-300 border border-blue-500"
                      onClick={() => window.location.href = course.page} // Tambahkan navigasi
                    >
                      Lihat Detail
                    </Button>
                  </CardFooter>
                </Card>
              ))}
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-blue-50"> {/* Background biru muda */}
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 leading-snug mb-8 text-center"> {/* Teks biru gelap */}
            Apa Kata Mereka? 
            <br /><span className="text-blue-600">Pengguna NgodingYuk !!</span>
          </h2>
          <Swiper
            modules={[Autoplay]}
            loop={true}
            freeMode={{ enabled: true }}
            grabCursor={false}
            autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: true }}
            speed={4500}
            slidesPerView={1.2}
            spaceBetween={20}
            breakpoints={{
              640: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3.2 },
            }}
            className="pb-6"
          >
            {reviews.map((item, index) => (
              <SwiperSlide key={index}>
                <Card className="p-5 shadow-md border border-blue-200 rounded-xl bg-white h-full flex flex-col"> {/* Border biru pada kartu */}
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={item.image}
                      alt={`Foto profil ${item.name}`}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-blue-900">{item.name}</h4> {/* Teks biru gelap */}
                      <div className="flex text-blue-500 text-sm mt-1"> {/* Bintang biru */}
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <span key={i} aria-label="Bintang">⭐</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-blue-700 text-sm flex-grow">{item.review}</p> {/* Teks biru */}
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
      <div className="text-center mt-8">
<Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 text-lg font-semibold rounded-lg border border-blue-500" onClick={() => window.location.href = "home/quiz"}>
Mulai Quis Sekarang
</Button>
</div>

      {/* FOOTER */}
      <footer className="w-full text-center bg-blue-900 border-t border-blue-700 mt-10 py-8">       
            <p className="text-blue-200 text-sm">© {new Date().getFullYear()} NgodingYuk. Semua Hak Dilindungi.</p> 
      </footer>
    </div>
  );
}
