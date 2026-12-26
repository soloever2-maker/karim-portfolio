import Image from 'next/image';
import type { Project } from '@/data/projects';

export function Browser({ src, alt, focus, sizes, priority, preview }: { src: string; alt: string; focus: string; sizes: string; priority?: boolean; preview?: Project['websitePreview'] }) {
  return (
    <div className="browser">
      <div className="browser-bar" aria-hidden="true"><span /><span /><span /></div>
      {preview ? (
        <div className="browser-shot browser-brand-preview" style={{ background: preview.background, color: preview.ink }}>
          <div className="browser-brand-copy" lang="de">
            <span className="browser-brand-name">{preview.brand}</span>
            <span className="browser-brand-label">{preview.label}</span>
            <span className="browser-brand-title">{preview.headline} <em style={{ color: preview.accentColor }}>{preview.accent}</em></span>
          </div>
          <div className="browser-brand-photo">
            <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectPosition: focus }} />
          </div>
        </div>
      ) : (
        <div className="browser-shot">
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectPosition: focus }} />
        </div>
      )}
    </div>
  );
}
