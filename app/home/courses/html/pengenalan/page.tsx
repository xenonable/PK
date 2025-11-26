"use client";


export default function Pengenalan() {
  return (
    <div className="min-h-screen bg-blue-50 p-6 font-sans"> {/* Background biru muda dominan */}
      {/* Back Button */}
      <div className="max-w-4xl mx-auto mb-6">
        <button
          onClick={() => window.location.href = `${window.location.origin}/home/courses/html`}
 // Navigasi kembali ke halaman kursus HTML
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition duration-300 border border-blue-500 shadow-md"
          aria-label="Kembali ke halaman kursus HTML"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Kembali
        </button>
      </div>

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8 border border-blue-200"> {/* Container putih dengan border biru */}
        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6 text-center"> {/* Judul biru gelap */}
          Dasar-dasar HTML & Struktur Dokumen
        </h1>

        <section className="space-y-8 text-blue-800 leading-relaxed"> {/* Teks biru untuk readability */}
          <p className="text-lg">
            <strong className="text-blue-900">HTML (HyperText Markup Language)</strong> adalah bahasa markup
            yang digunakan untuk membuat struktur dasar sebuah halaman web. HTML
            bukan bahasa pemrograman, melainkan bahasa yang mengatur bagaimana
            konten ditampilkan di browser.
          </p>

          {/* STRUKTUR DASAR */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-4">
              1. Struktur Dasar Dokumen HTML
            </h2>
            <pre className="bg-blue-50 p-4 rounded-xl overflow-auto text-sm border border-blue-200">
{`<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Judul Halaman</title>
</head>
<body>
  <h1>Halo Dunia!</h1>
  <p>Ini adalah paragraf HTML.</p>
</body>
</html>`}
            </pre>
          {/* PENJELASAN BAGIAN */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-4">
              2. Penjelasan Bagian Utama HTML
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-blue-600">&lt;!DOCTYPE html&gt;</h3>
                <p>Menandakan bahwa dokumen ini menggunakan standar HTML5.</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-blue-600">&lt;html&gt;</h3>
                <p>Elemen utama yang membungkus seluruh konten halaman.</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-blue-600">&lt;head&gt;</h3>
                <p>Berisi metadata seperti judul halaman, charset, page CSS, dan script.</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-blue-600">&lt;body&gt;</h3>
                <p>Tempat konten yang tampil di layar: teks, gambar, tabel, form, dll.</p>
              </div>
            </div>

          {/* TAG, ATRIBUT */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-4">
              3. Tag, Elemen, dan Atribut
            </h2>
            <pre className="bg-blue-50 p-4 rounded-xl overflow-auto text-sm border border-blue-200">
{`<p>Ini paragraf</p>`}
            </pre>
            <pre className="bg-blue-50 p-4 rounded-xl overflow-auto text-sm mt-3 border border-blue-200">
{`<img src="foto.jpg" alt="Foto Contoh" />`}
            </pre>

          {/* HEADING */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-4">
              4. Hierarki Heading
            </h2>
            <pre className="bg-blue-50 p-4 rounded-xl overflow-auto text-sm border border-blue-200">
{`<h1>Judul Utama</h1>
<h2>Sub Judul</h2>
<h3>Sub dari Sub Judul</h3>`}
            </pre>

          {/* TEKS */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-4">5. Elemen Teks</h2>
            <pre className="bg-blue-50 p-4 rounded-xl overflow-auto text-sm border border-blue-200">
{`<p>Paragraf</p>
<strong>teks tebal</strong>
<em>teks miring</em>`}
            </pre>

          {/* MEDIA */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-4">6. Gambar, Video & Audio</h2>
            <pre className="bg-blue-50 p-4 rounded-xl overflow-auto text-sm border border-blue-200">
{`<img src="gambar.jpg" alt="Gambar" />
<video controls src="video.mp4"></video>
<audio controls src="lagu.mp3"></audio>`}
            </pre>

          {/* LINK */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-4">7. Hyperlink</h2>
            <pre className="bg-blue-50 p-4 rounded-xl overflow-auto text-sm border border-blue-200">
{`<a href="https://google.com">Kunjungi Google</a>`}
            </pre>

          {/* FORM */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-4">8. Form HTML</h2>
            <pre className="bg-blue-50 p-4 rounded-xl overflow-auto text-sm border border-blue-200">
{`<form>
  <input type="text" placeholder="Nama" />
  <button>Kirim</button>
</form>`}
            </pre>
          {/* SEMANTIC HTML */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-4">9. Semantic HTML</h2>
            <pre className="bg-blue-50 p-4 rounded-xl overflow-auto text-sm border border-blue-200">
{`<header>
  <h1>Belajar HTML</h1>
</header>
<main>
  <section>
    <h2>Pengenalan</h2>
  </section>
</main>
<footer>
  <p>© 2025 Website</p>
</footer>`}
            </pre>
         

          {/* CONTOH LENGKAP */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-4">
              10. Contoh Halaman HTML Lengkap
            </h2>
            <pre className="bg-blue-50 p-4 rounded-xl overflow-auto text-sm border border-blue-200">
{`<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Website Sederhana</title>
</head>
<body>
  <header>
    <h1>Selamat Datang</h1>
  </header>

  <nav>
    <a href="#home">Home</a> |
    <a href="#profil">Profil</a> |
    <a href="#kontak">Kontak</a>
  </nav>

  <main>
    <h2>Apa Itu HTML?</h2>
    <p>HTML adalah fondasi dari semua halaman web.</p>

    <img src="https://via.placeholder.com/300" alt="Contoh Gambar" />

    <form>
      <input type="text" placeholder="Nama Anda" />
      <button>Kirim</button>
    </form>
  </main>

  <footer>
    <p>© 2025 Web Belajar HTML</p>
  </footer>
</body>
</html>`}
            </pre>
          
        </section>

        {/* Call to Action */}
        <div className="mt-8 text-center">
          <button
            onClick={() => window.location.href = `${window.location.origin}/home/courses/html/elements`}// Navigasi ke chapter berikutnya atau kembali
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300 border border-blue-500"
          >
            Lanjut ke Chapter Berikutnya
          </button>
        </div>
      </div>
    </div>
  );
}
