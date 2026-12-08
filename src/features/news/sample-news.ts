import type { LocalizedText } from '@/types/tour';

export type NewsItem = {
  slug: string;
  publishedAt: string;
  image: string;
  title: LocalizedText;
  body: LocalizedText;
};

export const sampleNews: NewsItem[] = [
  {
    slug: 'yaz-turlari',
    publishedAt: '2026-12-05',
    image: 'istanbul-tower.jpg',
    title: {
      az: 'Yaz turları üçün qeydiyyat açıldı',
      ru: 'Открыта запись на весенние туры',
      en: 'Spring tour bookings are open',
    },
    body: {
      az: 'Bu, saytın yoxlanması üçün nümunə xəbərdir. Real xəbərlər admin paneldən əlavə olunacaq.',
      ru: 'Это пример новости для проверки сайта. Настоящие новости будут добавлены из админ-панели.',
      en: 'This is a sample article for testing the site. Real news will be added from the admin panel.',
    },
  },
  {
    slug: 'qis-istirahet',
    publishedAt: '2026-11-28',
    image: 'dubai-night.jpg',
    title: {
      az: 'Qış istirahəti üçün tarixlər',
      ru: 'Даты зимнего отдыха',
      en: 'Winter break dates',
    },
    body: {
      az: 'Nümunə mətn. Şahdağ turunun tarixləri tur səhifəsində göstərilir.',
      ru: 'Пример текста. Даты тура в Шахдаг указаны на странице тура.',
      en: 'Sample text. Shahdag dates are listed on the tour page.',
    },
  },
  {
    slug: 'yay-movsumu',
    publishedAt: '2026-11-15',
    image: 'rome-forum.jpg',
    title: {
      az: 'Yay mövsümü: Antalya',
      ru: 'Летний сезон: Анталья',
      en: 'Summer season: Antalya',
    },
    body: {
      az: 'Nümunə mətn. Erkən müraciət etmək üçün WhatsApp-da yazın.',
      ru: 'Пример текста. Для раннего бронирования напишите в WhatsApp.',
      en: 'Sample text. Message us on WhatsApp to ask early.',
    },
  },
];
