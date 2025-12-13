import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Nathan Levinson Foundation - Building Tomorrow\'s Leaders Today';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0f1923',
          backgroundImage: 'linear-gradient(135deg, #0f1923 0%, #1a2a3a 100%)',
        }}
      >
        {/* Gold accent line at top */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '6px',
            background: 'linear-gradient(90deg, #c9a227, #d4b44a)',
          }}
        />

        {/* Logo */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            marginBottom: '40px',
          }}
        >
          <div
            style={{
              width: '80px',
              height: '80px',
              background: 'linear-gradient(135deg, #c9a227, #d4b44a)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#0f1923',
              fontSize: '36px',
              fontWeight: 700,
            }}
          >
            NL
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ color: '#ffffff', fontSize: '32px', fontWeight: 600 }}>
              Nathan Levinson
            </span>
            <span style={{ color: '#c9a227', fontSize: '16px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              Foundation
            </span>
          </div>
        </div>

        {/* Main headline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            maxWidth: '900px',
            padding: '0 40px',
          }}
        >
          <h1
            style={{
              fontSize: '64px',
              fontWeight: 600,
              color: '#ffffff',
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            Building Tomorrow&apos;s
          </h1>
          <h1
            style={{
              fontSize: '64px',
              fontWeight: 600,
              color: '#c9a227',
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            Leaders Today
          </h1>
        </div>

        {/* Tagline */}
        <p
          style={{
            fontSize: '24px',
            color: 'rgba(255, 255, 255, 0.8)',
            marginTop: '30px',
            maxWidth: '700px',
            textAlign: 'center',
          }}
        >
          Investing in youth entrepreneurship, education, and community development
        </p>

        {/* Bottom bar */}
        <div
          style={{
            position: 'absolute',
            bottom: '40px',
            display: 'flex',
            gap: '40px',
            color: 'rgba(255, 255, 255, 0.6)',
            fontSize: '18px',
          }}
        >
          <span>nathanlevinsonfoundation.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
