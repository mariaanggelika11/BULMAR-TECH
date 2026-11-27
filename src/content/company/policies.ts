import type { Locale } from '@/i18n/routing';

type PolicySection = { id: string; title: string; paragraphs: string[] };
export type Policy = {
  title: string;
  description: string;
  intro: string;
  updatedLabel: string;
  contentsLabel: string;
  sections: PolicySection[];
};

export const policyUpdatedAt = '2026-11-27';

export const privacyPolicy: Record<Locale, Policy> = {
  en: {
    title: 'Privacy policy',
    description:
      'How the Bulmar Tech product website handles website visits and optional contact enquiries.',
    intro:
      'This policy describes the Bulmar Tech product website. The applications linked from it operate separately and may have their own privacy information.',
    updatedLabel: 'Last updated',
    contentsLabel: 'On this page',
    sections: [
      {
        id: 'scope',
        title: '1. What this website does',
        paragraphs: [
          'This website introduces Bulmar Tech and its products, explains product workflows, and links to the separate applications. You do not need an account to browse it.',
          'The website does not connect to the applications’ operational databases and does not receive driver license images, construction documents, or family financial records. Do not include these in a contact enquiry.',
        ],
      },
      {
        id: 'visits',
        title: '2. Browsing and technical information',
        paragraphs: [
          'The website does not include analytics trackers or advertising scripts. It does not use a language-preference cookie; the selected language is part of the page address.',
          'The hosting server and reverse proxy may process technical request information, such as an IP address, requested path, time, and response status, to serve the website and manage its operation. Log settings and retention depend on the hosting configuration.',
        ],
      },
      {
        id: 'contact',
        title: '3. Contact enquiries',
        paragraphs: [
          'When messaging is available, the contact form asks for your name, email address, product or topic, and message. These details are used to respond to your enquiry. Do not submit passwords, identity documents, or financial records.',
          'The form validates your input and uses a hidden spam-check field. The server also checks request origin, limits request size, and works with the reverse proxy’s request limits. These checks help manage inappropriate or excessive submissions.',
          'If you choose the WhatsApp contact link, your conversation takes place in WhatsApp, separately from this website. This website does not receive or store WhatsApp conversations.',
          'An accepted enquiry is passed to the configured email service as a plain-text email. Your validated email address is used as the reply address. This website does not keep enquiries in its own database; a copy may remain in the receiving mailbox and email-service systems according to their configuration.',
          'Messaging is shown only when the service is available. If it is unavailable, you can use an official contact option displayed on the contact page, if one is listed. There is no automatic retry after a delivery timeout.',
        ],
      },
      {
        id: 'downloads',
        title: '4. Downloads and external applications',
        paragraphs: [
          'Following a product link opens the separate application. The information you provide there is handled by that application, rather than by this product website.',
          'The Dana Keluarga download link opens its separate official download website. Release information and file downloads are provided there.',
          'If an Android release is offered, downloading it creates an ordinary file request to the release server. This website does not treat a download request as proof of installation or completed use.',
        ],
      },
      {
        id: 'choices',
        title: '5. Your choices and questions',
        paragraphs: [
          'You can browse the product information without sending a message or opening an application. Contact submissions are optional; include only the information needed for your enquiry.',
          'For questions about information you have submitted through this website, use an official contact channel displayed on the contact page when available. For data entered into an application, use that application’s own help or privacy channel.',
        ],
      },
      {
        id: 'changes',
        title: '6. Policy updates',
        paragraphs: [
          'This policy may be updated when the website’s actual operation changes. The date above identifies this published version.',
        ],
      },
    ],
  },
  id: {
    title: 'Kebijakan privasi',
    description:
      'Cara website produk Bulmar Tech menangani kunjungan website dan pertanyaan melalui kanal kontak opsional.',
    intro:
      'Kebijakan ini menjelaskan website produk Bulmar Tech. Aplikasi yang ditautkan beroperasi terpisah dan dapat memiliki informasi privasinya sendiri.',
    updatedLabel: 'Terakhir diperbarui',
    contentsLabel: 'Di halaman ini',
    sections: [
      {
        id: 'scope',
        title: '1. Fungsi website ini',
        paragraphs: [
          'Website ini memperkenalkan Bulmar Tech dan produknya, menjelaskan alur penggunaan, serta menyediakan tautan menuju aplikasi terpisah. Anda tidak memerlukan akun untuk membaca informasi di sini.',
          'Website tidak terhubung ke database operasional aplikasi dan tidak menerima gambar SIM, dokumen konstruksi, atau catatan keuangan keluarga. Jangan sertakan data tersebut dalam pertanyaan kontak.',
        ],
      },
      {
        id: 'visits',
        title: '2. Kunjungan dan informasi teknis',
        paragraphs: [
          'Website tidak menyertakan pelacak analytics atau skrip iklan. Website tidak memakai cookie preferensi bahasa; bahasa yang dipilih tercantum pada alamat halaman.',
          'Server hosting dan reverse proxy dapat memproses informasi request teknis, seperti alamat IP, path yang diminta, waktu, dan status respons, untuk melayani website dan mengelola operasinya. Pengaturan dan masa penyimpanan log mengikuti konfigurasi hosting.',
        ],
      },
      {
        id: 'contact',
        title: '3. Pertanyaan melalui kontak',
        paragraphs: [
          'Saat pengiriman pesan tersedia, formulir meminta nama, alamat email, produk atau topik, dan pesan Anda. Informasi ini digunakan untuk menanggapi pertanyaan. Jangan kirim kata sandi, dokumen identitas, atau catatan keuangan.',
          'Formulir memvalidasi input dan memakai kolom tersembunyi untuk pemeriksaan spam. Server juga memeriksa origin request, membatasi ukuran request, dan bekerja bersama pembatasan request pada reverse proxy. Pemeriksaan ini membantu menangani pengiriman yang tidak sesuai atau berlebihan.',
          'Jika Anda memilih tautan kontak WhatsApp, percakapan berlangsung di WhatsApp, terpisah dari website ini. Website ini tidak menerima atau menyimpan percakapan WhatsApp.',
          'Pertanyaan yang diterima diteruskan ke layanan email yang dikonfigurasi sebagai email teks biasa. Alamat email Anda yang telah divalidasi digunakan sebagai alamat balasan. Website tidak menyimpan pertanyaan dalam database sendiri; salinan dapat berada di kotak email penerima dan sistem layanan email sesuai konfigurasinya.',
          'Pengiriman pesan hanya ditampilkan ketika layanan tersedia. Jika belum tersedia, Anda dapat menggunakan pilihan kontak resmi yang tercantum pada halaman kontak, jika ada. Tidak ada pengiriman ulang otomatis setelah batas waktu pengiriman habis.',
        ],
      },
      {
        id: 'downloads',
        title: '4. Unduhan dan aplikasi eksternal',
        paragraphs: [
          'Tautan produk membuka aplikasi yang terpisah. Informasi yang diberikan di sana ditangani oleh aplikasi tersebut, bukan website produk ini.',
          'Tautan unduhan Dana Keluarga membuka website unduhan resmi yang terpisah. Informasi release dan pengunduhan berkas disediakan di sana.',
          'Jika release Android ditawarkan, pengunduhan menghasilkan request berkas biasa ke server distribusi. Website tidak menganggap request unduhan sebagai bukti pemasangan atau penggunaan yang selesai.',
        ],
      },
      {
        id: 'choices',
        title: '5. Pilihan dan pertanyaan Anda',
        paragraphs: [
          'Anda dapat membaca informasi produk tanpa mengirim pesan atau membuka aplikasi. Pengiriman pertanyaan bersifat opsional; sertakan hanya informasi yang diperlukan.',
          'Untuk pertanyaan tentang informasi yang dikirim melalui website ini, gunakan kanal resmi yang ditampilkan pada halaman kontak ketika tersedia. Untuk data yang dimasukkan ke suatu aplikasi, gunakan kanal bantuan atau privasi aplikasi tersebut.',
        ],
      },
      {
        id: 'changes',
        title: '6. Pembaruan kebijakan',
        paragraphs: [
          'Kebijakan ini dapat diperbarui ketika cara kerja website berubah. Tanggal di atas menunjukkan versi yang dipublikasikan.',
        ],
      },
    ],
  },
};

export const termsOfUse: Record<Locale, Policy> = {
  en: {
    title: 'Terms of use',
    description:
      'The scope and conditions for browsing Bulmar Tech product information, opening applications, and using optional contact or downloads.',
    intro:
      'These terms describe the use of the Bulmar Tech product website and the limits of the information provided here.',
    updatedLabel: 'Last updated',
    contentsLabel: 'On this page',
    sections: [
      {
        id: 'website',
        title: '1. Product information',
        paragraphs: [
          'This website introduces six separate applications and helps you choose a product. Each product page describes its intended purpose, supported workflow, and relevant limitations.',
          'Product information reflects the version reviewed for this website. Features, requirements, and availability can change. A product introduction or application link does not guarantee uninterrupted access or suitability for a particular operational use.',
        ],
      },
      {
        id: 'applications',
        title: '2. Separate applications',
        paragraphs: [
          'Opening an application takes you outside this product website. Accounts, data, permissions, transactions, and operational workflows belong to the application you open. Read its own instructions and terms before use.',
          'Some products are in development. Review the product’s status and limitations before relying on it in a live workflow. Screenshots use examples or synthetic data and do not establish live operational readiness.',
        ],
      },
      {
        id: 'limits',
        title: '3. Interpret results within their limits',
        paragraphs: [
          'Driver license text extraction, barcode reading, and portrait similarity do not prove identity, document authenticity, liveness, or driving eligibility. Important extracted values require review.',
          'Dana Keluarga records family financial activity; it is not presented as a bank, digital wallet, or external credit provider. Recording a transfer does not automatically move or confirm money.',
          'Internal construction document approvals are separate from certified electronic signatures. Development accounting records are not presented as official financial statements.',
        ],
      },
      {
        id: 'downloads',
        title: '4. Android release downloads',
        paragraphs: [
          'An Android download is offered only when a published release is available through this website. Review the displayed version, requirements, file size, and checksum before installation.',
          'Installation is your choice and should follow Android’s instructions. Keep Google Play Protect enabled. Updating an existing installation requires a compatible package and signing key; do not remove application data to work around an update problem without understanding the consequences.',
        ],
      },
      {
        id: 'responsible-use',
        title: '5. Responsible use and enquiries',
        paragraphs: [
          'Use the website for lawful product discovery and enquiries. Do not attempt to disrupt the website, bypass its controls, submit spam, or send content you are not authorized to share.',
          'Where messaging is available, send only the details needed for your question. Do not attach or include identity documents, passwords, or private financial records. A success message means the configured email service accepted the message; it does not guarantee delivery to the recipient’s inbox.',
        ],
      },
      {
        id: 'names',
        title: '6. Product names and materials',
        paragraphs: [
          'Product names identify the applications described. A reference to a third-party technology or name does not by itself indicate ownership, certification, endorsement, or affiliation.',
          'The Mirth Connect page describes Bulmar Tech’s independent application. It does not claim official affiliation with NextGen Healthcare or the third-party Mirth Connect product.',
        ],
      },
      {
        id: 'updates',
        title: '7. Updates and questions',
        paragraphs: [
          'The website’s information and these terms may change as the products and website develop. The date above identifies this published version.',
          'Use an official channel on the contact page when available for questions about this website. Application-specific questions should follow the relevant application’s own help options.',
        ],
      },
    ],
  },
  id: {
    title: 'Ketentuan penggunaan',
    description:
      'Ruang lingkup penggunaan informasi produk Bulmar Tech, akses aplikasi, serta fitur kontak dan unduhan opsional.',
    intro:
      'Ketentuan ini menjelaskan penggunaan website produk Bulmar Tech dan batas informasi yang disediakan di sini.',
    updatedLabel: 'Terakhir diperbarui',
    contentsLabel: 'Di halaman ini',
    sections: [
      {
        id: 'website',
        title: '1. Informasi produk',
        paragraphs: [
          'Website ini memperkenalkan enam aplikasi terpisah dan membantu Anda memilih produk. Setiap halaman produk menjelaskan tujuan, alur yang didukung, dan batasan yang relevan.',
          'Informasi produk mengikuti versi yang ditinjau untuk website ini. Fitur, persyaratan, dan ketersediaan dapat berubah. Pengenalan produk atau tautan aplikasi tidak menjamin akses tanpa gangguan maupun kesesuaian untuk penggunaan operasional tertentu.',
        ],
      },
      {
        id: 'applications',
        title: '2. Aplikasi terpisah',
        paragraphs: [
          'Membuka aplikasi membawa Anda keluar dari website produk ini. Akun, data, hak akses, transaksi, dan alur operasional berada pada aplikasi yang dibuka. Pelajari petunjuk dan ketentuannya sebelum menggunakan.',
          'Sebagian produk masih dalam pengembangan. Periksa status dan batasan produk sebelum mengandalkannya pada alur operasional. Screenshot menggunakan data contoh atau sintetis dan tidak membuktikan kesiapan operasional langsung.',
        ],
      },
      {
        id: 'limits',
        title: '3. Pahami hasil sesuai batasannya',
        paragraphs: [
          'Ekstraksi teks SIM, pembacaan barcode, dan kemiripan potret tidak membuktikan identitas, keaslian dokumen, liveness, atau kelayakan mengemudi. Nilai penting hasil ekstraksi perlu ditinjau.',
          'Dana Keluarga mencatat aktivitas keuangan keluarga; aplikasi tidak diperkenalkan sebagai bank, dompet digital, atau penyedia kredit eksternal. Pencatatan transfer tidak otomatis memindahkan atau mengonfirmasi dana.',
          'Persetujuan dokumen konstruksi internal terpisah dari tanda tangan elektronik tersertifikasi. Catatan akuntansi pengembangan tidak diperkenalkan sebagai laporan keuangan resmi.',
        ],
      },
      {
        id: 'downloads',
        title: '4. Unduhan release Android',
        paragraphs: [
          'Unduhan Android hanya ditawarkan saat release yang dipublikasikan tersedia melalui website ini. Periksa versi, persyaratan, ukuran berkas, dan checksum sebelum memasang.',
          'Pemasangan adalah pilihan Anda dan mengikuti petunjuk Android. Tetap aktifkan Google Play Protect. Pembaruan instalasi memerlukan paket dan kunci penandatangan yang kompatibel; jangan menghapus data aplikasi untuk mengatasi masalah pembaruan tanpa memahami akibatnya.',
        ],
      },
      {
        id: 'responsible-use',
        title: '5. Penggunaan dan pertanyaan',
        paragraphs: [
          'Gunakan website untuk mengenal produk dan mengirim pertanyaan secara sah. Jangan mencoba mengganggu website, melewati pengendaliannya, mengirim spam, atau menyampaikan konten yang tidak berhak Anda bagikan.',
          'Saat pengiriman pesan tersedia, kirim hanya rincian yang diperlukan. Jangan sertakan dokumen identitas, kata sandi, atau catatan keuangan pribadi. Pesan berhasil berarti layanan email yang dikonfigurasi menerima pesan; hal ini tidak menjamin pesan masuk inbox penerima.',
        ],
      },
      {
        id: 'names',
        title: '6. Nama dan materi produk',
        paragraphs: [
          'Nama produk mengidentifikasi aplikasi yang dijelaskan. Penyebutan teknologi atau nama pihak ketiga tidak dengan sendirinya menyatakan kepemilikan, sertifikasi, dukungan, atau afiliasi.',
          'Halaman Mirth Connect menjelaskan aplikasi independen Bulmar Tech. Halaman tersebut tidak menyatakan afiliasi resmi dengan NextGen Healthcare atau produk Mirth Connect pihak ketiga.',
        ],
      },
      {
        id: 'updates',
        title: '7. Pembaruan dan pertanyaan',
        paragraphs: [
          'Informasi website dan ketentuan ini dapat berubah seiring pengembangan produk serta website. Tanggal di atas menunjukkan versi yang dipublikasikan.',
          'Gunakan kanal resmi pada halaman kontak ketika tersedia untuk pertanyaan tentang website ini. Pertanyaan khusus aplikasi mengikuti pilihan bantuan yang disediakan aplikasi terkait.',
        ],
      },
    ],
  },
};
