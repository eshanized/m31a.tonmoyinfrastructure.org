import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/site-config';
import { getLatestVersion } from '@/lib/github';

export const alt = 'M31A — Agentic Coding Terminal Powered by NVIDIA NIM';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamic = 'force-static';

export default async function Image() {
  const version = await getLatestVersion();

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#090a0f',
          color: '#f4f5f7',
          padding: '72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: '#6366f1',
              display: 'flex',
            }}
          />
          <div style={{ fontSize: '30px', fontWeight: 600, letterSpacing: '-0.02em' }}>
            {siteConfig.name}
          </div>
          <div style={{ fontSize: '22px', color: '#8a90a2' }}>{`v${version}`}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ fontSize: '78px', fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1.05 }}>
            Engineering beyond assistance.
          </div>
          <div style={{ fontSize: '30px', color: '#a7adbd', lineHeight: 1.3 }}>
            Open-source agentic coding terminal powered by NVIDIA NIM
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            borderTop: '1px solid #23283a',
            paddingTop: '28px',
            fontSize: '24px',
            color: '#7b8296',
          }}
        >
          <div>m31a.tonmoyinfrastructure.org</div>
          <div>MIT License · Eshan Roy</div>
        </div>
      </div>
    ),
    size,
  );
}
