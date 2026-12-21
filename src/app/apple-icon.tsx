import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0A544E 0%, #109675 100%)',
          borderRadius: 38,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: 120,
            gap: 18,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: 'rgba(255,255,255,0.96)',
              borderRadius: 14,
              padding: '14px 16px',
            }}
          >
            <div style={{ width: 16, height: 16, borderRadius: 999, background: '#0A544E' }} />
            <div style={{ width: 58, height: 10, borderRadius: 999, background: 'rgba(10,84,78,0.72)' }} />
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              alignSelf: 'flex-end',
              gap: 8,
              background: 'rgba(255,255,255,0.92)',
              borderRadius: 14,
              padding: '12px 14px',
              width: 82,
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: 999, background: '#10B981' }} />
            <div style={{ width: 32, height: 9, borderRadius: 999, background: 'rgba(16,185,129,0.75)' }} />
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
