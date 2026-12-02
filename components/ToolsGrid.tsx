import fs from 'node:fs';
import path from 'node:path';
import * as si from 'simple-icons';
import { tools } from '@/lib/content';

type SI = { title: string; hex: string; path: string };

function initials(name: string) {
  return name.replace(/\.(com|io)$/i, '').split(/[\s.]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
}

/** Logos come from simple-icons. Tools it does not cover show a name tile, or the official logo
 *  if you drop it into /public/logos/<logo>.svg (or .png). */
export default function ToolsGrid() {
  const logosDir = path.join(process.cwd(), 'public', 'logos');
  return (
    <ul className="tools">
      {tools.map((t) => {
        const icon = t.icon ? (si as unknown as Record<string, SI>)[t.icon] : undefined;
        let file: string | undefined;
        if (t.logo) {
          for (const ext of ['svg', 'png', 'webp']) {
            if (fs.existsSync(path.join(logosDir, `${t.logo}.${ext}`))) { file = `/logos/${t.logo}.${ext}`; break; }
          }
        }
        return (
          <li key={t.name} className="tool">
            <span className="tool-logo">
              {icon ? (
                <svg viewBox="0 0 24 24" width="26" height="26" role="img" aria-label={t.name} fill={`#${icon.hex}`}><path d={icon.path} /></svg>
              ) : file ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={file} alt={t.name} width={26} height={26} />
              ) : (
                <span className="tool-mono" aria-hidden="true">{initials(t.name)}</span>
              )}
            </span>
            <span className="tool-name">{t.name}</span>
          </li>
        );
      })}
    </ul>
  );
}
