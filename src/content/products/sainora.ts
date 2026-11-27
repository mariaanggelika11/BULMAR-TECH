import type { Product } from './schema';

export const sainora: Product = {
  id: 'sainora',
  slug: 'sainora',
  name: 'Sainora',
  category: { en: 'Construction management', id: 'Manajemen konstruksi' },
  applicationUrl: 'https://sainora.bulmar.tech/',
  publicationStatus: 'published',
  productStatus: 'development',
  accent: 'orange',
  symbol: 'construction',
  logo: '/products/sainora/logo.svg',
  screenshots: [
    {
      src: '/products/sainora/overview.webp',
      width: 1440,
      height: 1705,
      alt: {
        en: 'Sainora project overview with sample workspace data',
        id: 'Ringkasan proyek Sainora dengan data workspace contoh',
      },
      caption: {
        en: 'Project overview in a development workspace. Project and financial data shown are examples.',
        id: 'Ringkasan proyek pada workspace pengembangan. Data proyek dan keuangan yang ditampilkan adalah contoh.',
      },
    },
    {
      src: '/products/sainora/login.webp',
      width: 1440,
      height: 1050,
      alt: {
        en: 'Sainora workspace sign-in screen',
        id: 'Halaman masuk workspace Sainora',
      },
      caption: {
        en: 'The application’s workspace sign-in screen.',
        id: 'Tampilan masuk ke workspace aplikasi.',
      },
    },
  ],
  content: {
    en: {
      tagline: 'Keep the work connected, from drawing to decision.',
      summary:
        'Coordinate construction projects through document revisions, reviews, contracts, budgets, and recorded activity.',
      description:
        'Sainora is a construction and architecture management application in development. It connects project documents and revisions with role-based review, contract records, budgets, and project activity so teams can follow the context behind a decision.',
      audience:
        'Project managers, site teams, architects, engineering reviewers, finance, and accounting staff working within assigned projects.',
      problem:
        'Project information crosses roles and versions. Teams need to know which document was reviewed, who decided, and which approved record informs the next activity.',
      features: [
        {
          title: 'Project and role structure',
          description:
            'Organize projects, branches, memberships, and access according to assigned responsibilities.',
        },
        {
          title: 'Document revisions',
          description:
            'Keep document versions, PDF records, review requests, and revision history connected.',
        },
        {
          title: 'Review and publication',
          description:
            'Follow parallel technical reviews, final project-manager decisions, and a separate publication step.',
        },
        {
          title: 'Contracts and budgets',
          description:
            'Manage draft contracts, addenda, budget revisions, and their applicable approval workflows.',
        },
        {
          title: 'Recorded financial activity',
          description:
            'Follow invoices, verified costs, and recorded payments without treating payments as additional costs.',
        },
        {
          title: 'Project progress and reports',
          description:
            'Work with schedules, recorded physical progress, and project reports within the implemented development scope.',
        },
      ],
      steps: [
        {
          title: 'Work within your project',
          description:
            'Open a project using the access assigned to your account and role.',
        },
        {
          title: 'Submit the current record',
          description:
            'Add a document revision or prepare the relevant draft for review.',
        },
        {
          title: 'Review with context',
          description:
            'Assigned reviewers make decisions, with revisions and reasons kept in the record.',
        },
        {
          title: 'Follow approved activity',
          description:
            'Use approved and published records to follow related contract, budget, and project activity.',
        },
      ],
      useCase: {
        title: 'Follow a drawing through review',
        description:
          'A site team submits a revised document. Assigned architectural and engineering reviewers respond before the project manager’s final decision. Publication remains a separate action.',
      },
      limitations: [
        'Sainora is in development. The full business requirements are not yet implemented or accepted for operational use.',
        'Development accounting records are not official financial statements. Certified electronic signatures and external accounting integrations are not provided.',
        'Internal document approval is separate from a legally certified electronic signature.',
        'Project access, migration readiness, retention, and selected workflows need acceptance before live operational use.',
      ],
      faqs: [
        {
          question: 'Is every planned Sainora module available?',
          answer:
            'No. The application has implemented development workflows, but the full requirements remain incomplete. The product is presented as in development.',
        },
        {
          question: 'Does approving a drawing publish it immediately?',
          answer:
            'No. Technical review and final approval are separate from publication. Access and available actions depend on the assigned role.',
        },
        {
          question: 'Does Sainora issue certified electronic signatures?',
          answer:
            'No. Internal approval records do not constitute a certified electronic-signature service.',
        },
        {
          question: 'Are the screenshots showing a real client project?',
          answer:
            'No. The selected development screenshots use sample project and financial data.',
        },
      ],
      seo: {
        title: 'Sainora — Construction project management | Bulmar Tech',
        description:
          'Explore Sainora’s development workflows for construction documents, revisions, project reviews, contracts, budgets, and recorded activity.',
      },
    },
    id: {
      tagline: 'Hubungkan pekerjaan, dari gambar hingga keputusan.',
      summary:
        'Koordinasikan proyek konstruksi melalui revisi dokumen, review, kontrak, anggaran, dan catatan aktivitas.',
      description:
        'Sainora adalah aplikasi pengelolaan konstruksi dan arsitektur yang masih dalam pengembangan. Aplikasi menghubungkan dokumen dan revisi proyek dengan review sesuai peran, catatan kontrak, anggaran, dan aktivitas agar tim dapat menelusuri konteks suatu keputusan.',
      audience:
        'Manajer proyek, tim lapangan, arsitek, reviewer teknik, bagian keuangan, dan akuntansi sesuai penugasan proyek.',
      problem:
        'Informasi proyek melintasi peran dan versi. Tim perlu mengetahui dokumen yang diperiksa, pengambil keputusan, dan catatan yang disahkan sebagai dasar aktivitas berikutnya.',
      features: [
        {
          title: 'Struktur proyek dan peran',
          description:
            'Atur proyek, cabang, keanggotaan, dan akses sesuai tanggung jawab yang ditetapkan.',
        },
        {
          title: 'Revisi dokumen',
          description:
            'Hubungkan versi dokumen, catatan PDF, pengajuan review, dan riwayat revisi.',
        },
        {
          title: 'Review dan penerbitan',
          description:
            'Ikuti review teknis paralel, keputusan akhir manajer proyek, dan tahap penerbitan yang terpisah.',
        },
        {
          title: 'Kontrak dan anggaran',
          description:
            'Kelola draft kontrak, addendum, revisi anggaran, dan alur pengesahan yang berlaku.',
        },
        {
          title: 'Catatan aktivitas keuangan',
          description:
            'Ikuti invoice, biaya terverifikasi, dan pembayaran tercatat tanpa menghitung pembayaran sebagai biaya tambahan.',
        },
        {
          title: 'Progres dan laporan proyek',
          description:
            'Gunakan jadwal, progres fisik tercatat, dan laporan proyek sesuai cakupan pengembangan yang telah diimplementasikan.',
        },
      ],
      steps: [
        {
          title: 'Buka proyek yang ditugaskan',
          description:
            'Akses proyek menggunakan hak yang diberikan kepada akun dan peran Anda.',
        },
        {
          title: 'Ajukan catatan terbaru',
          description:
            'Tambahkan revisi dokumen atau siapkan draft terkait untuk ditinjau.',
        },
        {
          title: 'Tinjau dengan konteks',
          description:
            'Reviewer yang ditugaskan memberikan keputusan, sementara revisi dan alasan tetap tercatat.',
        },
        {
          title: 'Ikuti aktivitas yang disahkan',
          description:
            'Gunakan catatan yang disahkan dan diterbitkan untuk mengikuti aktivitas kontrak, anggaran, dan proyek.',
        },
      ],
      useCase: {
        title: 'Ikuti gambar melalui tahap review',
        description:
          'Tim lapangan mengajukan revisi dokumen. Reviewer arsitektur dan teknik yang ditunjuk memberi tanggapan sebelum keputusan akhir manajer proyek. Penerbitan tetap merupakan tindakan terpisah.',
      },
      limitations: [
        'Sainora masih dalam pengembangan. Seluruh kebutuhan bisnis belum selesai diimplementasikan atau diterima untuk penggunaan operasional.',
        'Catatan akuntansi pengembangan bukan laporan keuangan resmi. Tanda tangan elektronik tersertifikasi dan integrasi akuntansi eksternal belum disediakan.',
        'Persetujuan dokumen internal terpisah dari tanda tangan elektronik yang tersertifikasi secara hukum.',
        'Akses proyek, kesiapan migrasi, retensi, dan alur terpilih memerlukan penerimaan sebelum penggunaan operasional.',
      ],
      faqs: [
        {
          question: 'Apakah semua modul rencana Sainora sudah tersedia?',
          answer:
            'Belum. Aplikasi memiliki alur pengembangan yang telah diimplementasikan, tetapi seluruh kebutuhan belum selesai. Produk diperkenalkan dengan status dalam pengembangan.',
        },
        {
          question: 'Apakah persetujuan gambar langsung menerbitkannya?',
          answer:
            'Tidak. Review teknis dan persetujuan akhir terpisah dari penerbitan. Akses serta tindakan mengikuti peran yang ditugaskan.',
        },
        {
          question:
            'Apakah Sainora menerbitkan tanda tangan elektronik tersertifikasi?',
          answer:
            'Tidak. Catatan persetujuan internal bukan layanan tanda tangan elektronik tersertifikasi.',
        },
        {
          question: 'Apakah screenshot menampilkan proyek klien sebenarnya?',
          answer:
            'Tidak. Screenshot pengembangan yang dipilih menggunakan data proyek dan keuangan contoh.',
        },
      ],
      seo: {
        title: 'Sainora — Pengelolaan proyek konstruksi | Bulmar Tech',
        description:
          'Kenali alur pengembangan Sainora untuk dokumen konstruksi, revisi, review proyek, kontrak, anggaran, dan catatan aktivitas.',
      },
    },
  },
};
