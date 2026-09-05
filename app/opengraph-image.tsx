import { ImageResponse } from 'next/og';

export const alt = 'Aura — quiet soundscapes and sitting practice in the browser';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#070709',
          color: '#ededed',
          padding: '72px 80px',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              background: '#ededed',
              color: '#070709',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              fontWeight: 600,
              fontFamily: 'system-ui, sans-serif',
            }}
          >
            A
          </div>
          <span
            style={{
              fontSize: 28,
              fontFamily: 'system-ui, sans-serif',
              letterSpacing: '-0.03em',
            }}
          >
            Aura
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.1,
              letterSpacing: '-0.04em',
              maxWidth: 900,
            }}
          >
            Quiet soundscapes for listening and sitting.
          </div>
          <div
            style={{
              fontSize: 24,
              color: '#a1a1aa',
              fontFamily: 'system-ui, sans-serif',
            }}
          >
            Quiet soundscapes and sitting practice in the browser.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
