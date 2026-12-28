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
          background: 'linear-gradient(135deg, #243B53 0%, #486581 100%)',
          borderRadius: 42,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: 112,
            gap: 24,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <div style={{ width: 24, height: 24, borderRadius: 999, background: '#FFFFFF' }} />
            <div
              style={{
                width: 72,
                height: 16,
                borderRadius: 999,
                background: 'rgba(255,255,255,0.92)',
              }}
            />
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              alignSelf: 'flex-end',
              gap: 12,
              width: 76,
            }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 999,
                background: '#0F172A',
                border: '4px solid #FFFFFF',
              }}
            />
            <div
              style={{
                width: 40,
                height: 14,
                borderRadius: 999,
                background: 'rgba(255,255,255,0.82)',
              }}
            />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
