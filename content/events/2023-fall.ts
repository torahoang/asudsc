import type { ClubEvent } from '@/types/content';

// Fall 2023. Times are Arizona time (UTC-07:00, no daylight saving).
// Imported from asudsc.com by scripts/scrape-webflow.mjs. Edit by hand from here on.

export const fall2023: ClubEvent[] = [
  {
    slug: 'intro-to-flutter',
    name: 'Intro to Flutter',
    start: '2023-11-17T17:30:00-07:00',
    location: 'ECG 101',
    shortDescription: 'Join us for a workshop on Flutter and Dart to develop a cross-platform application!',
    poster: '/images/events/intro-to-flutter/poster.png',
    detailImage: '/images/events/intro-to-flutter/gallery/01.jpg',
    gallery: [
      '/images/events/intro-to-flutter/gallery/01.jpg',
      '/images/events/intro-to-flutter/gallery/02.jpg',
    ],
    attendance: '30',
    imageStyle: 'tall',
  },
  {
    slug: 'intro-to-machine-learning',
    name: 'Intro to Machine Learning',
    start: '2023-11-03T18:00:00-07:00',
    location: 'ECG 101',
    shortDescription: 'Understanding Linear Regression and building a Prediction Model',
    poster: '/images/events/intro-to-machine-learning/poster.png',
    detailImage: '/images/events/intro-to-machine-learning/gallery/01.jpg',
    gallery: [
      '/images/events/intro-to-machine-learning/gallery/01.jpg',
      '/images/events/intro-to-machine-learning/gallery/02.jpg',
      '/images/events/intro-to-machine-learning/gallery/03.jpg',
    ],
    recordingUrl: 'https://www.youtube.com/watch?v=Ewb1YSJCPog',
    instagramPostUrl: 'https://www.instagram.com/p/CzICcJBAVKz/?igshid=MzRlODBiNWFlZA==',
    attendance: '86',
    imageStyle: 'wide',
  },
  {
    slug: 'paypal-meet-greet',
    name: 'PayPal Meet & Greet',
    start: '2023-10-18T18:00:00-07:00',
    location: 'Memorial Union, Ventana C',
    shortDescription: 'Learn more about PayPal and their career opportunities.',
    poster: '/images/events/paypal-meet-greet/poster.png',
    detailImage: '/images/events/paypal-meet-greet/detail.png',
    gallery: [
      '/images/events/paypal-meet-greet/gallery/01.jpg',
    ],
    attendance: '100+',
    imageStyle: 'wide',
  },
  {
    slug: 'intro-to-android',
    name: 'Intro to Android',
    start: '2023-09-29T17:30:00-07:00',
    location: 'ECG 101',
    shortDescription: 'Introduction to Android application development using Kotlin and Jetpack Compose.',
    poster: '/images/events/intro-to-android/poster.png',
    attendance: '90+',
  },
];
