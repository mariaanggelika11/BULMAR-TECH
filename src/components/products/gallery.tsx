'use client';
import Image from 'next/image';
import * as Dialog from '@radix-ui/react-dialog';
import { Expand, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
export function Gallery({
  images,
}: {
  images: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  }[];
}) {
  const t = useTranslations('Common');
  return (
    <div className="gallery-grid">
      {images.map((im, i) => (
        <figure key={im.src}>
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <button
                className="gallery-button"
                aria-label={`${t('viewImage')}: ${im.alt}`}
              >
                <Image
                  src={im.src}
                  alt={im.alt}
                  width={im.width}
                  height={im.height}
                  sizes="(max-width: 768px) 95vw, 700px"
                />
                <span className="expand-icon">
                  <Expand size={18} />
                </span>
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="dialog-overlay gallery-overlay" />
              <Dialog.Content className="gallery-dialog">
                <Dialog.Title className="sr-only">{im.alt}</Dialog.Title>
                <Dialog.Description className="gallery-dialog-caption">
                  {im.caption}
                </Dialog.Description>
                <Image
                  src={im.src}
                  alt={im.alt}
                  width={im.width}
                  height={im.height}
                  sizes="95vw"
                />
                <Dialog.Close
                  className="gallery-close"
                  aria-label={t('closeImage')}
                >
                  <X size={24} />
                </Dialog.Close>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
          <figcaption>
            <span className="mono">0{i + 1}</span>
            {im.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
