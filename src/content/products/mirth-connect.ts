import type { Product } from './schema';

export const mirthConnect: Product = {
  id: 'mirth-connect',
  slug: 'mirth-connect',
  name: 'Mirth Connect',
  category: { en: 'System integration', id: 'Integrasi sistem' },
  applicationUrl: 'https://connect.bulmar.tech/',
  publicationStatus: 'published',
  productStatus: 'development',
  accent: 'blue',
  symbol: 'connect',
  screenshots: [
    {
      src: '/products/mirth-connect/source.webp',
      width: 1440,
      height: 900,
      alt: {
        en: 'Source connector configuration for a synthetic integration channel',
        id: 'Konfigurasi source connector untuk channel integrasi sintetis',
      },
      caption: {
        en: 'Source connector setup in a synthetic test channel.',
        id: 'Pengaturan source connector pada channel pengujian sintetis.',
      },
    },
    {
      src: '/products/mirth-connect/transformation.webp',
      width: 1280,
      height: 900,
      alt: {
        en: 'Source-to-target field mapping in channel configuration',
        id: 'Pemetaan field sumber ke tujuan pada konfigurasi channel',
      },
      caption: {
        en: 'Field mapping in the application’s transformation step.',
        id: 'Pemetaan field pada tahap transformasi aplikasi.',
      },
    },
    {
      src: '/products/mirth-connect/overview.webp',
      width: 1440,
      height: 1200,
      alt: {
        en: 'Integration overview with synthetic test channels',
        id: 'Ringkasan integrasi dengan channel pengujian sintetis',
      },
      caption: {
        en: 'Integration overview using test data.',
        id: 'Ringkasan integrasi menggunakan data pengujian.',
      },
    },
  ],
  content: {
    en: {
      tagline: 'Make different systems speak the same language.',
      summary:
        'Receive, transform, and route messages between systems through configurable integration channels.',
      description:
        'Mirth Connect brings source connectors, field mapping, delivery destinations, and message monitoring into one workflow. Build a channel around the data you receive, test its transformation, then manage its published configuration.',
      audience:
        'Developers and integration operators connecting systems that exchange HTTP, JSON, XML, text, or HL7 v2 messages.',
      problem:
        'Connecting two systems means more than moving a message. Formats differ, fields need mapping, and failed deliveries need a traceable place to be reviewed.',
      features: [
        {
          title: 'A guided channel workflow',
          description:
            'Configure Source, Transformation, Destinations, and Review & Test in a consistent sequence.',
        },
        {
          title: 'Filters and field mapping',
          description:
            'Apply field-based filters, map source fields to target fields, and configure format-aware validation.',
        },
        {
          title: 'Independent destinations',
          description:
            'Configure destination connectors and outbound formats, including HTTP and HL7 v2 over MLLP.',
        },
        {
          title: 'Test before delivery',
          description:
            'Preview transformations with test messages. Connection checks are separate from sending messages.',
        },
        {
          title: 'Published revisions and monitoring',
          description:
            'Keep drafts separate from active channel revisions and review message status, history, and operational errors.',
        },
        {
          title: 'Channel import and export',
          description:
            'Move channel configurations using this application’s own XML format.',
        },
      ],
      steps: [
        {
          title: 'Define the source',
          description:
            'Choose a connector and the incoming message format for your channel.',
        },
        {
          title: 'Map and filter',
          description:
            'Set the field mappings, validation rules, and destinations required by the receiving systems.',
        },
        {
          title: 'Review and test',
          description:
            'Inspect generated output with synthetic test data before publishing a revision.',
        },
        {
          title: 'Run and observe',
          description:
            'Start the reviewed channel and use the message monitor to investigate delivery results.',
        },
      ],
      useCase: {
        title: 'From incoming JSON to a receiving system',
        description:
          'Map fields from an incoming JSON message to the format expected by a destination. Use synthetic data to check the mapping before enabling delivery.',
      },
      limitations: [
        'The application is in development. Operational deployment needs environment-specific testing and acceptance.',
        'Its channel XML format is application-specific. Native NextGen/Mirth Connect exports are not supported by this importer.',
        'A connection probe or successful transformation does not prove that a destination accepted a business transaction.',
        'The product name does not imply affiliation with or endorsement by NextGen Healthcare or the third-party Mirth Connect product.',
      ],
      faqs: [
        {
          question: 'Which message formats can I work with?',
          answer:
            'The implementation includes JSON, XML, text, and HL7 v2. The connector and configuration determine how each format is received and sent.',
        },
        {
          question: 'Can I import a native Mirth Connect channel?',
          answer:
            'No. Import accepts channel configuration XML from this application. Native NextGen/Mirth exports are explicitly rejected.',
        },
        {
          question: 'Does testing send a message to the destination?',
          answer:
            'Transformation preview does not make a network request. Connection checks and sending synthetic messages are separate actions.',
        },
      ],
      seo: {
        title: 'Mirth Connect — System integration | Bulmar Tech',
        description:
          'Explore configurable integration channels, field mapping, transformation testing, and message monitoring in Bulmar Tech’s Mirth Connect.',
      },
    },
    id: {
      tagline: 'Bantu sistem yang berbeda berbicara dalam bahasa yang sama.',
      summary:
        'Terima, transformasikan, dan arahkan pesan antarsistem melalui channel integrasi yang dapat dikonfigurasi.',
      description:
        'Mirth Connect menyatukan source connector, pemetaan field, tujuan pengiriman, dan pemantauan pesan dalam satu alur kerja. Buat channel sesuai data yang diterima, uji transformasinya, lalu kelola konfigurasi yang dipublikasikan.',
      audience:
        'Developer dan operator integrasi yang menghubungkan sistem melalui HTTP, JSON, XML, teks, atau pesan HL7 v2.',
      problem:
        'Menghubungkan dua sistem bukan sekadar memindahkan pesan. Format bisa berbeda, field perlu dipetakan, dan pengiriman yang gagal perlu ditelusuri.',
      features: [
        {
          title: 'Alur konfigurasi channel',
          description:
            'Atur Source, Transformation, Destinations, dan Review & Test secara berurutan.',
        },
        {
          title: 'Filter dan pemetaan field',
          description:
            'Terapkan filter berbasis field, petakan field sumber ke tujuan, dan atur validasi sesuai format pesan.',
        },
        {
          title: 'Pengaturan tiap tujuan',
          description:
            'Tentukan connector dan format keluaran per tujuan, termasuk HTTP dan HL7 v2 melalui MLLP.',
        },
        {
          title: 'Uji sebelum mengirim',
          description:
            'Periksa hasil transformasi dengan pesan uji. Pemeriksaan koneksi terpisah dari pengiriman pesan.',
        },
        {
          title: 'Revisi dan pemantauan',
          description:
            'Pisahkan draft dari revisi channel aktif, lalu telusuri status pesan, riwayat, dan kendala operasional.',
        },
        {
          title: 'Impor dan ekspor channel',
          description:
            'Pindahkan konfigurasi channel menggunakan format XML khusus aplikasi ini.',
        },
      ],
      steps: [
        {
          title: 'Tentukan sumber',
          description: 'Pilih connector dan format pesan masuk untuk channel.',
        },
        {
          title: 'Petakan dan saring',
          description:
            'Atur pemetaan field, validasi, dan tujuan sesuai kebutuhan sistem penerima.',
        },
        {
          title: 'Tinjau dan uji',
          description:
            'Periksa keluaran dengan data sintetis sebelum memublikasikan revisi.',
        },
        {
          title: 'Jalankan dan pantau',
          description:
            'Aktifkan channel yang sudah ditinjau dan telusuri hasil pengiriman melalui monitor pesan.',
        },
      ],
      useCase: {
        title: 'Dari JSON masuk ke sistem penerima',
        description:
          'Petakan field pesan JSON ke format yang dibutuhkan tujuan. Gunakan data sintetis untuk memeriksa hasil sebelum pengiriman diaktifkan.',
      },
      limitations: [
        'Aplikasi masih dalam pengembangan. Penggunaan operasional membutuhkan pengujian dan penerimaan sesuai lingkungan penerapan.',
        'XML channel memakai format khusus aplikasi ini. Impor ekspor native NextGen/Mirth Connect belum didukung.',
        'Pemeriksaan koneksi atau transformasi yang berhasil tidak membuktikan transaksi bisnis telah diterima tujuan.',
        'Nama produk tidak menyatakan afiliasi atau dukungan resmi dari NextGen Healthcare maupun produk Mirth Connect pihak ketiga.',
      ],
      faqs: [
        {
          question: 'Format pesan apa yang dapat digunakan?',
          answer:
            'Implementasi mencakup JSON, XML, teks, dan HL7 v2. Connector dan konfigurasinya menentukan cara format tersebut diterima dan dikirim.',
        },
        {
          question: 'Bisakah mengimpor channel native Mirth Connect?',
          answer:
            'Belum. Impor menerima XML konfigurasi channel dari aplikasi ini. Ekspor native NextGen/Mirth ditolak secara eksplisit.',
        },
        {
          question: 'Apakah pengujian mengirim pesan ke tujuan?',
          answer:
            'Preview transformasi tidak melakukan request jaringan. Pemeriksaan koneksi dan pengiriman pesan sintetis merupakan tindakan terpisah.',
        },
      ],
      seo: {
        title: 'Mirth Connect — Integrasi sistem | Bulmar Tech',
        description:
          'Kenali channel integrasi, pemetaan field, pengujian transformasi, dan pemantauan pesan pada Mirth Connect dari Bulmar Tech.',
      },
    },
  },
};
