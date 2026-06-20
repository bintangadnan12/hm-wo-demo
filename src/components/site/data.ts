// ============================================================
// BRAND CONFIG — edit bagian ini saja untuk ganti klien
// ============================================================
export const BRAND = {
  name: "HM Wedding Organizer",
  nameShort: "HM Wedding",
  nameDisplay: ["HM", "Wedding", "Organizer"] as const,
  niche: "Wedding Organizer Bandung — Budgeting & Packaging",
  tagline: "Rencanamu, Eksekusi Kami",
  heroDesc: "HM Wedding Organizer hadir mewujudkan pernikahan impian Anda di Bandung & sekitarnya — dari budgeting cerdas, paket lengkap, hingga eksekusi hari H yang rapi dan profesional.",
  aboutDesc: "HM Wedding Organizer adalah wedding organizer di Bandung yang hadir dengan pendekatan berbeda: kami membantu pasangan merencanakan pernikahan indah sesuai anggaran, mulai dari budgeting, pemilihan paket, perencanaan detail, hingga koordinasi penuh di hari istimewa Anda. Dengan portofolio ratusan pasangan, kami siap jadi mitra terpercaya Anda.",
  city: "Bandung, Jawa Barat",
  address: "Jl. Cipadati, Cluster Darul Abror, Cinunuk, Bandung",
  year: "2020",
  heroImg: "/img/wedding1.jpg",
  metaTitle: "HM Wedding Organizer Bandung — Budgeting, Paket & Planning Pernikahan",
  metaDesc: "Wedding Organizer Bandung dengan layanan budgeting, packaging, dan planning pernikahan. HM WO siap wujudkan pernikahan impian Anda sesuai anggaran.",
};
// ============================================================

export const WHATSAPP_NUMBER = "6287777282577"; // HM Wedding Organizer Bandung
export const PHONE_DISPLAY = "0877-7728-2577";

export const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export const NAV_LINKS = [
  { label: "Tentang", href: "#tentang" },
  { label: "Layanan", href: "#layanan" },
  { label: "Galeri", href: "#galeri" },
  { label: "Paket", href: "#paket" },
  { label: "Blog", href: "#blog" },
  { label: "Kontak", href: "#kontak" },
];

export const SERVICES = [
  {
    title: "Wedding Organizer",
    desc: "Koordinasi pernikahan menyeluruh — dari perencanaan, vendor, rundown, hingga hari H tanpa hambatan.",
    icon: "Sparkles",
  },
  {
    title: "Budgeting Pernikahan",
    desc: "Konsultasi anggaran cerdas agar pernikahan impian Anda terwujud tanpa melebihi budget.",
    icon: "ClipboardList",
  },
  {
    title: "Paket Pernikahan",
    desc: "Pilihan paket lengkap dan fleksibel — dari paket hemat hingga paket premium all-in.",
    icon: "Gift",
  },
  {
    title: "Perencanaan Detail",
    desc: "Planning menyeluruh dari 6–12 bulan sebelum hari H — rundown, vendor, hingga konsep dekorasi.",
    icon: "Star",
  },
  {
    title: "Koordinasi Vendor",
    desc: "Manajemen penuh seluruh vendor pernikahan — katering, foto/video, dekorasi, dan musik.",
    icon: "Heart",
  },
  {
    title: "Konsultasi Gratis",
    desc: "Konsultasi pertama gratis untuk memulai perjalanan menuju pernikahan impian Anda.",
    icon: "MessageCircle",
  },
];

export const GALLERY = [
  { src: "/img/wedding1.jpg", cat: "Wedding", h: "tall" },
  { src: "/img/wedding2.jpg", cat: "Dekorasi", h: "short" },
  { src: "/img/wedding3.jpg", cat: "Wedding", h: "short" },
  { src: "/img/wedding4.jpg", cat: "Dekorasi", h: "tall" },
  { src: "/img/wedding5.jpg", cat: "Event", h: "tall" },
  { src: "/img/wedding6.jpg", cat: "Wedding", h: "short" },
  { src: "/img/wedding7.jpg", cat: "Dokumentasi", h: "short" },
  { src: "/img/wedding8.jpg", cat: "Wedding", h: "tall" },
  { src: "/img/wedding9.jpg", cat: "Dekorasi", h: "short" },
];

export const GALLERY_TABS = ["Semua", "Wedding", "Dekorasi", "Event", "Dokumentasi"] as const;

type Pkg = { name: string; tag?: string; price: number; popular?: boolean; features: string[] };

export const WO_PACKAGES: Pkg[] = [
  {
    name: "Paket Starter",
    tag: "100 – 200 tamu",
    price: 5_500_000,
    features: [
      "Koordinator & 3 tim hari H",
      "Briefing & technical meeting",
      "Susunan acara & rundown",
      "Pendamping pengantin",
      "Konsultasi gratis",
    ],
  },
  {
    name: "Paket Regular",
    tag: "250 – 350 tamu",
    price: 8_500_000,
    popular: true,
    features: [
      "Koordinator senior & 5 tim hari H",
      "Briefing, TM & gladi resik",
      "Rundown, cue card & timeline",
      "Pendamping kedua pengantin",
      "Koordinasi seluruh vendor",
      "Konsultasi tak terbatas",
    ],
  },
  {
    name: "Paket Premium",
    tag: "400 – 500 tamu",
    price: 12_000_000,
    features: [
      "Koordinator senior & 8 tim hari H",
      "Briefing, TM & 2x gladi resik",
      "Custom rundown & timeline detail",
      "Pendamping & asisten keluarga",
      "Full vendor coordination",
      "Laporan & evaluasi pasca acara",
    ],
  },
  {
    name: "Paket Signature",
    tag: "500+ tamu / Big Event",
    price: 18_000_000,
    features: [
      "Event director & 12+ tim",
      "Unlimited meeting & planning",
      "Custom premium concept",
      "VIP escort keluarga inti",
      "Koordinasi vendor premium",
      "Konsep & supervisi penuh hari H",
    ],
  },
];

export const DEKOR_PACKAGES: Pkg[] = [
  { name: "Dekorasi Essentials", tag: "Simpel Elegan", price: 10_000_000, features: ["Pelaminan utama", "Backdrop akad", "Standing flower", "Photobooth sederhana", "Karpet & ornamen"] },
  { name: "Dekorasi Modern", tag: "Contemporary", price: 16_000_000, popular: true, features: ["Pelaminan premium", "Backdrop akad custom", "Fresh flower arrangement", "Photobooth instagramable", "Dekor meja tamu"] },
  { name: "Dekorasi Luxury", tag: "Full Floral", price: 22_000_000, features: ["Pelaminan luxury", "Full fresh flower", "Aisle & entrance deco", "Photobooth premium", "Styling area lengkap"] },
  { name: "Dekorasi Grand", tag: "Big Event", price: 35_000_000, features: ["Konsep ballroom / outdoor mewah", "Fresh flower & lighting dekoratif", "Stage & backdrop grand", "Photobooth signature", "Full area styling"] },
];

export const DOKUM_PACKAGES: Pkg[] = [
  { name: "Paket Silver", tag: "Akad only", price: 3_500_000, features: ["1 fotografer", "1 videografer", "200 foto edit", "Highlight video 1 menit", "Soft file lengkap"] },
  { name: "Paket Gold", tag: "Akad + Resepsi", price: 5_500_000, popular: true, features: ["2 fotografer", "1 videografer", "400 foto edit", "Highlight video 2 menit", "Album cetak premium"] },
  { name: "Paket Platinum", tag: "Full Day", price: 7_500_000, features: ["3 fotografer", "2 videografer", "Cinematic video 3 menit", "Same day edit", "Album & USB box"] },
  { name: "Paket Sinematik", tag: "Pre & Full Day", price: 9_500_000, features: ["Tim sinematik lengkap", "Pre-wedding session", "Cinematic video 5 menit", "Foto unlimited", "Album luxury box"] },
];

export const PROCESS_STEPS = [
  { n: "01", title: "Konsultasi Gratis", desc: "Ceritakan impian Anda. Kami dengar dan pahami setiap detail.", icon: "MessageCircle" },
  { n: "02", title: "Perencanaan Detail", desc: "Kami rancang konsep, rundown, dan koordinasikan semua vendor.", icon: "ClipboardList" },
  { n: "03", title: "Eksekusi Profesional", desc: "Hari H di tangan kami. Anda hadir, menikmati, dan bersinar.", icon: "HeartHandshake" },
  { n: "04", title: "Kenangan Selamanya", desc: "Dokumentasi indah sebagai warisan momen bahagia Anda.", icon: "Image" },
];

export const TESTIMONIALS = [
  {
    quote:
      "HM Wedding bantu kami bikin anggaran dari awal dan hasilnya pernikahan kami jauh lebih baik dari yang dibayangkan! Semua paket lengkap, tim-nya ramah dan cepat respons. Sangat recommended!",
    name: "Iqbal & Liana",
    date: "Mei 2026",
    avatar: "https://images.unsplash.com/photo-1529636798458-92182e662485?w=200&q=80",
  },
  {
    quote:
      "Awalnya khawatir budget terbatas, tapi HM Wedding kasih solusi paket yang pas banget. Hari H semua berjalan lancar, dekorasi cantik, dan kami bisa nikmati momen tanpa pikiran. Terima kasih!",
    name: "Vera & Yayan",
    date: "April 2026",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    quote:
      "Dari planning sampai hari H, HM Wedding selalu standby dan profesional. Koordinasinya rapi, vendor-vendor pilihan mereka berkualitas, dan hasilnya melampaui ekspektasi kami. Mantap!",
    name: "Risma & Riki",
    date: "Maret 2026",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
];

export const BLOG_POSTS = [
  {
    title: "7 Tren Wedding 2026 yang Wajib Anda Tahu Sebelum Menikah",
    cat: "Inspirasi",
    date: "10 Mei 2026",
    img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80",
  },
  {
    title: "Checklist Lengkap Persiapan Pernikahan 12 Bulan Sebelum Hari H",
    cat: "Panduan",
    date: "2 April 2026",
    img: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80",
  },
  {
    title: "Cara Memilih Wedding Organizer yang Tepat untuk Hari Spesial Anda",
    cat: "Tips",
    date: "15 Maret 2026",
    img: "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800&q=80",
  },
];

export const formatIDR = (n: number) =>
  "Rp " + n.toLocaleString("id-ID");
