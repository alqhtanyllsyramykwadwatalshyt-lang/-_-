import { BRAND_ASSETS } from '../data/factoryData';
import { ResilientImage } from './ResilientImage';

export type ActivePage = 'stages' | 'share';

interface HeaderProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
}

export function Header({ activePage, onNavigate }: HeaderProps) {
  const isStages = activePage === 'stages';

  return (
    <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-[1280px] mx-auto px-page-margin py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('stages')}
          className="flex items-center gap-gutter-md text-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
        >
          <div className="w-12 h-12 rounded-full border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex items-center justify-center shrink-0">
            <ResilientImage
              src={BRAND_ASSETS.logo}
              alt="شعار مصنع جيزان للصناعات البلاستيكية"
              className="w-full h-full object-contain"
              fallbackLabel="شعار جيزان"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-lg text-light-on-surface whitespace-nowrap">
              مصنع جيزان للصناعات البلاستيكية
            </span>
            <span className="font-mono text-mono-md text-light-secondary tabular-nums whitespace-nowrap">
              {isStages ? 'JIZAN & M&B • PVC PIPES' : 'JIZAN & M&B • MEDIA & CATALOGS'}
            </span>
          </div>
        </button>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => onNavigate(isStages ? 'share' : 'stages')}
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {isStages ? 'share' : 'arrow_forward'}
            </span>
            <span className="font-label text-label-lg">
              {isStages ? 'تحميل ومشاركة الفيديو' : 'مراحل التصنيع السبع'}
            </span>
          </button>

          <span
            role="status"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-primary whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              verified
            </span>
            <span className="font-body text-label-md">
              {isStages ? 'معتمد وفق معايير ISO 1452' : 'ISO 1452'}
            </span>
          </span>
        </div>
      </div>
    </header>
  );
}
