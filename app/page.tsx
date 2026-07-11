const stays = [
  {
    name: "Family Room",
    eyebrow: "Untuk keluarga",
    description:
      "Ruang menginap hangat untuk keluarga kecil, dengan tata letak yang mudah disesuaikan saat detail kamar tersedia.",
    image:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Cozy Room",
    eyebrow: "Nyaman & tenang",
    description:
      "Pilihan praktis untuk singgah, beristirahat, atau menikmati akhir pekan dengan suasana yang lebih personal.",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Entire Stay",
    eyebrow: "Ruang lebih leluasa",
    description:
      "Template untuk pilihan sewa satu unit penuh—cocok untuk rombongan atau acara keluarga kecil.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
  },
];

const highlights = [
  ["01", "Ramah keluarga", "Ruang yang terasa akrab untuk berhenti sejenak dan berkumpul."],
  ["02", "Menginap & bersantap", "Satu tempat untuk beristirahat sekaligus menikmati sajian resto."],
  ["03", "Reservasi mudah", "Calon tamu langsung diarahkan ke WhatsApp setelah nomor tersedia."],
];

const gallery = [
  [
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
    "Area keluarga",
  ],
  [
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=85",
    "Kamar mandi",
  ],
  [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
    "Suasana tempat",
  ],
  [
    "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=85",
    "Area resto",
  ],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#beranda" aria-label="FamStay Tanah Adlena - beranda">
          <span className="brand-mark">FA</span>
          <span>
            <strong>FamStay</strong>
            <small>Tanah Adlena</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Navigasi utama">
          <a href="#tentang">Tentang</a>
          <a href="#penginapan">Penginapan</a>
          <a href="#resto">Resto</a>
          <a href="#galeri">Galeri</a>
        </nav>

        <a className="button button-small" href="#kontak">
          Reservasi
          <span aria-hidden="true">↗</span>
        </a>

        <details className="mobile-menu">
          <summary aria-label="Buka menu">Menu</summary>
          <nav aria-label="Navigasi seluler">
            <a href="#tentang">Tentang</a>
            <a href="#penginapan">Penginapan</a>
            <a href="#resto">Resto</a>
            <a href="#galeri">Galeri</a>
            <a href="#kontak">Reservasi</a>
          </nav>
        </details>
      </header>

      <section className="hero" id="beranda">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="hero-copy">
          <p className="eyebrow">Family stay · Penginapan · Resto</p>
          <h1>
            Pulang ke suasana yang <em>hangat.</em>
          </h1>
          <p className="hero-lead">
            FamStay Tanah Adlena menghadirkan tempat singgah yang ramah keluarga—untuk
            beristirahat, berkumpul, dan menikmati hidangan dalam satu suasana.
          </p>
          <div className="hero-actions">
            <a className="button" href="#penginapan">
              Jelajahi penginapan <span aria-hidden="true">→</span>
            </a>
            <a className="text-link" href="#galeri">
              Lihat suasana <span aria-hidden="true">↘</span>
            </a>
          </div>
          <div className="trust-row" aria-label="Fitur utama">
            <div className="avatar-stack" aria-hidden="true">
              <span>F</span><span>A</span><span>♥</span>
            </div>
            <p><strong>Dibuat untuk keluarga</strong><br />Informasi reservasi menyusul</p>
          </div>
        </div>

        <div className="hero-visual" aria-label="Foto contoh suasana FamStay">
          <figure className="hero-main-photo">
            <img
              src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1500&q=90"
              alt="Contoh rumah penginapan yang hangat dan nyaman"
            />
          </figure>
          <figure className="hero-small-photo">
            <img
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=90"
              alt="Contoh interior ruang keluarga"
            />
          </figure>
          <div className="hero-note">
            <span>Suasana</span>
            <strong>Tenang, hangat, dan terasa dekat.</strong>
          </div>
        </div>
      </section>

      <section className="welcome" id="tentang">
        <div className="section-heading">
          <p className="eyebrow">Selamat datang</p>
          <h2>Tempat singgah yang ingin terasa seperti rumah.</h2>
        </div>
        <div className="welcome-copy">
          <p>
            Template ini dirancang untuk memperkenalkan FamStay Tanah Adlena sebagai
            destinasi menginap dan bersantap yang hangat, sederhana, dan mudah dipesan.
            Foto, lokasi, fasilitas, serta harga dapat diganti ketika sudah tersedia.
          </p>
          <a className="text-link" href="#penginapan">Kenali pilihan tempat <span>→</span></a>
        </div>
      </section>

      <section className="highlights" aria-label="Keunggulan FamStay">
        {highlights.map(([number, title, description]) => (
          <article key={number}>
            <span>{number}</span>
            <div><h3>{title}</h3><p>{description}</p></div>
          </article>
        ))}
      </section>

      <section className="stay-section" id="penginapan">
        <div className="section-heading centered">
          <p className="eyebrow">Pilihan menginap</p>
          <h2>Ruang nyaman untuk setiap cerita keluarga.</h2>
          <p>Nama, fasilitas, kapasitas, dan harga kamar berikut dapat diperbarui nanti.</p>
        </div>
        <div className="stay-grid">
          {stays.map((stay) => (
            <article className="stay-card" key={stay.name}>
              <div className="stay-image">
                <img src={stay.image} alt={`Foto contoh ${stay.name}`} loading="lazy" />
                <span>Foto sementara</span>
              </div>
              <div className="stay-content">
                <p className="mini-label">{stay.eyebrow}</p>
                <h3>{stay.name}</h3>
                <p>{stay.description}</p>
                <div className="stay-footer">
                  <strong>Harga segera hadir</strong>
                  <a href="#kontak" aria-label={`Tanyakan ${stay.name}`}>Tanya kamar →</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="resto-section" id="resto">
        <div className="resto-image">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1500&q=90"
            alt="Contoh sajian resto untuk dinikmati bersama keluarga"
            loading="lazy"
          />
          <span className="photo-label">Foto menu sementara</span>
        </div>
        <div className="resto-copy">
          <p className="eyebrow light">Dari dapur kami</p>
          <h2>Hidangan hangat, meja panjang, waktu yang lebih pelan.</h2>
          <p>
            Area resto menjadi pelengkap pengalaman FamStay—tempat untuk sarapan,
            berbagi sajian, atau sekadar duduk lebih lama bersama orang terdekat.
          </p>
          <div className="menu-list">
            <div><span>01</span><strong>Menu keluarga</strong><small>Daftar menu menyusul</small></div>
            <div><span>02</span><strong>Sarapan</strong><small>Jam layanan menyusul</small></div>
            <div><span>03</span><strong>Pesanan khusus</strong><small>Informasi menyusul</small></div>
          </div>
          <a className="button button-light" href="#kontak">Tanyakan resto <span>→</span></a>
        </div>
      </section>

      <section className="gallery-section" id="galeri">
        <div className="section-heading gallery-heading">
          <div><p className="eyebrow">Galeri</p><h2>Sekilas suasana FamStay.</h2></div>
          <p>Ganti foto contoh ini dengan foto asli tempat, kamar, fasilitas, resto, dan lingkungan sekitar.</p>
        </div>
        <div className="gallery-grid">
          {gallery.map(([src, label], index) => (
            <figure key={label} className={index === 0 ? "gallery-feature" : ""}>
              <img src={src} alt={`Foto contoh ${label}`} loading="lazy" />
              <figcaption><span>{label}</span><small>Foto sementara</small></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="booking-section">
        <div className="section-heading centered">
          <p className="eyebrow">Cara reservasi</p>
          <h2>Rencana singgah, dibuat sederhana.</h2>
        </div>
        <div className="steps">
          <article><span>01</span><h3>Pilih kamar</h3><p>Lihat tipe penginapan dan tentukan kebutuhan keluarga.</p></article>
          <article><span>02</span><h3>Hubungi kami</h3><p>Kirim tanggal, jumlah tamu, dan kebutuhan melalui WhatsApp.</p></article>
          <article><span>03</span><h3>Konfirmasi</h3><p>Tim FamStay akan membantu mengecek ketersediaan dan detail reservasi.</p></article>
        </div>
      </section>

      <section className="review-placeholder">
        <div>
          <p className="eyebrow light">Cerita tamu</p>
          <h2>Nanti, pengalaman mereka akan bercerita di sini.</h2>
        </div>
        <p>
          Bagian ini sengaja disiapkan sebagai ruang ulasan asli tamu setelah FamStay
          mulai menerima reservasi—tanpa testimoni buatan.
        </p>
      </section>

      <section className="faq-section">
        <div className="section-heading">
          <p className="eyebrow">Pertanyaan umum</p>
          <h2>Sebelum merencanakan kunjungan.</h2>
        </div>
        <div className="faq-list">
          <details><summary>Di mana lokasi FamStay Tanah Adlena?<span>+</span></summary><p>Alamat lengkap dan tautan peta akan ditambahkan setelah informasinya tersedia.</p></details>
          <details><summary>Apa saja fasilitas penginapannya?<span>+</span></summary><p>Daftar fasilitas, kapasitas kamar, aturan menginap, dan waktu check-in akan ditambahkan kemudian.</p></details>
          <details><summary>Bagaimana cara melakukan reservasi?<span>+</span></summary><p>Reservasi akan diarahkan melalui WhatsApp. Nomor kontak masih menunggu konfirmasi.</p></details>
          <details><summary>Apakah resto terbuka untuk pengunjung umum?<span>+</span></summary><p>Jam operasional dan kebijakan kunjungan resto akan ditambahkan saat sudah ditetapkan.</p></details>
        </div>
      </section>

      <section className="contact-section" id="kontak">
        <div className="contact-copy">
          <p className="eyebrow light">Rencanakan kunjungan</p>
          <h2>Waktunya membuat cerita baru di Tanah Adlena.</h2>
          <p>Nomor WhatsApp, lokasi, serta jam operasional akan dipasang di bagian ini.</p>
        </div>
        <div className="contact-card">
          <span>Kontak reservasi</span>
          <strong>WhatsApp menyusul</strong>
          <p>Siapkan tanggal kunjungan dan jumlah tamu agar reservasi lebih cepat diproses.</p>
          <span className="contact-status">Segera tersedia</span>
        </div>
      </section>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark">FA</span>
          <div><strong>FamStay</strong><small>Tanah Adlena</small></div>
        </div>
        <p>Family stay, penginapan, dan resto untuk momen yang terasa lebih dekat.</p>
        <div className="footer-links"><a href="#beranda">Kembali ke atas ↑</a><span>© 2026 FamStay Tanah Adlena</span></div>
      </footer>
    </main>
  );
}
