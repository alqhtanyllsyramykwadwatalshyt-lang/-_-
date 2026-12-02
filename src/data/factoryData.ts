export interface StageMetric {
  label: string;
  value: string;
  highlightSuccess?: boolean;
}

export interface ManufacturingStage {
  id: number;
  code: string;
  tabLabel: string;
  title: string;
  badgeText: string;
  badgeIcon: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  time: string;
  timeSeconds: number;
  playerSubtitle: string;
  fullNarration: string;
  metrics: [StageMetric, StageMetric];
}

export interface VideoQualityOption {
  id: string;
  label: string;
  formatLine: string;
  size: string;
  summaryText: string;
  fileName: string;
  mimeType: string;
}

export interface TechnicalCatalog {
  id: string;
  title: string;
  badgeText: string;
  badgeTone: 'secondary' | 'primary';
  description: string;
  formatSpec: string;
  actionLabel: string;
  image: string;
  imageAlt: string;
  downloadName: string;
}

export const BRAND_ASSETS = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrA95H5VShvfrNFFdK-1lHrq4uvbhOJXF2RIttLFnOKsc82X5sjz7Qiv8hxFQhZa60GbioJWg7ZCmfgamEKJctbbWCDVvL-wDIwqill05p-6nZtsrrE-eWURQ2MQrgi7ImMu_xUv2vxPF8smApm14RTE61dIt-jsrnPkKhAQyGtk91RxKde_rw1Kalg4-h6sjRz0a70Qyk126bNddOLPemZh0hsTDivCnQiXmm4HBxfRrHqFyBTxU3RxC8U',
  engineerPortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrC0JxoucaeUghJKi9OAdwSJsyD4iiGpYOwmpPo9apbVMEeezccGsPRAiCJFDJqif51TJ1oP2W0_zBJPiJ6Vbjj3IrWIH706wUcmRcDqbAPI8LTsUUv_t-tWKCQRbzOvsmjbhTMj9-u3yFz29IGnwmB1mOhO8UvJCAxZbS7cJ5Ic0nX0XR4qhYU3byzOvYH5Oehy5jR5GgdHQiAit7lcJG0FmDsJzT-rp7_4-BJ8mBpi7CabA-GPkBL1Ug',
  videoPreview:
    'https://lh3.googleusercontent.com/aida/ALJJyrCiXbQVH18P4BZ-Go_m5NfmP2EGs6KaqYuWW4z-958YD00uFKTp8gQCAwOhO4WEsAtVV_RaqH16ZaX6nTLlQsMJnRZ3d6egLc0Zwx7MABTyIt2qT4hm4fDGN-V8TrREg9gVbhq1g72y9nt6boNknFO2UBORYhNexf-Iordsa-rrYDPMJWnpTX6KGs6KBf24P5wl8d7sIg41-99E0zizdEPOvZ3nfhT86yqydsfjGQ8PzN3veZFrN7R5YiA',
  shareUrl: 'https://jizan-mb.com/media/pvc-7-stages',
  embedCode:
    '<iframe src="https://jizan-mb.com/embed/pvc-7-stages" width="1280" height="720"></iframe>',
};

export const MANUFACTURING_STAGES: ManufacturingStage[] = [
  {
    id: 1,
    code: '01',
    tabLabel: 'المواد الخام',
    title: '١. استلام وفحص المواد الخام',
    badgeText: 'نقاء 99.8%',
    badgeIcon: 'check_circle',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC_WPYQFWJQFa8eoCifvvavA5NMWABQg5AvL9ctdcupQ7owvCdOQxWGieYyBaX2oSiHCNnxiIelKR28iCHREDiHPLCQfT23CBnehDfNAf0umFj6bbTzwZru3Cl0vSGcQijCYSrmiVVbS-V-YYbNPjB4KmU32bQCeoIK9LeKjcLbeAuRpHsE-kVS8JDZrdmPN9F_adbjucfiaCOJoDLI3I-vmvPAc_njsX4wovVNIChMR72NIiIQ3hfcfQ',
    imageAlt: 'مهندس مصنع جيزان يفحص حبيبات البلاستيك الخام',
    imageCaption: 'لقطة من خط استلام المواد الخام — مصنع جيزان',
    time: '00:00',
    timeSeconds: 0,
    playerSubtitle:
      '«تبدأ رحلة الجودة في مصنع جيزان باستلام حبيبات البولي فينيل كلوريد (PVC) البكر، حيث تخضع لفحص مخبري دقيق.»',
    fullNarration:
      '«تبدأ رحلة الجودة في مصنع جيزان باستلام حبيبات البولي فينيل كلوريد (PVC) البكر، حيث تخضع لفحص مخبري دقيق للتأكد من خلوّها من الشوائب والرطوبة قبل دخولها خطوط الإنتاج.»',
    metrics: [
      { label: 'الكثافة القياسية', value: '1.40 g/cm³' },
      { label: 'نسبة الرطوبة القصوى', value: '< 0.05%' },
    ],
  },
  {
    id: 2,
    code: '02',
    tabLabel: 'الخلط الحراري',
    title: '٢. الخلط والتجانس الحراري',
    badgeText: 'خلط آلي',
    badgeIcon: 'thermostat',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC_WPYQFWJQFa8eoCifvvavA5NMWABQg5AvL9ctdcupQ7owvCdOQxWGieYyBaX2oSiHCNnxiIelKR28iCHREDiHPLCQfT23CBnehDfNAf0umFj6bbTzwZru3Cl0vSGcQijCYSrmiVVbS-V-YYbNPjB4KmU32bQCeoIK9LeKjcLbeAuRpHsE-kVS8JDZrdmPN9F_adbjucfiaCOJoDLI3I-vmvPAc_njsX4wovVNIChMR72NIiIQ3hfcfQ',
    imageAlt: 'صوامع الخلط الحراري وتغذية حبيبات PVC في مصنع جيزان',
    imageCaption: 'وحدة الخلط الآلي المغلقة — مصنع جيزان',
    time: '00:20',
    timeSeconds: 20,
    playerSubtitle:
      '«تُنقل الحبيبات آلياً إلى خلاطات عالية السرعة لدمجها مع المثبتات الحرارية والمحسّنات المقاومة للأشعة فوق البنفسجية.»',
    fullNarration:
      '«تُنقل الحبيبات آلياً إلى خلاطات عالية السرعة لدمجها مع المثبتات الحرارية والمحسّنات المقاومة للأشعة فوق البنفسجية، مما يمنح الأنبوب متانة فائقة وعمراً افتراضياً طويلاً.»',
    metrics: [
      { label: 'درجة حرارة الخلط الساخن', value: '115 °C' },
      { label: 'زمن التجانس', value: '12 min' },
    ],
  },
  {
    id: 3,
    code: '03',
    tabLabel: 'البثق والتشكيل',
    title: '٣. البثق الحراري والتشكيل',
    badgeText: 'ضغط متوازن',
    badgeIcon: 'precision_manufacturing',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDTV7HVlOIOjrhJZwH_XNDjOr7Efl_LOZ-q2zXI3Ir3--fKyo17BJgHbS_Ge_1MPAkyx_9aPVDZ24CyDOQ7cJGYr9ZxDhBdfgBXoDTlPa7U8ctXNGyg9DCd0XWv5zvxLJS5icj21aLtvcBxxViBQGocYI-md92vPAQnjn_s8R_j3GW3DGH_F41MY2EAlyLZl4_LpgWrtb0G8JyL7F0Ue64toI1f9i35cO7WyemtkcPlW--tAs5BhkMUkbY',
    imageAlt: 'خط البثق الحراري وتشكيل أنابيب JIZAN PVC',
    imageCaption: 'خط البثق ثنائي اللولب — مصنع جيزان',
    time: '00:40',
    timeSeconds: 40,
    playerSubtitle:
      '«يُصهر الخليط داخل أسطوانات البثق تحت درجات حرارة وضغط مضبوطين إلكترونياً لتشكيل القطر وسماكة الجدار بدقة.»',
    fullNarration:
      '«في هذه المرحلة المحورية، يُصهر الخليط داخل أسطوانات البثق تحت درجات حرارة وضغط مضبوطين إلكترونياً، ليُدفع عبر قوالب فولاذية تشكّل القطر وسماكة الجدار بدقة متناهية.»',
    metrics: [
      { label: 'حرارة الصهر بالبثق', value: '185 °C' },
      { label: 'ضغط التشغيل', value: '16.0 bar' },
    ],
  },
  {
    id: 4,
    code: '04',
    tabLabel: 'التبريد والمعايرة',
    title: '٤. التبريد والمعايرة بالتفريغ',
    badgeText: 'استقرار هندسي',
    badgeIcon: 'water_drop',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBvdCBF7nOWEDaOVvF8Glic6eIW-PUvPPsDW3DFlCguIBzzppNmzUgxIAUyUDZhlubB5UAS5A19qPNElSd1GfbJqPxxFM7sdJTLYxTXB4OYeeVSltsfbVsbLxwnI1oXT9RMLFGNxF33aDS7FWYsoV4iGo8DvASfTm2R1BX_E9QjrYD1Zp2SyzfhTVSt_EYtCw9iXZ5zroGHoWTIsVm2CAUKv02Hqvo5Ry5toiUvtQTkHhX_NdkVzBt5ZsY',
    imageAlt: 'مرحلة التبريد والمعايرة بالتفريغ لأنابيب جيزان',
    imageCaption: 'حوض المعايرة والتبريد المائي — مصنع جيزان',
    time: '01:00',
    timeSeconds: 60,
    playerSubtitle:
      '«يمر الأنبوب عبر حوض المعايرة بالتفريغ الهوائي ورذاذ الماء البارد لتثبيت استدارته التامة ومنع أي انكماش.»',
    fullNarration:
      '«يمر الأنبوب فور خروجه من القالب عبر حوض المعايرة بالتفريغ الهوائي ورذاذ الماء البارد، لتثبيت استدارته التامة ومنع أي انكماش أو تشوّه حراري.»',
    metrics: [
      { label: 'حرارة ماء التبريد', value: '18.0 °C' },
      { label: 'دقة الاستدارة', value: '± 0.15 mm' },
    ],
  },
  {
    id: 5,
    code: '05',
    tabLabel: 'السحب والوسم',
    title: '٥. السحب والطباعة والوسم',
    badgeText: 'توثيق الدفعة',
    badgeIcon: 'qr_code_2',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDTV7HVlOIOjrhJZwH_XNDjOr7Efl_LOZ-q2zXI3Ir3--fKyo17BJgHbS_Ge_1MPAkyx_9aPVDZ24CyDOQ7cJGYr9ZxDhBdfgBXoDTlPa7U8ctXNGyg9DCd0XWv5zvxLJS5icj21aLtvcBxxViBQGocYI-md92vPAQnjn_s8R_j3GW3DGH_F41MY2EAlyLZl4_LpgWrtb0G8JyL7F0Ue64toI1f9i35cO7WyemtkcPlW--tAs5BhkMUkbY',
    imageAlt: 'وحدة السحب والطباعة بشعار جيزان على الأنابيب',
    imageCaption: 'وحدة السحب والوسم الحراري — JIZAN PVC',
    time: '01:20',
    timeSeconds: 80,
    playerSubtitle:
      '«تتولى سيور السحب المتزامنة تحريك الأنبوب بينما تطبع وحدة الوسم شعار مصنع جيزان ورقم التشغيلة بوضوح دائم.»',
    fullNarration:
      '«تتولى سيور السحب المتزامنة تحريك الأنبوب بسرعة ثابتة، بينما تطبع وحدة الوسم شعار مصنع جيزان، ورقم التشغيلة، والضغط الاسمي، وتاريخ الإنتاج بوضوح دائم.»',
    metrics: [
      { label: 'سرعة خط السحب', value: '3.8 m/min' },
      { label: 'وسم الهوية', value: 'JIZAN PVC' },
    ],
  },
  {
    id: 6,
    code: '06',
    tabLabel: 'القص الآلي',
    title: '٦. القص الآلي الدقيق',
    badgeText: 'حواف نظيفة',
    badgeIcon: 'content_cut',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBvdCBF7nOWEDaOVvF8Glic6eIW-PUvPPsDW3DFlCguIBzzppNmzUgxIAUyUDZhlubB5UAS5A19qPNElSd1GfbJqPxxFM7sdJTLYxTXB4OYeeVSltsfbVsbLxwnI1oXT9RMLFGNxF33aDS7FWYsoV4iGo8DvASfTm2R1BX_E9QjrYD1Zp2SyzfhTVSt_EYtCw9iXZ5zroGHoWTIsVm2CAUKv02Hqvo5Ry5toiUvtQTkHhX_NdkVzBt5ZsY',
    imageAlt: 'منشار القص الآلي الدقيق لأنابيب جيزان',
    imageCaption: 'منشار القص الدائري المتزامن — مصنع جيزان',
    time: '01:40',
    timeSeconds: 100,
    playerSubtitle:
      '«يقوم المنشار الدائري الآلي بقص الأنابيب إلى أطوال قياسية متطابقة مع شطف الحواف بدقة لتسهيل التركيب.»',
    fullNarration:
      '«يقوم المنشار الدائري الآلي بقص الأنابيب إلى أطوال قياسية متطابقة دون توقف خط الإنتاج، مع شطف الحواف بدقة لتسهيل التركيب والتوصيل في مواقع المشاريع.»',
    metrics: [
      { label: 'الطول القياسي للأنبوب', value: '6.00 m' },
      { label: 'نسبة التفاوت المسموحة', value: '± 2.0 mm' },
    ],
  },
  {
    id: 7,
    code: '07',
    tabLabel: 'فحص الجودة',
    title: '٧. فحص الجودة والاعتماد النهائي',
    badgeText: 'جاهز للاعتماد',
    badgeIcon: 'task_alt',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCiXbQVH18P4BZ-Go_m5NfmP2EGs6KaqYuWW4z-958YD00uFKTp8gQCAwOhO4WEsAtVV_RaqH16ZaX6nTLlQsMJnRZ3d6egLc0Zwx7MABTyIt2qT4hm4fDGN-V8TrREg9gVbhq1g72y9nt6boNknFO2UBORYhNexf-Iordsa-rrYDPMJWnpTX6KGs6KBf24P5wl8d7sIg41-99E0zizdEPOvZ3nfhT86yqydsfjGQ8PzN3veZFrN7R5YiA',
    imageAlt: 'فحص جودة أنابيب جيزان بالقدمة الرقمية وشاشة الجودة أولاً',
    imageCaption: 'مختبر الفحص النهائي — الجودة أولاً',
    time: '02:00',
    timeSeconds: 120,
    playerSubtitle:
      '«يتولى المهندس التحقق الرقمي من القطر الخارجي وسماكة الجدار ونعومة السطح عبر القدمة الإلكترونية قبل الاعتماد.»',
    fullNarration:
      '«أخيراً، يتولى المهندس التحقق الرقمي من القطر الخارجي وسماكة الجدار ونعومة السطح عبر القدمة الإلكترونية، ولا تُعتمد أي دفعة إلا بعد استيفاء كافة شروط الجودة أولاً.»',
    metrics: [
      { label: 'قراءة القطر الخارجي', value: '60.00 mm', highlightSuccess: true },
      { label: 'حالة الدفعة', value: 'الأبعاد مطابقة', highlightSuccess: true },
    ],
  },
];

export const VIDEO_QUALITY_OPTIONS: VideoQualityOption[] = [
  {
    id: '4k',
    label: '4K Ultra HD',
    formatLine: '2160p • MP4',
    size: '184 MB',
    summaryText: '4K Ultra HD (2160p • 184 MB)',
    fileName: 'Jizan-PVC-7-Stages-4K-Spec.html',
    mimeType: 'text/html;charset=utf-8',
  },
  {
    id: '1080p',
    label: 'Full HD (موصى به)',
    formatLine: '1080p • MP4',
    size: '76 MB',
    summaryText: 'Full HD (1080p • 76 MB)',
    fileName: 'Jizan-PVC-7-Stages-1080p-Presentation.html',
    mimeType: 'text/html;charset=utf-8',
  },
  {
    id: '720p',
    label: 'نسخة الجوال والويب',
    formatLine: '720p • MP4',
    size: '34 MB',
    summaryText: 'Web / Mobile (720p • 34 MB)',
    fileName: 'Jizan-PVC-7-Stages-720p-Web.html',
    mimeType: 'text/html;charset=utf-8',
  },
  {
    id: 'mp3',
    label: 'التعليق الصوتي الفصحى',
    formatLine: '320kbps • MP3',
    size: '4.2 MB',
    summaryText: 'ملف صوتي فقط (MP3 • 4.2 MB)',
    fileName: 'Jizan-PVC-7-Stages-Arabic-Narration.txt',
    mimeType: 'text/plain;charset=utf-8',
  },
];

export const TECHNICAL_CATALOGS: TechnicalCatalog[] = [
  {
    id: 'catalog-1',
    title: 'كتالوج قطع وصلات PVC الهندسي',
    badgeText: '12 ITEMS',
    badgeTone: 'secondary',
    description: 'دليل شامل للأكواع والوصلات مع المقاسات والرسومات الهندسية (110 mm).',
    formatSpec: 'PNG • HD',
    actionLabel: 'مشاركة الكتالوج',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBzhUwxknxsTxH6NI9JIa2U-8oOP2ZJV5oYsfgQoieDX2ALyGVx2S5UcBg-RNWKnzNPjSXhXkBJZtxrpGtUhFaHCpei6rFwSwzdeVrPJLqJ7WWCE9UlDU7tzjUlR6qheafia9OMYpVfPH0iU3QEv7lDBQldStImrlnIxxj1S0dwSiEPx8684w_Uh7XWIrdA733ClBzbYhYRYhTiUH_db4sXxSI3NkkXv82JAhcYYcw58gosHL4c-0dyJLc',
    imageAlt: 'كتالوج جيزان لوصلات PVC الهندسية',
    downloadName: 'Jizan-PVC-Engineering-Catalog.png',
  },
  {
    id: 'catalog-2',
    title: 'كتالوج قطع PVC ثنائي اللغة',
    badgeText: 'AR / EN',
    badgeTone: 'secondary',
    description: 'مواصفات القطع المتنوعة بالعربية والإنجليزية لمكاتب الاستشارات والمقاولين.',
    formatSpec: 'PNG • HD',
    actionLabel: 'مشاركة الكتالوج',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD6A6hL8HP-XzdIQeEDbY_qOLTaESgcyx1lDHskLfQ-TR8Y6QHPPADV7lSChcFVcrbmCHw6vASF2KyqYTkQ3I9Gb0kF_oCEnx9sDH6zNfdaChlHjCDSenwRLY-5O1kIn97Mm8ReJw2rY6OiP7bRQ193RY5sdLH99ke9AHaw54C6CL5zo7G2WUIvFt3m_WChstQbK3BFlz5W0bZVa4A-ROke8dj1dMNqBqwiVGKsI9dRyfXb_hBvLFLi7Ug',
    imageAlt: 'كتالوج وصلات PVC هندسية ثنائي اللغة',
    downloadName: 'Jizan-PVC-Bilingual-Catalog.png',
  },
  {
    id: 'catalog-3',
    title: 'مجموعة وصلات جيزان M&B',
    badgeText: '4" (110mm)',
    badgeTone: 'secondary',
    description: 'بطاقة الكميات والمواصفات العامة لشبكات الصرف الصحي والمياه.',
    formatSpec: 'PNG • HD',
    actionLabel: 'مشاركة الكتالوج',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA22IH7akcpz6wPITbue4F4gRXbXl_MiqeklWfgFhGQLQSIKtBRXQd2Pw3P4XIWprUSwMrP-LdLjOUmndgWgsZt7N8IdPjKzA0nlEhcr4DGgeFzK-Iqp6Ut1z6GsNzcyN7SFXvdZ9LlA5EFZsAwgzEyMzk_aaUQW1-AkH89rDDDRRYEBZ3xw8OFn7BMm6YA-DSSGWTpqyE8eznzBdMpvU2SALMO7U6tDGx6hwd8gAW7ElrR4T_Ez2-KTXo',
    imageAlt: 'كتالوج وصلات PVC من جيزان M&B',
    downloadName: 'Jizan-MB-Fittings-Set.png',
  },
  {
    id: 'infographic-4',
    title: 'إنفوجرافيك كوع مائل 45°',
    badgeText: 'QTY 28',
    badgeTone: 'primary',
    description: 'الرسم الهندسي وطريقة التركيب خطوة بخطوة لكوع PVC مقاس 4 بوصة.',
    formatSpec: 'PNG • 1:1',
    actionLabel: 'مشاركة الملصق',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA-jFMUb4a0-S34gMbfMfKq7jl9S1gcx1GYt1l-vQSJnbhC-jl56cfY181DMwuE3NgafIPpv-_wzqjANWiO59kPVILTqEOOKltdMpbYDr9d9M8C_2RBepL5s_uAtHR3TCAHlkQwnyS8APJg0E3ejVDtvaPgzjpMlbl6ADIjHAwJ-PMnDEyvYh1ygW781E-ZQ-2IrTXsCDs4ZuDawGbHaBpgNmOkRHxIYVZdO1dcxjho_vVvh4y2cSW3M14',
    imageAlt: 'إنفوجرافيك كوع PVC بزاوية 45 درجة',
    downloadName: 'Jizan-PVC-Elbow-45.png',
  },
  {
    id: 'infographic-5',
    title: 'إنفوجرافيك وصلة تفتيش بغطاء',
    badgeText: 'QTY 14',
    badgeTone: 'primary',
    description: 'تفاصيل الغطاء القابل للفك والصيانة بقطر 110 mm وزاوية فرع 90°.',
    formatSpec: 'PNG • 1:1',
    actionLabel: 'مشاركة الملصق',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBlUYU2vxf4Ej5VwATy437YN8XpPQQQHpgsbuGvovZe-_ikFG0oEhO-WDdeuYvfbE3KTeMX2dR4MnhUUlHCrTemLCgAgabWviOfkA0LwZfszdRPh6jTJgh0fZjosSBUr8T5jpi_pzq-GdD8ZxeHqW3RXg2-VVcCK0QEKYvGTdiTVc-FgPqWsErClP2ViZx9mSk-zRRM9H0jzDMoc3SmmORaW92gZqW810UkB4xRIh38tatzURlL67VGqA',
    imageAlt: 'إنفوجرافيك وصلة تفتيش PVC من جيزان',
    downloadName: 'Jizan-PVC-Inspection-Tee.png',
  },
  {
    id: 'infographic-6',
    title: 'ملصق كوع 90° زاوية قائمة',
    badgeText: 'QTY 22',
    badgeTone: 'primary',
    description: 'المواصفات الفنية وإرشادات التثبيت لكوع جيزان PVC مقاس 110 mm.',
    formatSpec: 'PNG • 1:1',
    actionLabel: 'مشاركة الملصق',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCdQ6Iabt9IPQGGT1yadU_dzcZZ8FUQ6aoHM_MZrkf-q9d5iz_m0CpNneq42GQHFm5N7t7zpTblCzn8LylyXuhq-HpX6ZTp3vMbHoRGZwda_IdefN2qcXP6yMh8qafdrDMCUpyxrPf3dxmZSREGOQrO8TzRpSYgLRzeymTWKHcSQmr2loCWykaU7ZQAZnfVWoi71MGO2NP634zsU9ehU1sGQpTOXuE4xlyLr3hBhlPq973LWbeJSgT9Tg',
    imageAlt: 'ملصق كوع PVC بزاوية 90 درجة',
    downloadName: 'Jizan-PVC-Elbow-90.png',
  },
];
