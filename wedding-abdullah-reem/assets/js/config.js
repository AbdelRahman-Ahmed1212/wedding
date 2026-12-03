/**
 * Wedding invite — single source of truth for editable content.
 */
window.INVITE_CONFIG = Object.freeze({
  groom: { name: 'عبدالله' },
  bride: { name: 'ريم' },
  monogram: 'ع & ر',
  eventLabel: 'حفل زفاف',

  /** Ceremony datetime in Africa/Cairo (UTC+2) */
  datetime: '2026-12-10T18:00:00+02:00',
  timezone: 'Africa/Cairo',
  dateDisplay: 'الخميس ١٠ ديسمبر ٢٠٢٦',
  timeDisplay: 'الساعة ٦ مساءً بتوقيت المنصورة',

  venue: {
    name: 'قاعة الفور سيزون',
    address: 'المنصورة - طلخا',
  },

  verses: {
    opening:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا',
    detail: 'وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
    closing: 'بارك الله لكما وبارك عليكما وجمع بينكما في خير',
  },

  share: {
    title: 'زفاف عبدالله وريم | ١٠ ديسمبر ٢٠٢٦ — ٦ مساءً',
    text: 'بكل الحب ندعوكم لمشاركتنا فرحة زفاف عبدالله وريم — الخميس ١٠ ديسمبر ٢٠٢٦، الساعة ٦ مساءً بتوقيت المنصورة، قاعة الفور سيزون — طلخا.',
    /** Empty = share the address the guest opened */
    url: '',
  },

  calendar: {
    title: 'حفل زفاف عبدالله وريم',
    description:
      'حفل زفاف عبدالله وريم — الخميس ١٠ ديسمبر ٢٠٢٦، الساعة ٦ مساءً بتوقيت المنصورة، قاعة الفور سيزون — طلخا.',
    durationMinutes: 120,
  },
});
