import { ImageResponse } from 'next/og';

export const alt = 'Aman Gupta — Software Developer | Full-Stack & GenAI';

export const size = {
  width: 1200,
  height: 630,
};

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
          padding: '64px',
          background:
            'radial-gradient(circle at 80% 25%, rgba(34, 211, 238, 0.18), transparent 45%), radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.2), transparent 50%), #05070d',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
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
                width: '56px',
                height: '56px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '14px',
                border: '1px solid rgba(34, 211, 238, 0.45)',
                background: 'rgba(15, 23, 42, 0.85)',
                fontSize: 24,
                fontWeight: 700,
                color: '#67e8f9',
              }}
            >
              AG
            </div>
            <span
              style={{
                fontSize: 20,
                color: '#94a3b8',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
              }}
            >
              Portfolio
            </span>
          </div>

          <span
            style={{
              padding: '10px 18px',
              borderRadius: '999px',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              background: 'rgba(56, 189, 248, 0.1)',
              color: '#67e8f9',
              fontSize: 18,
            }}
          >
            MANIT Bhopal • 2023–2027
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: 68, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.05 }}>
            Aman Gupta
          </div>
          <div style={{ fontSize: 30, color: '#cbd5e1', maxWidth: '900px', lineHeight: 1.35 }}>
            Software Developer • Full-Stack Engineer • Competitive Programmer • GenAI &amp; RAG
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '24px',
            fontSize: 20,
            color: '#94a3b8',
            borderTop: '1px solid rgba(148, 163, 184, 0.2)',
            paddingTop: '24px',
          }}
        >
          <span>800+ LeetCode (Knight 1875)</span>
          <span>•</span>
          <span>250+ Codeforces (Pupil 1282)</span>
          <span>•</span>
          <span>GenAI Intern @ Innovgeist</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
