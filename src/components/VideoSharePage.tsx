import { useEffect, useState } from 'react';
import {
  BRAND_ASSETS,
  MANUFACTURING_STAGES,
  TECHNICAL_CATALOGS,
  TechnicalCatalog,
  VIDEO_QUALITY_OPTIONS,
  VideoQualityOption,
} from '../data/factoryData';
import { QrCodeModal } from './QrCodeModal';
import { ResilientImage } from './ResilientImage';

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const ok = document.execCommand('copy');
    textArea.remove();
    return ok;
  } catch {
    return false;
  }
}

function buildDownloadPayload(option: VideoQualityOption): string {
  if (option.id === 'mp3') {
    const lines = [
      'مصنع جيزان للصناعات البلاستيكية — JIZAN & M&B',
      'نص التعليق الصوتي باللغة العربية الفصحى — مراحل التصنيع السبع لأنابيب PVC',
      '====================================================================',
      '',
      ...MANUFACTURING_STAGES.map(
        (stage) => `[${stage.time}] ${stage.title}\n${stage.fullNarration}\n`
      ),
    ];
    return lines.join('\n');
  }

  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>مصنع جيزان — عرض مراحل التصنيع السبع (${option.label})</title>
  <style>
    body { font-family: Tahoma, Arial, sans-serif; background: #f9f9ff; color: #111c2d; margin: 0; padding: 32px; line-height: 1.7; }
    .container { max-width: 960px; margin: 0 auto; background: #fff; border: 1px solid #c2c6d4; border-radius: 12px; padding: 32px; }
    h1 { color: #00408b; margin-top: 0; }
    .meta { color: #bb001d; font-weight: bold; margin-bottom: 24px; }
    .stage { border-top: 1px solid #e7eeff; padding: 16px 0; }
    .stage h2 { font-size: 18px; color: #00408b; margin: 0 0 8px; }
    .specs { font-size: 14px; color: #424752; }
  </style>
</head>
<body>
  <div class="container">
    <h1>مراحل التصنيع السبع لأنابيب جيزان البلاستيكية</h1>
    <div class="meta">JIZAN &amp; M&amp;B • ISO 1452 • ${option.summaryText}</div>
    ${MANUFACTURING_STAGES.map(
      (s) => `<div class="stage">
        <h2>[${s.time}] ${s.title} (${s.badgeText})</h2>
        <p>${s.fullNarration}</p>
        <div class="specs">${s.metrics.map((m) => `${m.label}: ${m.value}`).join(' | ')}</div>
      </div>`
    ).join('')}
  </div>
</body>
</html>`;
}

export function VideoSharePage() {
  const [selectedQualityId, setSelectedQualityId] = useState<string>('1080p');
  const [downloadState, setDownloadState] = useState<'idle' | 'preparing' | 'done'>('idle');
  const [linkCopied, setLinkCopied] = useState(false);
  const [embedCopied, setEmbedCopied] = useState(false);
  const [sharedCatalogId, setSharedCatalogId] = useState<string | null>(null);
  const [showQrModal, setShowQrModal] = useState(false);
  const [channelModal, setChannelModal] = useState<'whatsapp' | 'email' | null>(null);
  const [channelCopied, setChannelCopied] = useState(false);
  const [previewCatalog, setPreviewCatalog] = useState<TechnicalCatalog | null>(null);

  const selectedOption =
    VIDEO_QUALITY_OPTIONS.find((q) => q.id === selectedQualityId) ?? VIDEO_QUALITY_OPTIONS[1];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setChannelModal(null);
        setPreviewCatalog(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleSelectQuality = (option: VideoQualityOption) => {
    setSelectedQualityId(option.id);
    setDownloadState('idle');
  };

  const handleDownloadFile = () => {
    if (downloadState === 'preparing') return;
    setDownloadState('preparing');

    window.setTimeout(() => {
      const content = buildDownloadPayload(selectedOption);
      const blob = new Blob([content], { type: selectedOption.mimeType });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = selectedOption.fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setDownloadState('done');
    }, 550);
  };

  const handleCopyShareLink = async () => {
    const ok = await copyTextToClipboard(BRAND_ASSETS.shareUrl);
    if (ok) {
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2000);
    }
  };

  const handleCopyEmbedCode = async () => {
    const ok = await copyTextToClipboard(BRAND_ASSETS.embedCode);
    if (ok) {
      setEmbedCopied(true);
      window.setTimeout(() => setEmbedCopied(false), 2000);
    }
  };

  const handleShareCatalog = async (catalog: TechnicalCatalog) => {
    const shareText = `${catalog.title} — مصنع جيزان للصناعات البلاستيكية\n${BRAND_ASSETS.shareUrl}#${catalog.id}`;
    await copyTextToClipboard(shareText);
    setSharedCatalogId(catalog.id);
    window.setTimeout(() => {
      setSharedCatalogId((prev) => (prev === catalog.id ? null : prev));
    }, 2000);
  };

  const whatsappShareText = `فيديو مراحل التصنيع السبع لأنابيب جيزان البلاستيكية (JIZAN & M&B):\n${BRAND_ASSETS.shareUrl}`;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(whatsappShareText)}`;
  const emailSubject = 'فيديو مراحل التصنيع السبع — مصنع جيزان للصناعات البلاستيكية';
  const emailBody = `السلام عليكم ورحمة الله وبركاته،\n\nيمكنكم مشاهدة وتحميل فيديو مراحل التصنيع السبع لأنابيب PVC في مصنع جيزان عبر الرابط التالي:\n${BRAND_ASSETS.shareUrl}\n\nمع التحية،\nمصنع جيزان للصناعات البلاستيكية — JIZAN & M&B`;
  const emailHref = `mailto:?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  const handleCopyChannelMessage = async (text: string) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setChannelCopied(true);
      window.setTimeout(() => setChannelCopied(false), 2000);
    }
  };

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
      {/* Page Title */}
      <section className="flex flex-col gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <span
            role="status"
            className="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full bg-light-secondary text-light-on-secondary"
          >
            <span className="font-label text-label-md">مركز التحميل والمشاركة</span>
          </span>
          <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
            MP4 • 4K / 1080P
          </span>
        </div>

        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
          تحميل ومشاركة فيديو مصنع جيزان
        </h1>

        <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
          اختر دقة الفيديو المناسبة للتحميل، أو انسخ رابط المشاركة المباشر وكود التضمين، مع إمكانية
          استعراض كتالوجات وصلات PVC الهندسية المرفقة.
        </p>
      </section>

      {/* Download & Share Grid */}
      <section
        aria-label="خيارات التحميل والمشاركة"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"
      >
        {/* Video Download Card (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant">
          {/* Preview Banner */}
          <div className="flex flex-col sm:flex-row gap-gutter-md items-center p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant">
            <div className="relative w-full sm:w-48 h-28 rounded overflow-hidden border border-light-outline-variant shrink-0 bg-dark-surface-container-lowest">
              <ResilientImage
                src={BRAND_ASSETS.videoPreview}
                alt="معاينة فيديو مصنع جيزان"
                className="w-full h-full object-cover"
                fallbackLabel="فيديو مصنع جيزان"
              />
              <span className="absolute bottom-gutter-xs left-gutter-xs px-gutter-sm py-gutter-xs rounded bg-dark-surface-container-lowest/90 text-dark-on-surface font-mono text-label-md tabular-nums">
                02:20
              </span>
            </div>

            <div className="flex flex-col gap-gutter-xs flex-1">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                فيديو مراحل التصنيع السبع — JIZAN &amp; M&amp;B
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                شرح المهندس باللغة العربية الفصحى مع لقطات خطوط الإنتاج وفحص الجودة.
              </p>
              <div className="flex items-center gap-gutter-sm pt-gutter-xs">
                <ResilientImage
                  src={BRAND_ASSETS.engineerPortrait}
                  alt="المهندس المتحدث"
                  className="w-7 h-7 rounded-full object-cover object-top border border-light-outline-variant"
                  fallbackLabel="المهندس"
                />
                <span className="font-body text-label-md text-light-on-surface-variant">
                  تقديم: مهندس ضبط الإنتاج والجودة
                </span>
              </div>
            </div>
          </div>

          {/* Quality Options */}
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-title text-title-lg text-light-on-surface">
              اختر صيغة ودقة التحميل
            </span>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm"
              role="radiogroup"
              aria-label="دقة التحميل"
            >
              {VIDEO_QUALITY_OPTIONS.map((option) => {
                const isSelected = option.id === selectedQualityId;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectQuality(option)}
                    className={`flex items-center justify-between gap-gutter-sm p-gutter-md rounded text-right transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                      isSelected
                        ? 'bg-light-surface-container border-2 border-light-primary'
                        : 'bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <div className="flex flex-col gap-gutter-xs">
                      <span
                        className={`font-label text-label-lg ${
                          isSelected ? 'text-light-primary' : 'text-light-on-surface'
                        }`}
                      >
                        {option.label}
                      </span>
                      <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                        {option.formatLine}
                      </span>
                    </div>
                    <span className="font-mono text-mono-md text-light-primary tabular-nums">
                      {option.size}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Download Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
            <span
              className={`font-body text-body-md ${
                downloadState === 'done' ? 'text-success font-medium' : 'text-light-on-surface-variant'
              }`}
            >
              {downloadState === 'preparing'
                ? `جارٍ تجهيز الملف: ${selectedOption.summaryText}...`
                : downloadState === 'done'
                  ? `تم تجهيز الملف: ${selectedOption.summaryText}`
                  : `الصيغة المحددة: ${selectedOption.summaryText}`}
            </span>

            <button
              type="button"
              onClick={handleDownloadFile}
              disabled={downloadState === 'preparing'}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-70 transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {downloadState === 'done' ? 'check_circle' : 'download'}
              </span>
              <span className="font-label text-label-lg">
                {downloadState === 'preparing'
                  ? 'جارٍ التجهيز...'
                  : 'تجهيز وتحميل الملف'}
              </span>
            </button>
          </div>
        </div>

        {/* Share & Embed Card (5 cols) */}
        <aside className="lg:col-span-5 flex flex-col gap-gutter-lg p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              مشاركة الفيديو مع العملاء
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              شارك رابط العرض الرسمي عبر القنوات المباشرة أو ضمّنه في موقع المشروع.
            </p>
          </div>

          {/* Copy Link Box */}
          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="share-link-input"
              className="font-label text-label-md text-light-on-surface"
            >
              رابط المشاركة المباشر
            </label>
            <div className="flex items-center gap-gutter-sm">
              <input
                id="share-link-input"
                type="text"
                readOnly
                value={BRAND_ASSETS.shareUrl}
                dir="ltr"
                onClick={(e) => e.currentTarget.select()}
                className="flex-1 min-w-0 px-gutter-md py-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface"
              />
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container transition-colors duration-150 ease-out shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {linkCopied ? 'check' : 'content_copy'}
                </span>
                <span className="font-label text-label-lg">
                  {linkCopied ? 'تم النسخ' : 'نسخ الرابط'}
                </span>
              </button>
            </div>
          </div>

          {/* Quick Channels */}
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-light-on-surface">
              قنوات المشاركة السريعة
            </span>
            <div className="grid grid-cols-3 gap-gutter-sm">
              <button
                type="button"
                onClick={() => {
                  setChannelCopied(false);
                  setChannelModal('whatsapp');
                }}
                className="flex flex-col items-center gap-gutter-xs p-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-headline-sm text-success" aria-hidden="true">
                  chat
                </span>
                <span className="font-label text-label-md text-light-on-surface">واتساب</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setChannelCopied(false);
                  setChannelModal('email');
                }}
                className="flex flex-col items-center gap-gutter-xs p-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">
                  mail
                </span>
                <span className="font-label text-label-md text-light-on-surface">البريد</span>
              </button>

              <button
                type="button"
                onClick={() => setShowQrModal(true)}
                className="flex flex-col items-center gap-gutter-xs p-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-headline-sm text-light-secondary" aria-hidden="true">
                  qr_code_2
                </span>
                <span className="font-label text-label-md text-light-on-surface">رمز QR</span>
              </button>
            </div>
          </div>

          {/* Embed Snippet */}
          <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface">
                كود التضمين للمواقع (HTML)
              </span>
              <button
                type="button"
                onClick={handleCopyEmbedCode}
                className="inline-flex items-center gap-gutter-xs text-light-primary hover:underline cursor-pointer"
              >
                <span className="font-label text-label-md">
                  {embedCopied ? 'تم نسخ الكود' : 'نسخ الكود'}
                </span>
              </button>
            </div>
            <pre
              dir="ltr"
              className="p-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-label-md text-light-on-surface-variant overflow-x-auto"
            >
              {BRAND_ASSETS.embedCode}
            </pre>
          </div>
        </aside>
      </section>

      {/* Attached Technical Catalogs & PVC Infographics */}
      <section
        aria-label="كتالوجات وصلات PVC والإنفوجرافيك المرفقة"
        className="flex flex-col gap-gutter-lg"
      >
        <div className="flex flex-wrap items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              الكتالوجات والملصقات الهندسية المرفقة
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              مجموعة وصلات وقطع PVC من مصنع جيزان M&amp;B الجاهزة للتحميل والمشاركة مع فرق
              المشاريع.
            </p>
          </div>
          <span className="font-mono text-mono-md text-light-primary tabular-nums">
            06 FILES
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {TECHNICAL_CATALOGS.map((item) => {
            const isShared = sharedCatalogId === item.id;
            return (
              <article
                key={item.id}
                className="h-full flex flex-col justify-between gap-gutter-md p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setPreviewCatalog(item)}
                    aria-label={`معاينة ${item.title}`}
                    className="block w-full rounded border border-light-outline-variant overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-52 object-cover hover:scale-[1.02] transition-transform duration-200 ease-out"
                      fallbackLabel={item.title}
                    />
                  </button>

                  <div className="flex items-center justify-between gap-gutter-sm">
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      {item.title}
                    </h3>
                    <span
                      className={`font-mono text-mono-md tabular-nums shrink-0 ${
                        item.badgeTone === 'secondary'
                          ? 'text-light-secondary'
                          : 'text-light-primary'
                      }`}
                    >
                      {item.badgeText}
                    </span>
                  </div>

                  <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                    {item.description}
                  </p>
                </div>

                <footer className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
                  <span className="font-mono text-mono-md text-light-on-surface-variant">
                    {item.formatSpec}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleShareCatalog(item)}
                    className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded border transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                      isShared
                        ? 'bg-success text-on-success border-success'
                        : 'bg-light-surface-container-low text-light-primary border-light-outline-variant hover:bg-light-surface-container'
                    }`}
                  >
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                      {isShared ? 'check' : 'share'}
                    </span>
                    <span className="font-label text-label-md">
                      {isShared ? 'تم نسخ الرابط' : item.actionLabel}
                    </span>
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </section>

      {/* QR Code Modal */}
      {showQrModal && (
        <QrCodeModal url={BRAND_ASSETS.shareUrl} onClose={() => setShowQrModal(false)} />
      )}

      {/* WhatsApp / Email Quick Share Modal */}
      {channelModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="channel-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-surface-container-lowest/75 p-gutter-md"
          onClick={() => setChannelModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <h3 id="channel-modal-title" className="font-headline text-headline-sm text-light-on-surface">
                {channelModal === 'whatsapp' ? 'المشاركة عبر واتساب' : 'المشاركة عبر البريد الإلكتروني'}
              </h3>
              <button
                type="button"
                onClick={() => setChannelModal(null)}
                aria-label="إغلاق النافذة"
                className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface whitespace-pre-line">
              {channelModal === 'whatsapp' ? whatsappShareText : emailBody}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() =>
                  handleCopyChannelMessage(
                    channelModal === 'whatsapp' ? whatsappShareText : emailBody
                  )
                }
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant hover:bg-light-surface-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {channelCopied ? 'check' : 'content_copy'}
                </span>
                <span className="font-label text-label-lg">
                  {channelCopied ? 'تم النسخ' : 'نسخ نص الرسالة'}
                </span>
              </button>

              <a
                href={channelModal === 'whatsapp' ? whatsappHref : emailHref}
                target={channelModal === 'whatsapp' ? '_blank' : undefined}
                rel={channelModal === 'whatsapp' ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {channelModal === 'whatsapp' ? 'chat' : 'mail'}
                </span>
                <span className="font-label text-label-lg">
                  {channelModal === 'whatsapp' ? 'فتح واتساب' : 'فتح تطبيق البريد'}
                </span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Catalog Lightbox Preview Modal */}
      {previewCatalog && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="catalog-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-surface-container-lowest/80 p-gutter-md"
          onClick={() => setPreviewCatalog(null)}
        >
          <div
            className="w-full max-w-3xl rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <div className="flex flex-col">
                <h3 id="catalog-lightbox-title" className="font-headline text-headline-sm text-light-on-surface">
                  {previewCatalog.title}
                </h3>
                <span className="font-mono text-mono-md text-light-secondary">
                  {previewCatalog.badgeText} • {previewCatalog.formatSpec}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCatalog(null)}
                aria-label="إغلاق المعاينة"
                className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="flex-1 overflow-auto rounded border border-light-outline-variant bg-light-surface-container-low flex items-center justify-center">
              <ResilientImage
                src={previewCatalog.image}
                alt={previewCatalog.imageAlt}
                className="max-h-[60vh] w-auto object-contain"
                fallbackLabel={previewCatalog.title}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <p className="font-body text-body-md text-light-on-surface-variant">
                {previewCatalog.description}
              </p>
              <button
                type="button"
                onClick={() => handleShareCatalog(previewCatalog)}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {sharedCatalogId === previewCatalog.id ? 'check' : 'share'}
                </span>
                <span className="font-label text-label-lg">
                  {sharedCatalogId === previewCatalog.id ? 'تم نسخ الرابط' : previewCatalog.actionLabel}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
