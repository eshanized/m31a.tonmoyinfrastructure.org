import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/site-config';
import { getLatestVersion } from '@/lib/github';

export const alt = 'M31A — Terminal AI Coding Agent';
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
          backgroundColor: '#0b1728',
          color: '#e6edf4',
          padding: '72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '16px',
              height: '16px',
              borderRadius: '4px',
              backgroundColor: '#e57474',
              display: 'flex',
            }}
          />
          <div style={{ fontSize: '30px', fontWeight: 500, letterSpacing: '-0.02em' }}>
            {siteConfig.name}
          </div>
          <div style={{ fontSize: '22px', color: '#839ab1' }}>{`v${version}`}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: '74px', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.05 }}>
            Terminal AI coding agent.
          </div>
          <div style={{ fontSize: '28px', color: '#adbdcd', lineHeight: 1.35 }}>
            M31A Impact, Engineering Workspace, 7 model providers, sandboxed execution, and Telegram remote control.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            borderTop: '1px solid #3a474d',
            paddingTop: '28px',
            fontSize: '22px',
            color: '#839ab1',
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
