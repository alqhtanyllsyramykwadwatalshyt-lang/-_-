import { useCallback, useEffect, useRef, useState } from 'react';
import { BRAND_ASSETS, MANUFACTURING_STAGES } from '../data/factoryData';
import { ResilientImage } from './ResilientImage';

const PLAYBACK_SPEEDS = [1.0, 1.25, 1.5] as const;
const STAGE_DURATION_MS = 5500;

export function StagesTourPage() {
  const [currentStage, setCurrentStage] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showSubtitles, setShowSubtitles] = useState<boolean>(true);
  const [speedIdx, setSpeedIdx] = useState<number>(0);
  const [stageProgress, setStageProgress] = useState<number>(0);

  const stageTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const totalStages = MANUFACTURING_STAGES.length;
  const activeStage = MANUFACTURING_STAGES[currentStage - 1];
  const currentSpeed = PLAYBACK_SPEEDS[speedIdx];

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const speakStage = useCallback(
    (stageIndex: number, speed: number) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const stage = MANUFACTURING_STAGES[stageIndex - 1];
      if (!stage) return;

      const utterance = new SpeechSynthesisUtterance(stage.fullNarration.replace(/[«»]/g, ''));
      utterance.lang = 'ar-SA';
      utterance.rate = speed;

      const voices = window.speechSynthesis.getVoices();
      const arabicVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ar'));
      if (arabicVoice) {
        utterance.voice = arabicVoice;
      }

      window.speechSynthesis.speak(utterance);
    },
    []
  );

  // Stop speech when unmounting
  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [stopSpeech]);

  // Trigger speech when playing & unmuted on stage or speed changes
  useEffect(() => {
    if (isPlaying && !isMuted) {
      speakStage(currentStage, currentSpeed);
    } else {
      stopSpeech();
    }
  }, [isPlaying, isMuted, currentStage, currentSpeed, speakStage, stopSpeech]);

  // Smooth stage playback progression timer
  useEffect(() => {
    if (!isPlaying) {
      setStageProgress(0);
      return;
    }

    const totalMs = Math.round(STAGE_DURATION_MS / currentSpeed);
    const startTime = performance.now();

    const interval = window.setInterval(() => {
      const elapsed = performance.now() - startTime;
      const pct = Math.min(100, (elapsed / totalMs) * 100);
      setStageProgress(pct);

      if (elapsed >= totalMs) {
        setStageProgress(0);
        setCurrentStage((prev) => (prev < totalStages ? prev + 1 : 1));
      }
    }, 80);

    return () => window.clearInterval(interval);
  }, [isPlaying, currentStage, currentSpeed, totalStages]);

  const handleSelectStage = (stageNum: number) => {
    if (stageNum < 1 || stageNum > totalStages) return;
    setStageProgress(0);
    setCurrentStage(stageNum);
  };

  const handlePrevScene = () => {
    setStageProgress(0);
    setCurrentStage((prev) => (prev > 1 ? prev - 1 : totalStages));
  };

  const handleNextScene = () => {
    setStageProgress(0);
    setCurrentStage((prev) => (prev < totalStages ? prev + 1 : 1));
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    // In RTL, ArrowLeft goes forward to next tab and ArrowRight goes back
    if (e.key === 'ArrowLeft') {
      nextIdx = (idx + 1) % totalStages;
    } else if (e.key === 'ArrowRight') {
      nextIdx = (idx - 1 + totalStages) % totalStages;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = totalStages - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      handleSelectStage(nextIdx + 1);
      stageTabRefs.current[nextIdx]?.focus();
    }
  };

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const handleCycleSpeed = () => {
    setSpeedIdx((prev) => (prev + 1) % PLAYBACK_SPEEDS.length);
  };

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
      {/* Hero Intro & Engineer Host */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
        <div className="lg:col-span-8 flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span
              role="status"
              className="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full bg-light-secondary text-light-on-secondary"
            >
              <span className="font-label text-label-md">جولة تعريفية تفاعلية</span>
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
              07 STAGES
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            مراحل التصنيع السبع لأنابيب جيزان البلاستيكية
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            يقدّم مهندس الإنتاج في مصنع جيزان شرحاً تفصيلياً باللغة العربية الفصحى لمسار تصنيع
            أنابيب PVC عالية التحمّل، بدءاً من فحص الحبيبات الخام وحتى الاعتماد الرقمي النهائي.
          </p>
        </div>

        {/* Engineer Presenter Summary Card */}
        <aside className="lg:col-span-4">
          <article className="flex items-center gap-gutter-md p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
            <ResilientImage
              src={BRAND_ASSETS.engineerPortrait}
              alt="مهندس الإنتاج في مصنع جيزان مرتدياً خوذة وزي المصنع"
              className="w-20 h-24 object-cover object-top rounded border border-light-outline-variant shrink-0"
              fallbackLabel="مهندس الإنتاج"
            />
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-secondary">
                المتحدث الرسمي للخط الإنتاجي
              </span>
              <h2 className="font-title text-title-lg text-light-on-surface">
                مهندس ضبط الإنتاج والجودة
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                إشراف مباشر على خطوط البثق والاختبار
              </p>
            </div>
          </article>
        </aside>
      </section>

      {/* Video Player & Playback Controls */}
      <section
        aria-label="مشغل الفيديو والتحكم بالتشغيل"
        className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden"
      >
        {/* Video Viewport */}
        <div className="relative bg-dark-surface-container-lowest aspect-video max-h-[520px] w-full overflow-hidden group">
          <ResilientImage
            id="player-stage-image"
            src={activeStage.image}
            alt={`مشهد المرحلة ${activeStage.code} من فيديو مصنع جيزان`}
            className="w-full h-full object-cover opacity-90 transition-opacity duration-200 ease-out"
            fallbackLabel={activeStage.title}
          />

          {/* Top Frame Overlay: Brand Watermark & Stage Indicator */}
          <div className="absolute inset-x-0 top-0 p-gutter-md flex items-center justify-between gap-gutter-md bg-gradient-to-b from-dark-surface-container-lowest/90 to-transparent">
            <div className="flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container/90 border border-dark-outline-variant">
              <ResilientImage
                src={BRAND_ASSETS.logo}
                alt="شعار جيزان"
                className="w-6 h-6 rounded-full object-contain bg-light-surface-container-lowest"
                fallbackLabel="جيزان"
              />
              <span className="font-label text-label-md text-dark-on-surface">
                فيديو مصنع جيزان الرسمي — شرح بالفصحى
              </span>
            </div>

            <div className="flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container/90 border border-dark-outline-variant">
              <span
                className="material-symbols-outlined text-label-lg text-dark-primary"
                aria-hidden="true"
              >
                {isPlaying ? 'play_circle' : 'pause_circle'}
              </span>
              <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
                STAGE {activeStage.code} / 0{totalStages}
              </span>
            </div>
          </div>

          {/* Center Play Overlay Button */}
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'إيقاف الفيديو مؤقتاً' : 'تشغيل الفيديو'}
            className={`absolute inset-0 m-auto w-16 h-16 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container flex items-center justify-center transition-all duration-150 ease-out hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-on-surface ${
              isPlaying ? 'opacity-0 group-hover:opacity-100 focus-visible:opacity-100' : 'opacity-100'
            }`}
          >
            <span
              className="material-symbols-outlined text-headline-lg"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              {isPlaying ? 'pause' : 'play_arrow'}
            </span>
          </button>

          {/* Bottom Subtitles & Engineer PiP Card */}
          <div className="absolute inset-x-0 bottom-0 p-gutter-md flex flex-col sm:flex-row items-end sm:items-center justify-between gap-gutter-md bg-gradient-to-t from-dark-surface-container-lowest/95 via-dark-surface-container-lowest/75 to-transparent">
            {showSubtitles ? (
              <div className="flex-1 max-w-2xl px-gutter-md py-gutter-sm rounded bg-dark-surface-container/90 border border-dark-outline-variant">
                <p className="font-body text-body-md text-dark-on-surface text-pretty">
                  {activeStage.playerSubtitle}
                </p>
              </div>
            ) : (
              <div className="flex-1" />
            )}

            <div className="flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs rounded-md bg-dark-surface-container/95 border border-dark-outline-variant shrink-0">
              <ResilientImage
                src={BRAND_ASSETS.engineerPortrait}
                alt="المهندس المتحدث"
                className="w-11 h-11 rounded object-cover object-top border border-dark-outline-variant"
                fallbackLabel="المهندس"
              />
              <div className="flex flex-col">
                <span className="font-label text-label-md text-dark-on-surface">
                  المهندس المشرف
                </span>
                <span className="font-body text-label-md text-dark-primary">
                  {isPlaying ? (isMuted ? 'عرض صامت...' : 'يتحدث الآن...') : 'جاهز للشرح'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Playback Controls Bar */}
        <div className="p-gutter-md bg-light-surface-container-low border-t border-light-outline-variant flex flex-col gap-gutter-md">
          {/* Timeline Scrubber & 7 Stage Markers */}
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                {activeStage.time}
              </span>
              <div
                className="flex-1 flex items-center gap-gutter-xs"
                role="group"
                aria-label="شريط تقدم المراحل السبع"
              >
                {MANUFACTURING_STAGES.map((stage) => {
                  const isCompleted = stage.id < currentStage;
                  const isCurrent = stage.id === currentStage;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => handleSelectStage(stage.id)}
                      aria-label={`الانتقال إلى المرحلة ${stage.id}: ${stage.tabLabel}`}
                      title={`${stage.code}. ${stage.tabLabel}`}
                      className="relative flex-1 h-2.5 rounded-full bg-light-outline-variant hover:bg-light-primary-container/60 overflow-hidden transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span
                        className="block h-full bg-light-primary transition-all duration-100"
                        style={{
                          width: isCompleted
                            ? '100%'
                            : isCurrent
                              ? isPlaying
                                ? `${Math.max(12, stageProgress)}%`
                                : '100%'
                              : '0%',
                        }}
                      />
                    </button>
                  );
                })}
              </div>
              <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                02:20
              </span>
            </div>
          </div>

          {/* Transport & Audio Controls */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span
                  className="material-symbols-outlined text-title-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  {isPlaying ? 'pause' : 'play_arrow'}
                </span>
                <span className="font-label text-label-lg">
                  {isPlaying ? 'إيقاف مؤقت' : 'تشغيل العرض'}
                </span>
              </button>

              <button
                type="button"
                onClick={handlePrevScene}
                aria-label="المشهد السابق"
                className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  skip_next
                </span>
              </button>

              <button
                type="button"
                onClick={handleNextScene}
                aria-label="المشهد التالي"
                className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  skip_previous
                </span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={handleToggleMute}
                aria-pressed={isMuted}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span
                  className="material-symbols-outlined text-title-lg text-light-primary"
                  aria-hidden="true"
                >
                  {isMuted ? 'volume_off' : 'volume_up'}
                </span>
                <span className="font-label text-label-md">
                  {isMuted ? 'الصوت: مكتوم' : 'الصوت: الفصحى'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShowSubtitles((prev) => !prev)}
                aria-pressed={showSubtitles}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  showSubtitles
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  subtitles
                </span>
                <span className="font-label text-label-md">الترجمة</span>
              </button>

              <button
                type="button"
                onClick={handleCycleSpeed}
                aria-label="تغيير سرعة العرض"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span
                  className="material-symbols-outlined text-title-lg text-light-on-surface-variant"
                  aria-hidden="true"
                >
                  speed
                </span>
                <span className="font-mono text-mono-md tabular-nums">
                  {currentSpeed.toFixed(speedIdx === 1 ? 2 : 1)}x
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 7-Stage Stepper & Content */}
      <section aria-label="مراحل التصنيع السبع" className="flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-lg">
          {/* 7 Stage Selector Tabs */}
          <div
            role="tablist"
            aria-label="مراحل التصنيع السبع"
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-gutter-sm p-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant"
          >
            {MANUFACTURING_STAGES.map((stage, idx) => {
              const isSelected = stage.id === currentStage;
              return (
                <button
                  key={stage.id}
                  ref={(el) => {
                    stageTabRefs.current[idx] = el;
                  }}
                  role="tab"
                  id={`tab-${stage.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${stage.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  type="button"
                  onClick={() => handleSelectStage(stage.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`flex items-center justify-center gap-gutter-xs px-gutter-sm py-gutter-sm rounded transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-transparent text-light-on-surface-variant hover:bg-light-surface-container'
                  }`}
                >
                  <span className="font-mono text-mono-md tabular-nums">{stage.code}</span>
                  <span className="font-label text-label-lg whitespace-nowrap">
                    {stage.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Stage Panels */}
          <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg">
            <div
              role="tabpanel"
              id={`panel-${activeStage.id}`}
              aria-labelledby={`tab-${activeStage.id}`}
              tabIndex={0}
              className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
            >
              <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
                <div className="relative rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
                  <ResilientImage
                    src={activeStage.image}
                    alt={activeStage.imageAlt}
                    className="w-full h-80 object-cover"
                    fallbackLabel={activeStage.title}
                  />
                </div>
                <div className="flex items-center justify-between px-gutter-sm">
                  <span className="font-body text-label-md text-light-on-surface-variant">
                    {activeStage.imageCaption}
                  </span>
                  <span className="font-mono text-mono-md text-light-primary tabular-nums">
                    STAGE {activeStage.code} / 0{totalStages}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <h2 className="font-headline text-headline-md text-light-on-surface">
                      {activeStage.title}
                    </h2>
                    <span
                      role="status"
                      className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-success text-on-success shrink-0"
                    >
                      <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                        {activeStage.badgeIcon}
                      </span>
                      <span className="font-body text-label-md">{activeStage.badgeText}</span>
                    </span>
                  </div>

                  <div className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-secondary">
                      نص الشرح باللغة العربية الفصحى
                    </span>
                    <p className="font-body text-body-lg text-light-on-surface text-pretty">
                      {activeStage.fullNarration}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-gutter-sm">
                    {activeStage.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs"
                      >
                        <span className="font-body text-label-md text-light-on-surface-variant">
                          {metric.label}
                        </span>
                        <span
                          className={`tabular-nums ${
                            metric.highlightSuccess
                              ? metric.value === 'الأبعاد مطابقة'
                                ? 'font-label text-label-lg text-success'
                                : 'font-mono text-mono-md text-success'
                              : 'font-mono text-mono-md text-light-on-surface'
                          }`}
                        >
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Stage Navigation Controls */}
            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md mt-gutter-md border-t border-light-outline-variant">
              <div className="flex items-center gap-gutter-sm">
                <span className="font-body text-label-md text-light-on-surface-variant">
                  التنقل بين المراحل:
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  {currentStage} / {totalStages}
                </span>
              </div>

              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  disabled={currentStage === 1}
                  onClick={() => handleSelectStage(currentStage - 1)}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low disabled:bg-light-surface-container-low disabled:text-light-on-surface-variant disabled:cursor-not-allowed transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                  <span className="font-label text-label-lg">المرحلة السابقة</span>
                </button>

                <button
                  type="button"
                  disabled={currentStage === totalStages}
                  onClick={() => handleSelectStage(currentStage + 1)}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:bg-light-surface-container-low disabled:text-light-on-surface-variant disabled:cursor-not-allowed transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span className="font-label text-label-lg">المرحلة التالية</span>
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    arrow_back
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
