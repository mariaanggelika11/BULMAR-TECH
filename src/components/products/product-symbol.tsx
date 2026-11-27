import {
  Workflow,
  Heart,
  ScanLine,
  ScanBarcode,
  Wallet,
  Building2,
} from 'lucide-react';
const icons = {
  connect: Workflow,
  wedding: Heart,
  scan: ScanLine,
  autoid: ScanBarcode,
  finance: Wallet,
  construction: Building2,
};
export type SymbolName = keyof typeof icons;
export function ProductSymbol({
  symbol,
  accent,
  className = '',
}: {
  symbol: SymbolName;
  accent: string;
  className?: string;
}) {
  const Icon = icons[symbol];
  return (
    <span className={`product-symbol accent-${accent} ${className}`}>
      <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
    </span>
  );
}
