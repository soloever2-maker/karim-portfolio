import Image from 'next/image';

export function Browser({ src, alt, focus, sizes, priority }: { src: string; alt: string; focus: string; sizes: string; priority?: boolean }) {
  return (
    <div className="browser">
      <div className="browser-bar" aria-hidden="true"><span /><span /><span /></div>
      <div className="browser-shot">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectPosition: focus }} />
      </div>
    </div>
  );
}
