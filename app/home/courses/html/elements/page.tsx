"use client";

export default function Elements() {
  return (
    <div className="min-h-screen bg-blue-50 p-6 font-sans"> {/* Background biru muda dominan */}
      {/* Back Button */}
      <div className="max-w-4xl mx-auto mb-6">
        <button
          onClick={() => window.location.href = `${window.location.origin}/home/courses/html`} // Navigasi kembali ke halaman kursus HTML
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
        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4 text-center"> {/* Judul biru gelap */}
          Tag HTML & Cara Penggunaannya
        </h1>
        <p className="text-blue-800 text-lg mb-8 text-center"> {/* Deskripsi biru */}
          Halaman ini menjelaskan berbagai macam tag HTML yang umum digunakan beserta fungsinya, contoh penggunaannya, dan praktik terbaik.
        </p>

        <div className="space-y-8">
          {/* SECTION 1 */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-3">1. Struktur Dasar HTML</h2>
            <p className="text-blue-800 mb-4">
              Tag dasar yang membentuk struktur utama dokumen HTML seperti <code className="bg-blue-100 px-1 rounded">&lt;html&gt;</code>, <code className="bg-blue-100 px-1 rounded">&lt;head&gt;</code>, dan <code className="bg-blue-100 px-1 rounded">&lt;body&gt;</code>.
            </p>
            <pre className="bg-blue-50 text-blue-900 p-4 rounded-xl text-sm overflow-auto border border-blue-200">
{`<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Judul Halaman</title>
  </head>
  <body>
    Konten di sini
  </body>
</html>`}
            </pre>

          {/* SECTION 2 */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-3">2. Heading (H1–H6)</h2>
            <p className="text-blue-800 mb-4">
              Heading dipakai untuk hierarki judul dan subjudul pada halaman.
            </p>
            <pre className="bg-blue-50 text-blue-900 p-4 rounded-xl text-sm overflow-auto border border-blue-200">
{`<h1>Judul Utama</h1>
<h2>Subjudul</h2>
<h3>Subbagian</h3>`}
            </pre>

          {/* SECTION 3 */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-3">3. Paragraf & Inline Element</h2>
            <p className="text-blue-800 mb-4">
              Elemen teks seperti paragraf, penekanan, dan span.
            </p>
            <pre className="bg-blue-50 text-blue-900 p-4 rounded-xl text-sm overflow-auto border border-blue-200">
{`<p>Ini paragraf dengan <strong>teks tebal</strong> dan <em>italic</em>.</p>`}
            </pre>

          {/* SECTION 4 */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-3">4. Link / Anchor</h2>
            <p className="text-blue-800 mb-4">Digunakan untuk menautkan halaman lain atau bagian tertentu.</p>
            <pre className="bg-blue-50 text-blue-900 p-4 rounded-xl text-sm overflow-auto border border-blue-200">
{`<a href="https://example.com" target="_blank" rel="noopener noreferrer">Kunjungi</a>`}
            </pre>

          {/* SECTION 5 */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-3">5. Gambar (IMG)</h2>
            <p className="text-blue-800 mb-4">Digunakan untuk menampilkan gambar dengan atribut alt untuk aksesibilitas.</p>
            <pre className="bg-blue-50 text-blue-900 p-4 rounded-xl text-sm overflow-auto border border-blue-200">
{`<img src="foto.jpg" alt="Foto Profil" width="300" height="200" />`}
            </pre>

          {/* SECTION 6 */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-3">6. List (UL, OL, LI)</h2>
            <p className="text-blue-800 mb-4">Untuk menampilkan daftar berurutan dan tidak berurutan.</p>
            <pre className="bg-blue-50 text-blue-900 p-4 rounded-xl text-sm overflow-auto border border-blue-200">
{`<ul>
  <li>Kopi</li>
  <li>Teh</li>
</ul>`}
            </pre>

          {/* SECTION 7 */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-3">7. Tabel</h2>
            <p className="text-blue-800 mb-4">Untuk menampilkan data tabular.</p>
            <pre className="bg-blue-50 text-blue-900 p-4 rounded-xl text-sm overflow-auto border border-blue-200">
{`<table>
  <thead>
    <tr><th>Nama</th><th>Usia</th></tr>
  </thead>
  <tbody>
    <tr><td>Ana</td><td>20</td></tr>
  </tbody>
</table>`}
            </pre>

          {/* SECTION 8 */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-3">8. Form (FORM, INPUT, LABEL)</h2>
            <p className="text-blue-800 mb-4">Digunakan untuk menerima input pengguna.</p>
            <pre className="bg-blue-50 text-blue-900 p-4 rounded-xl text-sm overflow-auto border border-blue-200">
{`<form>
  <label for="name">Nama</label>
  <input id="name" type="text" required />
  <button type="submit">Kirim</button>
</form>`}
            </pre>

          {/* SECTION 9 */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-3">9. Media: Video & Audio</h2>
            <pre className="bg-blue-50 text-blue-900 p-4 rounded-xl text-sm overflow-auto border border-blue-200">
{`<video controls>
  <source src="video.mp4" type="video/mp4" />
</video>`}
            </pre>

          {/* SECTION 10 */}
            <h2 className="text-2xl font-semibold text-blue-700 mb-3">10. Semantic HTML</h2>
            <pre className="bg-blue-50 text-blue-900 p-4 rounded-xl text-sm overflow-auto border border-blue-200">
{`<header>Header</header>
<nav>Menu</nav>
<main>Konten Utama</main>
<footer>Footer</footer>`}
            </pre>
        </div>

        {/* Call to Action */}
        <div className="mt-8 text-center">
          <button
            onClick={() => window.location.href = "/course/html/text-links-media"} // Navigasi ke chapter berikutnya
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300 border border-blue-500"
          >
            Lanjut ke Chapter Berikutnya
          </button>
        </div>
      </div>
    </div>
  );
}
