'use client';

import { useState } from 'react';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import CodeBlock from '@/components/ui/CodeBlock';

const TRACKS = [
  {
    id: 'serverless',
    label: 'Track A · Telegram Serverless (tgcloud)',
    badge: 'Recommended · Zero Server Admin',
    summary:
      'Bot handlers and SQLite state run inside Telegram Serverless (integrations/telegram-serverless). Your workstation exposes loopback 127.0.0.1:38470 via your own HTTPS tunnel (cloudflared, Tailscale Funnel, Caddy, or Nginx).',
    steps: [
      'Message @BotFather (/newbot) and export TGCLOUD_TOKEN.',
      'Store bot token in OS keychain and rotate your 256-bit bearer secret.',
      'Expose 127.0.0.1:38470 via HTTPS tunnel and push tgcloud handlers.',
    ],
    code: `# Guided setup (serverless):\nm31a remote setup \\\n  --mode serverless \\\n  --bot-token "123456789:ABC_your_bot_token" \\\n  --public-url "https://your-tunnel.trycloudflare.com" \\\n  --tgcloud-dir ./integrations/telegram-serverless \\\n  --yes\n\n# Start local gateway + tunnel:\nm31a remote start\ncloudflared tunnel --url http://127.0.0.1:38470`,
    filename: 'track-a-serverless.sh',
  },
  {
    id: 'relay',
    label: 'Track B · Self-Hosted Relay (remote-cloud)',
    badge: 'Zero Workstation Tunnel',
    summary:
      'Deploy integrations/remote-cloud once on your own Docker host, VPS, Fly.io, or Cloud Run. Workstations behind NAT/firewalls open an outbound WebSocket via m31a remote connect — no inbound ports required.',
    steps: [
      'Run integrations/remote-cloud container behind TLS on port 8787.',
      'Connect any workstation with m31a remote connect (no @BotFather token needed on laptop).',
      'Scan or open the generated https://t.me/<Bot>?start=pair_... deep link.',
    ],
    code: `# On your VPS / Docker host:\ncd integrations/remote-cloud\ndocker build -t m31a-remote-cloud .\ndocker run -d --name m31a-cloud -p 8787:8787 -v m31a_cloud_data:/data \\\n  -e TELEGRAM_BOT_TOKEN="123456789:ABC_your_bot_token" \\\n  -e TELEGRAM_POLLING="true" m31a-remote-cloud\n\n# On your workstation:\nm31a remote connect --cloud-url https://relay.yourdomain.com`,
    filename: 'track-b-relay.sh',
  },
];

export default function RemoteTrackSwitcher() {
  const [track, setTrack] = useState(TRACKS[0]);

  return (
    <Card variant="default" ticked className="p-5 md:p-6 bg-surface border border-border space-y-5">
      <div className="flex flex-wrap gap-2 p-1 rounded-[8px] bg-surface-muted border border-border">
        {TRACKS.map((t) => {
          const isSelected = t.id === track.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTrack(t)}
              aria-pressed={isSelected}
              className={`flex-1 min-w-[220px] py-2 px-3 rounded-[6px] text-xs sm:text-sm font-medium transition-colors text-center ${
                isSelected
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground-muted hover:text-foreground'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        <Badge variant="accent" size="sm">{track.badge}</Badge>
        <p className="text-sm text-foreground-muted leading-relaxed">{track.summary}</p>
        <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm text-foreground">
          {track.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>

      <CodeBlock code={track.code} language="bash" filename={track.filename} />
    </Card>
  );
}
