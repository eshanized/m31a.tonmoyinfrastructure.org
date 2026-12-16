import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/site-config';
import { getLatestVersion } from '@/lib/github';

export const alt = 'M31A — See what your code touches before an AI agent changes it';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamic = 'force-static';

export default async function Image() {
  const version = await getLatestVersion();

  return new ImageResponse(
    (
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#0d1718',
        backgroundImage: 'linear-gradient(90deg, rgba(194,232,107,.07) 1px, transparent 1px), linear-gradient(rgba(194,232,107,.07) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
        color: '#edf2e8',
        padding: '62px',
        fontFamily: 'Georgia, serif',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '11px', background: '#c2e86b', color: '#10201f', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial', fontSize: '21px', fontWeight: 800 }}>M</div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', fontSize: '27px', lineHeight: 1 }}>M31A</div>
              <div style={{ display: 'flex', marginTop: '5px', fontFamily: 'monospace', fontSize: '10px', letterSpacing: '2px', color: '#9db5a5' }}>REPOSITORY INTELLIGENCE</div>
            </div>
          </div>
          <div style={{ display: 'flex', fontFamily: 'monospace', fontSize: '15px', color: '#c2e86b' }}>OPEN SOURCE · v{version}</div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '38px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', width: '690px' }}>
            <div style={{ display: 'flex', fontFamily: 'monospace', fontSize: '14px', letterSpacing: '2px', color: '#c2e86b', marginBottom: '22px' }}>IMPACT FIRST / EXECUTION WITH CONTROL</div>
            <div style={{ display: 'flex', fontSize: '91px', lineHeight: .9, letterSpacing: '-4px', color: '#f1f4e9' }}>See what</div>
            <div style={{ display: 'flex', fontSize: '91px', lineHeight: .9, letterSpacing: '-4px', color: '#f1f4e9' }}>your code</div>
            <div style={{ display: 'flex', fontSize: '105px', lineHeight: .9, fontStyle: 'italic', letterSpacing: '-5px', color: '#c2e86b' }}>touches.</div>
            <div style={{ display: 'flex', marginTop: '24px', maxWidth: '650px', fontFamily: 'Arial', fontSize: '22px', lineHeight: 1.45, color: '#b6c8bc' }}>
              Map dependencies, understand impact, then let your agent plan, act and verify.
            </div>
          </div>
          <div style={{ width: '300px', padding: '22px', border: '1px solid #39534a', background: '#11201f', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontFamily: 'monospace', fontSize: '11px', color: '#92ad9c', letterSpacing: '1px' }}>DEPENDENCY TRACE / 01</div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '30px' }}>
              <div style={{ display: 'flex', width: '18px', height: '18px', borderRadius: '50%', background: '#c2e86b' }} />
              <div style={{ display: 'flex', height: '2px', width: '75px', background: '#608a78' }} />
              <div style={{ display: 'flex', width: '22px', height: '22px', borderRadius: '50%', border: '3px solid #c2e86b', background: '#11201f' }} />
              <div style={{ display: 'flex', height: '2px', width: '75px', background: '#608a78' }} />
              <div style={{ display: 'flex', width: '18px', height: '18px', borderRadius: '50%', background: '#72bfb5' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '35px', fontFamily: 'monospace', fontSize: '13px', color: '#d9e8db' }}>
              <div style={{ display: 'flex' }}>01  INDEX REPOSITORY</div>
              <div style={{ display: 'flex' }}>02  TRACE DEPENDENCIES</div>
              <div style={{ display: 'flex' }}>03  VERIFY THE CHANGE</div>
            </div>
            <div style={{ display: 'flex', marginTop: '24px', color: '#c2e86b', fontFamily: 'monospace', fontSize: '12px' }}>● SYSTEM READY</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #38504a', paddingTop: '22px', fontFamily: 'monospace', fontSize: '14px', color: '#91a99b' }}>
          <div style={{ display: 'flex' }}>{siteConfig.url.replace('https://','')}</div>
          <div style={{ display: 'flex' }}>MIT LICENSE · TERMINAL-NATIVE AI ENGINEER</div>
        </div>
      </div>
    ),
    size,
  );
}
