import {
  Check,
  ArrowRight,
  ScanBarcode,
  CalendarDays,
  Wallet,
  Heart,
  FileText,
} from 'lucide-react';
import type { Locale } from '@/i18n/routing';
export function ConceptPreview({
  symbol,
  locale,
}: {
  symbol: string;
  locale: Locale;
}) {
  const id = locale === 'id';
  if (symbol === 'autoid' || symbol === 'scan')
    return (
      <div className="concept-reader">
        <div className="concept-license">
          <span className="mono">
            {symbol === 'autoid' ? 'PDF417' : 'DRIVER LICENSE'}
          </span>
          {symbol === 'autoid' ? (
            <div className="barcode-pattern" aria-hidden="true" />
          ) : (
            <div className="license-lines" aria-hidden="true">
              <div />
              <i />
              <i />
              <i />
            </div>
          )}
          <span className="concept-stamp">
            {id ? 'ILUSTRASI' : 'ILLUSTRATION'}
          </span>
        </div>
        <ArrowRight size={22} />
        <div className="concept-output">
          <ScanBarcode size={24} />
          <span>{id ? 'Data terstruktur' : 'Structured data'}</span>
          <code>{'{ name, number, dates }'}</code>
        </div>
      </div>
    );
  if (symbol === 'wedding')
    return (
      <div className="concept-life wedding-concept">
        <Heart size={39} strokeWidth={1.2} />
        <span className="concept-large">
          {id ? 'Ruang untuk\nrencana bahagia.' : 'Room for\nyour big day.'}
        </span>
        <div className="concept-step">
          <CalendarDays size={18} />
          {id ? 'Layanan → Paket → Pemesanan' : 'Services → Packages → Booking'}
        </div>
        <span className="concept-small">
          {id
            ? 'Ilustrasi perjalanan persiapan'
            : 'Illustration of the planning journey'}
        </span>
      </div>
    );
  if (symbol === 'finance')
    return (
      <div className="concept-life finance-concept">
        <Wallet size={39} strokeWidth={1.2} />
        <span className="concept-large">
          {id
            ? 'Rencana bersama.\nLebih terarah.'
            : 'Shared plans.\nClearer decisions.'}
        </span>
        <div className="finance-flow">
          <span>
            <Check size={16} />
            {id ? 'Kontribusi' : 'Contribute'}
          </span>
          <span>
            <FileText size={16} />
            {id ? 'Pengajuan' : 'Request'}
          </span>
          <span>
            <Check size={16} />
            {id ? 'Tinjauan' : 'Review'}
          </span>
        </div>
        <span className="concept-small">
          {id
            ? 'Ilustrasi alur kas keluarga'
            : 'Illustration of a family fund workflow'}
        </span>
      </div>
    );
  return (
    <div className="concept-life">
      <span className="mono">SOURCE → PROCESS → DESTINATION</span>
    </div>
  );
}
