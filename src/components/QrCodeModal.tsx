import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface QrCodeModalProps {
  url: string;
  onClose: () => void;
}

export function QrCodeModal({ url, onClose }: QrCodeModalProps) {
  const [svgMarkup, setSvgMarkup] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    QRCode.toString(url, {
      type: 'svg',
      width: 240,
      margin: 2,
      color: {
        dark: '#00408B',
        light: '#FFFFFF',
      },
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {
        if (active) setSvgMarkup('');
      });
    return () => {
      active = false;
    };
  }, [url]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handleDownloadQr = () => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = 'Jizan-PVC-Video-QR.svg';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark-surface-container-lowest/75 p-gutter-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-gutter-sm">
          <h3 id="qr-modal-title" className="font-headline text-headline-sm text-light-on-surface">
            رمز QR للمشاركة المباشرة
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق النافذة"
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <p className="font-body text-body-md text-light-on-surface-variant">
          امسح الرمز بكاميرا الهاتف لفتح صفحة فيديو مراحل التصنيع السبع في مصنع جيزان مباشرة.
        </p>

        <div className="flex items-center justify-center p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant">
          {svgMarkup ? (
            <div
              className="w-56 h-56 rounded bg-white p-2 border border-light-outline-variant flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
              dangerouslySetInnerHTML={{ __html: svgMarkup }}
            />
          ) : (
            <div className="w-56 h-56 flex items-center justify-center font-body text-label-md text-light-on-surface-variant">
              جارٍ توليد الرمز...
            </div>
          )}
        </div>

        <div dir="ltr" className="px-gutter-md py-gutter-xs rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-label-md text-light-on-surface-variant text-center truncate">
          {url}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-gutter-sm">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:bg-light-surface-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              content_copy
            </span>
            <span className="font-label text-label-lg">
              {copied ? 'تم النسخ' : 'نسخ الرابط'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleDownloadQr}
            disabled={!svgMarkup}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-50 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              download
            </span>
            <span className="font-label text-label-lg">تحميل رمز QR</span>
          </button>
        </div>
      </div>
    </div>
  );
}
