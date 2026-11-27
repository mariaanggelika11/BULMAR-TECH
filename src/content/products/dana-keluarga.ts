import type { Product } from './schema';

export const danaKeluarga: Product = {
  id: 'dana-keluarga',
  slug: 'dana-keluarga',
  name: 'Dana Keluarga',
  category: { en: 'Family finance', id: 'Keuangan keluarga' },
  applicationUrl: 'https://danakeluarga.bulmar.tech/',
  publicationStatus: 'published',
  updatedAt: '2026-11-27',
  releaseId: 'dana-keluarga-1.0.1',
  accent: 'amber',
  symbol: 'finance',
  logo: '/products/dana-keluarga/logo.svg',
  screenshots: [],
  content: {
    en: {
      tagline: 'A clearer picture of the money you manage together.',
      summary:
        'Keep family cash, contributions, fund requests, and transaction records connected.',
      description:
        'Dana Keluarga helps a family manage its shared cash records. Members can report contributions and request funds, while the assigned managers review the relevant activity and follow the family ledger.',
      audience:
        'Families managing a shared fund, family members reporting activity, and designated fund managers.',
      problem:
        'Shared cash can be difficult to follow when contributions, withdrawals, and requests live in separate conversations. A connected record helps everyone understand the activity relevant to their role.',
      features: [
        {
          title: 'Family cash overview',
          description:
            'See family cash, reserved amounts, and the contribution information available to your role.',
        },
        {
          title: 'Contribution records',
          description:
            'Report a contribution and follow its review. Confirmed contributions are recorded in the family ledger.',
        },
        {
          title: 'Fund requests and approvals',
          description:
            'Request funds against available contributions, with any loan portion following the configured approval process.',
        },
        {
          title: 'Transaction history',
          description:
            'Review recorded incoming and outgoing activity together with its purpose and status.',
        },
        {
          title: 'Manual payment confirmation',
          description:
            'Report an installment bank transfer and follow the manager’s acceptance or rejection.',
        },
        {
          title: 'Web and Android access',
          description:
            'Use the web application. Android release information is provided separately on the downloads page.',
        },
      ],
      steps: [
        {
          title: 'Join your family workspace',
          description:
            'Sign in with the family and role assigned to your account.',
        },
        {
          title: 'Record or request',
          description:
            'Report contributions, follow available funds, or submit a fund request.',
        },
        {
          title: 'Follow the review',
          description:
            'Check the applicable contribution, approval, or transfer-confirmation status.',
        },
        {
          title: 'Review the records',
          description:
            'Use the ledger and activity history to follow the cash recorded for your family.',
        },
      ],
      useCase: {
        title: 'Follow a contribution from report to record',
        description:
          'A member reports a contribution. A designated manager checks the incoming funds, then the confirmed contribution appears in the ledger and relevant contribution balance.',
      },
      limitations: [
        'Dana Keluarga is a record-management application. It is not a bank, digital wallet, or external credit provider.',
        'Bank transfers are performed outside the application. Reporting a transfer does not automatically confirm receipt.',
        'Visible information and approval actions depend on family membership and assigned permissions.',
        'Android release files and their current version information are provided on the official Dana Keluarga download page.',
      ],
      faqs: [
        {
          question: 'Does the application move money automatically?',
          answer:
            'No. The verified workflow records and reviews activity. Bank transfers are made separately and confirmed by the designated fund manager.',
        },
        {
          question: 'When does a reported contribution affect the ledger?',
          answer:
            'A report remains pending until an authorized manager checks and confirms the incoming funds. It is then recorded as a contribution.',
        },
        {
          question: 'Who can approve a request?',
          answer:
            'The application follows the family’s assigned approval roles. A requester cannot approve their own loan request.',
        },
        {
          question: 'Where can I find the Android application?',
          answer:
            'Use the Android download link to open getdanakeluarga.bulmar.tech, the official Dana Keluarga download page. You can also continue to use the web application.',
        },
      ],
      seo: {
        title: 'Dana Keluarga — Shared family cash | Bulmar Tech',
        description:
          'Follow family cash, contributions, fund requests, approvals, and transaction records with Dana Keluarga.',
      },
    },
    id: {
      tagline: 'Lebih jelas melihat dana yang dikelola bersama.',
      summary:
        'Hubungkan kas keluarga, kontribusi, pengajuan dana, dan catatan transaksi.',
      description:
        'Dana Keluarga membantu keluarga mengelola pencatatan kas bersama. Anggota dapat melaporkan setoran dan mengajukan dana, sementara pengelola yang ditugaskan memeriksa aktivitas terkait dan mengikuti ledger keluarga.',
      audience:
        'Keluarga yang mengelola dana bersama, anggota yang melaporkan aktivitas, dan pengelola dana yang ditunjuk.',
      problem:
        'Kas bersama sulit dipantau ketika setoran, tarikan, dan pengajuan tersebar dalam percakapan. Catatan yang terhubung membantu setiap orang memahami aktivitas sesuai perannya.',
      features: [
        {
          title: 'Ringkasan kas keluarga',
          description:
            'Lihat kas keluarga, dana yang dicadangkan, dan informasi kontribusi sesuai hak akses.',
        },
        {
          title: 'Catatan kontribusi',
          description:
            'Laporkan setoran lalu ikuti pemeriksaannya. Kontribusi terkonfirmasi dicatat pada ledger keluarga.',
        },
        {
          title: 'Pengajuan dan persetujuan',
          description:
            'Ajukan dana berdasarkan kontribusi yang tersedia. Bagian pinjaman mengikuti alur persetujuan yang dikonfigurasi.',
        },
        {
          title: 'Riwayat transaksi',
          description:
            'Tinjau pemasukan dan pengeluaran yang tercatat bersama tujuan dan statusnya.',
        },
        {
          title: 'Konfirmasi transfer manual',
          description:
            'Laporkan transfer bank untuk cicilan, lalu ikuti keputusan pengelola dana.',
        },
        {
          title: 'Akses web dan Android',
          description:
            'Gunakan aplikasi web. Informasi release Android disediakan terpisah pada halaman unduhan.',
        },
      ],
      steps: [
        {
          title: 'Masuk ke workspace keluarga',
          description:
            'Masuk menggunakan akun dengan keluarga dan peran yang telah ditetapkan.',
        },
        {
          title: 'Catat atau ajukan',
          description:
            'Laporkan setoran, periksa dana yang tersedia, atau ajukan permintaan dana.',
        },
        {
          title: 'Ikuti pemeriksaan',
          description:
            'Periksa status kontribusi, persetujuan, atau konfirmasi transfer yang berlaku.',
        },
        {
          title: 'Tinjau catatan',
          description:
            'Gunakan ledger dan riwayat aktivitas untuk mengikuti kas yang dicatat keluarga.',
        },
      ],
      useCase: {
        title: 'Ikuti setoran dari laporan hingga pencatatan',
        description:
          'Anggota melaporkan setoran. Pengelola yang ditunjuk memeriksa dana masuk, lalu kontribusi yang terkonfirmasi tercatat pada ledger dan saldo kontribusi terkait.',
      },
      limitations: [
        'Dana Keluarga adalah aplikasi pengelolaan catatan. Aplikasi ini bukan bank, dompet digital, atau penyedia kredit eksternal.',
        'Transfer bank dilakukan di luar aplikasi. Pelaporan transfer tidak otomatis mengonfirmasi dana diterima.',
        'Informasi yang terlihat dan tindakan persetujuan mengikuti keanggotaan keluarga serta hak akses.',
        'Berkas release Android dan informasi versi terbarunya disediakan pada halaman unduhan resmi Dana Keluarga.',
      ],
      faqs: [
        {
          question: 'Apakah aplikasi memindahkan uang secara otomatis?',
          answer:
            'Tidak. Alur yang tersedia mencatat dan memeriksa aktivitas. Transfer bank dilakukan terpisah dan dikonfirmasi pengelola dana yang ditunjuk.',
        },
        {
          question: 'Kapan setoran yang dilaporkan masuk ledger?',
          answer:
            'Laporan tetap menunggu hingga pengelola berwenang memeriksa dan mengonfirmasi dana masuk. Setelah itu, setoran dicatat sebagai kontribusi.',
        },
        {
          question: 'Siapa yang bisa menyetujui pengajuan?',
          answer:
            'Aplikasi mengikuti peran persetujuan yang ditetapkan keluarga. Pemohon tidak dapat menyetujui pengajuan pinjamannya sendiri.',
        },
        {
          question: 'Di mana aplikasi Android bisa ditemukan?',
          answer:
            'Gunakan tautan unduhan Android untuk membuka getdanakeluarga.bulmar.tech, halaman unduhan resmi Dana Keluarga. Aplikasi web juga tetap dapat digunakan.',
        },
      ],
      seo: {
        title: 'Dana Keluarga — Kas bersama keluarga | Bulmar Tech',
        description:
          'Ikuti kas keluarga, kontribusi, pengajuan dana, persetujuan, dan catatan transaksi bersama Dana Keluarga.',
      },
    },
  },
};
