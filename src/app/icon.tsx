import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #05070d 0%, #0f172a 60%, #1e3a8a 100%)',
          borderRadius: '8px',
          border: '1px solid rgba(34, 211, 238, 0.45)',
          color: '#f8fafc',
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: '-0.03em',
          fontFamily: 'sans-serif',
        }}
      >
        AG
      </div>
    ),
    { ...size },
  );
}
