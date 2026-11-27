import type { Product } from './schema';

export const scanDriverLicense: Product = {
  id: 'scan-driver-license',
  slug: 'scan-driver-license',
  name: 'Scan Driver License',
  category: { en: 'Document processing', id: 'Pemrosesan dokumen' },
  applicationUrl: 'https://scandriverlicense.bulmar.tech/',
  publicationStatus: 'published',
  productStatus: 'development',
  accent: 'teal',
  symbol: 'scan',
  screenshots: [
    {
      src: '/products/scan-driver-license/upload.webp',
      width: 1440,
      height: 1100,
      alt: {
        en: 'Scan Driver License image input with upload and camera options',
        id: 'Input gambar Scan Driver License dengan pilihan unggah dan kamera',
      },
      caption: {
        en: 'The application’s image upload and camera input screen.',
        id: 'Tampilan unggah gambar dan input kamera pada aplikasi.',
      },
    },
    {
      src: '/products/scan-driver-license/result.webp',
      width: 1440,
      height: 1283,
      alt: {
        en: 'OCR results for a clearly labeled synthetic test license',
        id: 'Hasil OCR untuk SIM uji sintetis dengan label jelas',
      },
      caption: {
        en: 'Extraction from a synthetic test document. These are sample results, not an accuracy guarantee.',
        id: 'Ekstraksi dokumen uji sintetis. Contoh hasil ini bukan jaminan akurasi.',
      },
    },
  ],
  content: {
    en: {
      tagline: 'From the front of a card to information you can review.',
      summary:
        'Read printed information from the front of a US driver license, review the results, and export structured JSON.',
      description:
        'Scan Driver License uses optical character recognition to read visible text on the front of a driver license. Upload a photo or use the camera, adjust the image, then run an analysis when you are ready. The application’s interface is also identified as Clearline.',
      audience:
        'Operators and developers evaluating front-side US driver license text extraction with a review step.',
      problem:
        'Typing printed document details by hand is repetitive. OCR can prepare the information for review while keeping the source image available for checking.',
      features: [
        {
          title: 'Photo or camera input',
          description:
            'Choose a JPEG, PNG, or WebP image up to 10 MB, or capture a photo with an available camera.',
        },
        {
          title: 'Control the analysis',
          description:
            'Preview the document, rotate it, or adjust the crop before selecting Analyze document.',
        },
        {
          title: 'Review printed details',
          description:
            'Inspect detected names, license number, dates, address, and issuing information alongside the document.',
        },
        {
          title: 'Correct and export',
          description:
            'Review uncertain values, edit details, and download the structured results as JSON.',
        },
        {
          title: 'Inspect detected image regions',
          description:
            'Review document, portrait, signature, or other image regions when the detector finds them.',
        },
      ],
      steps: [
        {
          title: 'Provide the front image',
          description:
            'Upload a clear front-side photo or use the camera. Keep the complete card visible.',
        },
        {
          title: 'Prepare the image',
          description:
            'Check the preview and adjust crop or rotation if necessary.',
        },
        {
          title: 'Analyze and review',
          description:
            'Select Analyze document, compare the results with the image, and correct uncertain fields.',
        },
        {
          title: 'Export the result',
          description:
            'Download reviewed information as JSON for your own permitted workflow.',
        },
      ],
      useCase: {
        title: 'Prepare document details for review',
        description:
          'Use a synthetic license image to evaluate how printed information becomes editable fields and JSON. Check every important value before using a result.',
      },
      limitations: [
        'This is a development application for US driver license fronts. Support for every state design or real-world image condition is not established.',
        'Blur, glare, small text, perspective, and cropping can affect extraction. Results require human review.',
        'OCR reads document content. It does not verify authenticity, identity, driving eligibility, or DMV records.',
        'PDF, HEIC, and driver license back-side barcode decoding are not part of this front-image input flow.',
      ],
      faqs: [
        {
          question: 'How is this different from AutoID?',
          answer:
            'Scan Driver License reads printed text on the front using OCR. AutoID reads the PDF417 barcode on the back and includes a separate card-portrait comparison workflow.',
        },
        {
          question: 'Which files can I upload?',
          answer:
            'Use JPEG, PNG, or WebP images up to 10 MB. Export an HEIC photo to JPEG first. The current input flow does not accept PDF files.',
        },
        {
          question: 'Why does a result need review?',
          answer:
            'Image quality and document layout can cause incorrect or missing values. Compare extracted details with the source image before using them.',
        },
        {
          question: 'Does this website receive my license image?',
          answer:
            'The Bulmar Tech product website does not accept document uploads. Image processing takes place in the separate application, under its own configuration and terms.',
        },
      ],
      seo: {
        title: 'Scan Driver License — Front-side OCR | Bulmar Tech',
        description:
          'Read printed information from the front of a US driver license, review extracted fields, and export JSON with Scan Driver License.',
      },
    },
    id: {
      tagline: 'Dari sisi depan kartu menjadi informasi yang bisa ditinjau.',
      summary:
        'Baca informasi tercetak pada sisi depan SIM Amerika Serikat, tinjau hasilnya, dan ekspor sebagai JSON terstruktur.',
      description:
        'Scan Driver License memakai OCR untuk membaca teks yang terlihat pada sisi depan SIM. Unggah foto atau gunakan kamera, sesuaikan gambar, lalu jalankan analisis saat siap. Antarmuka aplikasi ini juga menggunakan identitas Clearline.',
      audience:
        'Operator dan developer yang mengevaluasi ekstraksi teks sisi depan SIM Amerika Serikat dengan tahap pemeriksaan hasil.',
      problem:
        'Mengetik informasi dokumen secara manual adalah pekerjaan berulang. OCR membantu menyiapkan data untuk ditinjau sambil mempertahankan gambar sumber sebagai pembanding.',
      features: [
        {
          title: 'Input foto atau kamera',
          description:
            'Pilih gambar JPEG, PNG, atau WebP hingga 10 MB, atau ambil foto melalui kamera yang tersedia.',
        },
        {
          title: 'Kendalikan analisis',
          description:
            'Tinjau dokumen, putar gambar, atau sesuaikan crop sebelum memilih Analyze document.',
        },
        {
          title: 'Tinjau informasi tercetak',
          description:
            'Periksa nama, nomor SIM, tanggal, alamat, dan informasi penerbit yang terbaca bersama gambar dokumen.',
        },
        {
          title: 'Koreksi dan ekspor',
          description:
            'Tinjau nilai yang perlu diperiksa, sunting detail, lalu unduh hasil terstruktur sebagai JSON.',
        },
        {
          title: 'Periksa area gambar',
          description:
            'Tinjau potongan dokumen, potret, tanda tangan, atau area lain ketika berhasil ditemukan detektor.',
        },
      ],
      steps: [
        {
          title: 'Siapkan gambar depan',
          description:
            'Unggah foto sisi depan yang jelas atau gunakan kamera. Pastikan seluruh kartu terlihat.',
        },
        {
          title: 'Sesuaikan gambar',
          description:
            'Periksa preview, lalu atur crop atau rotasi bila diperlukan.',
        },
        {
          title: 'Analisis dan tinjau',
          description:
            'Pilih Analyze document, bandingkan hasil dengan gambar, lalu koreksi field yang meragukan.',
        },
        {
          title: 'Ekspor hasil',
          description:
            'Unduh informasi yang telah ditinjau sebagai JSON untuk alur penggunaan yang diizinkan.',
        },
      ],
      useCase: {
        title: 'Siapkan rincian dokumen untuk diperiksa',
        description:
          'Gunakan gambar SIM sintetis untuk mengevaluasi perubahan informasi tercetak menjadi field yang dapat disunting dan JSON. Periksa setiap nilai penting sebelum digunakan.',
      },
      limitations: [
        'Aplikasi ini masih dalam pengembangan untuk sisi depan SIM Amerika Serikat. Dukungan seluruh desain negara bagian dan kondisi foto nyata belum dibuktikan.',
        'Buram, pantulan, teks kecil, perspektif, dan pemotongan gambar dapat memengaruhi hasil. Pemeriksaan manusia tetap diperlukan.',
        'OCR membaca isi dokumen. Proses ini tidak memverifikasi keaslian, identitas, kelayakan mengemudi, atau catatan DMV.',
        'Berkas PDF, HEIC, dan pembacaan barcode sisi belakang tidak termasuk alur input gambar depan ini.',
      ],
      faqs: [
        {
          question: 'Apa bedanya dengan AutoID?',
          answer:
            'Scan Driver License membaca teks tercetak di sisi depan melalui OCR. AutoID membaca barcode PDF417 di sisi belakang dan memiliki alur terpisah untuk membandingkan potret pada kartu.',
        },
        {
          question: 'Berkas apa yang bisa diunggah?',
          answer:
            'Gunakan JPEG, PNG, atau WebP hingga 10 MB. Ekspor foto HEIC menjadi JPEG terlebih dahulu. Alur input saat ini tidak menerima berkas PDF.',
        },
        {
          question: 'Mengapa hasil perlu ditinjau?',
          answer:
            'Kualitas foto dan tata letak dokumen dapat menyebabkan nilai salah atau tidak terbaca. Bandingkan rincian hasil dengan gambar sumber sebelum digunakan.',
        },
        {
          question: 'Apakah website ini menerima gambar SIM saya?',
          answer:
            'Website produk Bulmar Tech tidak menerima unggahan dokumen. Pemrosesan gambar berlangsung di aplikasi terpisah sesuai konfigurasi dan ketentuannya sendiri.',
        },
      ],
      seo: {
        title: 'Scan Driver License — OCR sisi depan | Bulmar Tech',
        description:
          'Baca informasi tercetak pada sisi depan SIM Amerika Serikat, periksa field hasil ekstraksi, dan ekspor JSON dengan Scan Driver License.',
      },
    },
  },
};
