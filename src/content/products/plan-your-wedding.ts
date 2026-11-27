import type { Product } from './schema';

export const planYourWedding: Product = {
  id: 'plan-your-wedding',
  slug: 'plan-your-wedding',
  name: 'Plan Your Wedding',
  category: { en: 'Wedding planning', id: 'Perencanaan pernikahan' },
  applicationUrl: 'https://planyourwedding.bulmar.tech/',
  publicationStatus: 'published',
  accent: 'rose',
  symbol: 'wedding',
  logo: '/products/plan-your-wedding/logo.png',
  screenshots: [],
  content: {
    en: {
      tagline: 'Less to keep track of. More to look forward to.',
      summary:
        'Explore wedding services, check dates, and follow your bookings and budget in one planning journey.',
      description:
        'Plan Your Wedding brings the search for wedding vendors together with booking details, payment records, and planning progress. Couples can explore packages while vendors manage their services and orders.',
      audience:
        'Couples preparing a wedding and vendors offering wedding services. Vendor and administrator tools follow their respective account roles.',
      problem:
        'Wedding plans span dates, packages, conversations, and payments. Keeping each decision connected to its booking makes the preparation easier to follow.',
      features: [
        {
          title: 'Find suitable services',
          description:
            'Browse packages with category, location, price, and capacity filters, then visit a vendor’s public store.',
        },
        {
          title: 'Check your date',
          description:
            'Check package availability for the selected date before submitting a booking.',
        },
        {
          title: 'Follow your budget',
          description:
            'Review committed bookings, verified payments, remaining budget, and outstanding bills as distinct amounts.',
        },
        {
          title: 'Keep the conversation together',
          description:
            'Use order conversations and notifications to follow the details attached to a booking.',
        },
        {
          title: 'Track payment evidence',
          description:
            'Upload payment evidence and follow its review status and history.',
        },
        {
          title: 'Manage planning progress',
          description:
            'Follow wedding tasks, booking status, and eligible order reviews through the application.',
        },
      ],
      steps: [
        {
          title: 'Explore the options',
          description:
            'Find services by category and review the vendor’s packages and portfolio.',
        },
        {
          title: 'Check and book',
          description:
            'Choose a date, check availability, and review booking details before submitting.',
        },
        {
          title: 'Record your payment',
          description:
            'Follow the payment instructions, upload evidence, and wait for the applicable review.',
        },
        {
          title: 'Follow the preparation',
          description:
            'Check orders, budget, conversations, and tasks as your plans move forward.',
        },
      ],
      useCase: {
        title: 'Keep a vendor booking connected to the plan',
        description:
          'Find a package for your wedding date, check availability, then follow its booking and payment record alongside the rest of your budget.',
      },
      limitations: [
        'Payments use uploaded evidence and review; uploading evidence does not mean a payment is already verified.',
        'Availability and order actions depend on the selected package, account role, and current order status.',
        'A wedding organizer is not presented as a separate supported account role without further confirmation.',
      ],
      faqs: [
        {
          question: 'Can I check a package before booking?',
          answer:
            'Yes. The booking flow includes a date availability check. Availability can change and is checked again when needed.',
        },
        {
          question: 'How are payments confirmed?',
          answer:
            'The application records uploaded payment evidence and its review history. Follow the booking instructions and check the resulting payment status.',
        },
        {
          question: 'Why are remaining budget and outstanding bills different?',
          answer:
            'Remaining budget accounts for committed bookings. Outstanding bills are amounts still due on those bookings; verified payments are tracked separately.',
        },
      ],
      seo: {
        title: 'Plan Your Wedding — Wedding planning | Bulmar Tech',
        description:
          'Explore wedding services, check date availability, and follow bookings, payment records, and your wedding budget with Plan Your Wedding.',
      },
    },
    id: {
      tagline: 'Persiapan lebih tertata. Hari bahagia lebih dinanti.',
      summary:
        'Temukan layanan pernikahan, periksa tanggal, dan ikuti pesanan serta anggaran dalam satu perjalanan persiapan.',
      description:
        'Plan Your Wedding menghubungkan pencarian vendor dengan rincian pesanan, catatan pembayaran, dan progres persiapan. Calon pengantin dapat menjelajahi paket, sementara vendor mengelola layanan dan pesanannya.',
      audience:
        'Calon pengantin yang menyiapkan pernikahan dan vendor penyedia layanan. Fasilitas vendor dan administrator mengikuti peran akunnya.',
      problem:
        'Persiapan pernikahan melibatkan tanggal, paket, percakapan, dan pembayaran. Menghubungkan setiap keputusan dengan pesanannya membantu persiapan lebih mudah diikuti.',
      features: [
        {
          title: 'Temukan layanan yang sesuai',
          description:
            'Jelajahi paket dengan filter kategori, lokasi, harga, dan kapasitas, lalu kunjungi toko publik vendor.',
        },
        {
          title: 'Periksa tanggal',
          description:
            'Periksa ketersediaan paket pada tanggal pilihan sebelum mengajukan pesanan.',
        },
        {
          title: 'Pantau anggaran',
          description:
            'Lihat nilai pesanan, pembayaran terverifikasi, sisa anggaran, dan sisa tagihan sebagai informasi yang berbeda.',
        },
        {
          title: 'Percakapan tetap terhubung',
          description:
            'Gunakan percakapan pesanan dan notifikasi untuk mengikuti rincian pemesanan.',
        },
        {
          title: 'Telusuri bukti pembayaran',
          description:
            'Unggah bukti pembayaran, lalu ikuti status dan riwayat pemeriksaannya.',
        },
        {
          title: 'Ikuti progres persiapan',
          description:
            'Pantau tugas pernikahan, status pesanan, dan ulasan pesanan yang memenuhi syarat melalui aplikasi.',
        },
      ],
      steps: [
        {
          title: 'Jelajahi pilihan',
          description:
            'Cari layanan berdasarkan kategori, lalu tinjau paket dan portofolio vendor.',
        },
        {
          title: 'Periksa dan pesan',
          description:
            'Pilih tanggal, periksa ketersediaan, lalu tinjau rincian sebelum mengirim pesanan.',
        },
        {
          title: 'Catat pembayaran',
          description:
            'Ikuti petunjuk pembayaran, unggah bukti, dan tunggu pemeriksaan yang berlaku.',
        },
        {
          title: 'Ikuti persiapan',
          description:
            'Pantau pesanan, anggaran, percakapan, dan tugas seiring rencana berjalan.',
        },
      ],
      useCase: {
        title: 'Hubungkan pesanan vendor dengan rencana',
        description:
          'Cari paket untuk tanggal pernikahan Anda, periksa ketersediaannya, lalu ikuti pesanan dan catatan pembayaran bersama informasi anggaran lainnya.',
      },
      limitations: [
        'Pembayaran menggunakan unggah bukti dan pemeriksaan. Mengunggah bukti tidak berarti pembayaran sudah terverifikasi.',
        'Ketersediaan dan tindakan pesanan mengikuti paket, peran akun, dan status pesanan.',
        'Wedding organizer belum dinyatakan sebagai peran akun terpisah yang didukung.',
      ],
      faqs: [
        {
          question: 'Bisakah memeriksa paket sebelum memesan?',
          answer:
            'Bisa. Alur pemesanan menyediakan pemeriksaan tanggal. Ketersediaan dapat berubah dan diperiksa kembali bila diperlukan.',
        },
        {
          question: 'Bagaimana pembayaran dikonfirmasi?',
          answer:
            'Aplikasi mencatat bukti pembayaran yang diunggah beserta riwayat pemeriksaannya. Ikuti petunjuk pesanan dan periksa status pembayaran setelah ditinjau.',
        },
        {
          question: 'Mengapa sisa anggaran berbeda dari sisa tagihan?',
          answer:
            'Sisa anggaran memperhitungkan nilai pesanan yang sudah dibuat. Sisa tagihan adalah jumlah yang belum dibayar pada pesanan tersebut; pembayaran terverifikasi dicatat terpisah.',
        },
      ],
      seo: {
        title: 'Plan Your Wedding — Perencanaan pernikahan | Bulmar Tech',
        description:
          'Temukan layanan pernikahan, periksa tanggal, dan ikuti pesanan, catatan pembayaran, serta anggaran bersama Plan Your Wedding.',
      },
    },
  },
};
