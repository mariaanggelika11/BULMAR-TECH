import type { Product } from './schema';

export const autoid: Product = {
  id: 'autoid',
  slug: 'autoid',
  name: 'AutoID',
  category: { en: 'Barcode processing', id: 'Pemrosesan barcode' },
  applicationUrl: 'https://autoid.bulmar.tech/',
  publicationStatus: 'published',
  accent: 'violet',
  symbol: 'autoid',
  logo: '/products/autoid/logo.svg',
  screenshots: [],
  content: {
    en: {
      tagline: 'Read the information behind the barcode.',
      summary:
        'Read PDF417 data from the back of a US driver license and review its structured fields.',
      description:
        'AutoID scans the barcode on the back of a US driver license through a camera or an uploaded image. It parses the encoded information into readable fields. A separate step can capture the card portrait and compare it with a configured reference dataset.',
      audience:
        'Operators evaluating US driver license barcode reading and configured card-portrait comparison workflows.',
      problem:
        'The information encoded in a barcode is hard to inspect directly. Decoding and parsing present it as fields that an operator can review.',
      features: [
        {
          title: 'Camera or barcode photo',
          description:
            'Scan the back of the card live or upload a photo with the complete PDF417 barcode visible.',
        },
        {
          title: 'Structured license details',
          description:
            'Review parsed names, license number, dates, address, and other supported AAMVA fields.',
        },
        {
          title: 'Raw barcode inspection',
          description:
            'Keep the decoded PDF417 text available alongside the structured result.',
        },
        {
          title: 'Card-portrait comparison',
          description:
            'The next step captures a portrait from the front of the card and compares it with a configured server dataset.',
        },
      ],
      steps: [
        {
          title: 'Provide the back of the card',
          description:
            'Use the camera or choose a clear photo of the complete barcode.',
        },
        {
          title: 'Decode and parse',
          description:
            'The application reads PDF417 and extracts the supported AAMVA fields.',
        },
        {
          title: 'Review the workflow result',
          description:
            'Inspect license details. If using the comparison workflow, capture the front-card portrait and review the dataset match separately.',
        },
      ],
      useCase: {
        title: 'Review encoded information as fields',
        description:
          'Use a permitted test document to compare parsed license details with the decoded barcode text. Treat a portrait comparison as a separate result, not proof of identity.',
      },
      limitations: [
        'PDF417 is a barcode format, not a PDF document. The current input flow uses camera images or image uploads; PDF-file input is not supported.',
        'Reading a barcode does not establish document authenticity, identity, or driving eligibility.',
        'Portrait comparison depends on the configured reference dataset. It does not include a user selfie or liveness check.',
        'Barcode quality, glare, focus, and document layout can affect reading. No universal country coverage or accuracy percentage is claimed.',
      ],
      faqs: [
        {
          question: 'Does PDF417 mean I should upload a PDF?',
          answer:
            'No. PDF417 is the name of a two-dimensional barcode. Use a photo of the barcode or the camera; the current application does not accept PDF documents.',
        },
        {
          question: 'How is AutoID different from Scan Driver License?',
          answer:
            'AutoID decodes information embedded in the back-side PDF417 barcode. Scan Driver License reads visible printed text on the front using OCR.',
        },
        {
          question: 'Does a successful match verify someone’s identity?',
          answer:
            'No. Barcode reading and similarity to a reference portrait do not establish authenticity, consent, identity, or liveness.',
        },
        {
          question: 'Is an Android download available here?',
          answer:
            'This website does not distribute a release APK for AutoID. The web application remains the available link from this product page.',
        },
      ],
      seo: {
        title: 'AutoID — PDF417 driver license reading | Bulmar Tech',
        description:
          'Explore AutoID’s camera and image-based PDF417 reading, structured license fields, and separate card-portrait comparison workflow.',
      },
    },
    id: {
      tagline: 'Baca informasi di balik barcode.',
      summary:
        'Baca data PDF417 pada sisi belakang SIM Amerika Serikat dan tinjau field terstrukturnya.',
      description:
        'AutoID memindai barcode sisi belakang SIM Amerika Serikat melalui kamera atau gambar yang diunggah. Informasi di dalamnya diurai menjadi field yang mudah dibaca. Tahap terpisah dapat menangkap potret pada kartu dan membandingkannya dengan dataset referensi yang dikonfigurasi.',
      audience:
        'Operator yang mengevaluasi pembacaan barcode SIM Amerika Serikat dan alur perbandingan potret kartu dengan dataset yang dikonfigurasi.',
      problem:
        'Informasi dalam barcode sulit diperiksa langsung. Pembacaan dan penguraian data menyajikannya sebagai field yang bisa ditinjau operator.',
      features: [
        {
          title: 'Kamera atau foto barcode',
          description:
            'Pindai sisi belakang kartu secara langsung atau unggah foto dengan seluruh barcode PDF417 terlihat.',
        },
        {
          title: 'Rincian SIM terstruktur',
          description:
            'Tinjau nama, nomor SIM, tanggal, alamat, dan field AAMVA lain yang didukung.',
        },
        {
          title: 'Pemeriksaan teks barcode',
          description:
            'Lihat teks PDF417 yang berhasil dibaca bersama hasil terstrukturnya.',
        },
        {
          title: 'Perbandingan potret kartu',
          description:
            'Tahap berikutnya menangkap potret dari depan kartu untuk dibandingkan dengan dataset server yang dikonfigurasi.',
        },
      ],
      steps: [
        {
          title: 'Siapkan sisi belakang kartu',
          description:
            'Gunakan kamera atau pilih foto seluruh barcode yang jelas.',
        },
        {
          title: 'Baca dan uraikan',
          description:
            'Aplikasi membaca PDF417 lalu mengekstrak field AAMVA yang didukung.',
        },
        {
          title: 'Tinjau hasil alur',
          description:
            'Periksa rincian SIM. Jika menggunakan alur perbandingan, tangkap potret depan kartu lalu tinjau hasil pencocokannya secara terpisah.',
        },
      ],
      useCase: {
        title: 'Tinjau data barcode sebagai field',
        description:
          'Gunakan dokumen uji yang diizinkan untuk membandingkan rincian SIM dengan teks barcode hasil pembacaan. Perlakukan perbandingan potret sebagai hasil terpisah, bukan bukti identitas.',
      },
      limitations: [
        'PDF417 adalah format barcode, bukan dokumen PDF. Alur input saat ini menggunakan kamera atau unggahan gambar; berkas PDF belum didukung.',
        'Keberhasilan membaca barcode tidak membuktikan keaslian dokumen, identitas, atau kelayakan mengemudi.',
        'Perbandingan potret bergantung pada dataset referensi yang dikonfigurasi. Tidak ada selfie pengguna atau pemeriksaan liveness.',
        'Kualitas barcode, pantulan, fokus, dan tata letak dokumen dapat memengaruhi hasil. Tidak ada klaim dukungan semua negara atau persentase akurasi.',
      ],
      faqs: [
        {
          question: 'Apakah PDF417 berarti harus mengunggah PDF?',
          answer:
            'Tidak. PDF417 adalah nama barcode dua dimensi. Gunakan foto barcode atau kamera; aplikasi saat ini tidak menerima dokumen PDF.',
        },
        {
          question: 'Apa perbedaan AutoID dengan Scan Driver License?',
          answer:
            'AutoID mengurai informasi dalam barcode PDF417 sisi belakang. Scan Driver License membaca teks tercetak pada sisi depan melalui OCR.',
        },
        {
          question: 'Apakah hasil cocok memverifikasi identitas seseorang?',
          answer:
            'Tidak. Pembacaan barcode dan kemiripan dengan potret referensi tidak membuktikan keaslian, persetujuan, identitas, atau liveness.',
        },
        {
          question: 'Apakah unduhan Android tersedia di sini?',
          answer:
            'Website ini belum mendistribusikan APK release AutoID. Tautan pada halaman produk mengarah ke aplikasi web.',
        },
      ],
      seo: {
        title: 'AutoID — Pembacaan PDF417 SIM | Bulmar Tech',
        description:
          'Kenali pembacaan PDF417 melalui kamera dan gambar, field SIM terstruktur, serta alur terpisah perbandingan potret kartu pada AutoID.',
      },
    },
  },
};
