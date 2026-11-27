import { ImageResponse } from 'next/og';
export const alt = 'Bulmar Tech — Software for work and everyday life';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default async function OpenGraph({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 70,
        background: '#F6F7F9',
        color: '#142033',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 34 }}
      >
        <div
          style={{
            display: 'flex',
            background: '#2557D6',
            color: 'white',
            padding: '4px 18px',
            borderRadius: 12,
            fontWeight: 700,
          }}
        >
          b.
        </div>
        <span>bulmar tech</span>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          fontSize: 76,
          fontWeight: 700,
          lineHeight: 1.12,
          letterSpacing: '-3px',
        }}
      >
        <span>
          {locale === 'id' ? 'Untuk pekerjaan kompleks.' : 'For complex work.'}
        </span>
        <span style={{ color: '#2557D6' }}>
          {locale === 'id' ? 'Dan keseharian Anda.' : 'And everyday life.'}
        </span>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          borderTop: '1px solid #DCE1E8',
          paddingTop: 22,
          fontSize: 21,
          color: '#596579',
        }}
      >
        <span>Integration · Documents · Finance · Planning · Construction</span>
        <span>bulmar.tech ↗</span>
      </div>
    </div>,
    size,
  );
}
