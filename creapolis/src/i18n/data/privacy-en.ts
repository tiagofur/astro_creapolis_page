/**
 * privacy-en.ts — Per-product privacy appendices (English).
 * Mirrors the Spanish source in privacy.ts; keep both in sync.
 */
import type { PrivacyAppendix } from './privacy';

const solennix: PrivacyAppendix = {
  slug: 'solennix',
  hasAppendix: true,
  dataCategories: {
    account: {
      collected: [
        'Name and email address (sign-up or OAuth)',
        'Encrypted password (bcrypt/Argon2)',
        'Phone number (optional)',
      ],
      stored: [
        'Cloud servers (Firebase/Google Cloud)',
        'Encrypted in transit (TLS 1.2+)',
      ],
      access: [
        'Creapolis (authorized staff)',
        'Firebase (infrastructure provider)',
      ],
    },
    operational: {
      collected: [
        'Events: titles, dates, times, locations, notes',
        'CRM contacts: names, phone numbers, emails, addresses',
        'Quotes: line items, prices, terms',
        'Inventory: items, quantities, statuses',
        'Photos and attachments',
      ],
      stored: [
        'On-device (Keychain/EncryptedSharedPreferences)',
        'Cloud sync (if enabled)',
      ],
      access: ['Only you', 'Creapolis (support, with your consent)'],
    },
    technical: {
      collected: [
        'Device model, OS, version, language, time zone',
        'Crash reports (Firebase Crashlytics) — no PII',
        'Anonymized analytics: screens, frequency, features used',
      ],
      stored: ['Firebase (Google)', 'Up to 90 days'],
      access: [
        'Firebase (Google)',
        'Creapolis (aggregated, no individual identification)',
      ],
    },
  },
  thirdParties: [
    {
      name: 'Firebase (Google)',
      purpose: 'Crashlytics + Analytics',
      dataShared: ['Device information', 'Anonymized usage patterns'],
      privacyUrl: 'https://policies.google.com/privacy',
      leavesDevice: true,
    },
    {
      name: 'Google Play / Apple App Store',
      purpose: 'Payment processing',
      dataShared: ['Transaction data (processed by the platform)'],
      privacyUrl: 'https://policies.google.com/privacy',
      leavesDevice: true,
    },
  ],
  deletion: {
    methods: [
      'In the app: Settings → Account → Delete account',
      'By email: hola@creapolis.dev',
    ],
    afterDeletion:
      'All operational data is deleted. Aggregated anonymous data may be kept.',
    timeline: 'Within 30 business days',
  },
  specificClaims: [
    'Event and CRM data is stored encrypted on the device',
    'Cloud sync uses TLS 1.2+ encryption',
    'Crashlytics does not send personally identifiable information',
  ],
  exclusions: [
    'No access to your phone contacts without explicit consent',
    'No real-time location collection',
    'No selling or renting of personal data',
  ],
  legalNote: 'LFPDPPP/GDPR/CCPA compliance subject to legal review.',
};

const pepinillo: PrivacyAppendix = {
  slug: 'pepinillo',
  hasAppendix: true,
  dataCategories: {
    account: {
      collected: [
        'Name and email address (sign-up or OAuth)',
        'Encrypted password',
        'Phone number (optional)',
      ],
      stored: [
        'Cloud servers (Firebase/Google Cloud)',
        'Encrypted in transit (TLS 1.2+)',
      ],
      access: [
        'Creapolis (authorized staff)',
        'Firebase (infrastructure provider)',
      ],
    },
    operational: {
      collected: [
        'Tasks and focus sessions',
        'Productivity statistics',
        'App settings (theme, notifications)',
        'Apple Watch data (if paired)',
      ],
      stored: [
        'On-device (Keychain/EncryptedSharedPreferences)',
        'iCloud sync (if enabled, iOS only)',
      ],
      access: ['Only you', 'iCloud (Apple, if sync is enabled)'],
    },
    technical: {
      collected: [
        'Device model, OS, version, language',
        'Crash reports (Firebase Crashlytics) — no PII',
        'Anonymized analytics',
      ],
      stored: ['Firebase (Google)', 'Up to 90 days'],
      access: ['Firebase (Google)', 'Creapolis (aggregated)'],
    },
  },
  thirdParties: [
    {
      name: 'Firebase (Google)',
      purpose: 'Crashlytics + Analytics',
      dataShared: ['Device information', 'Anonymized usage patterns'],
      privacyUrl: 'https://policies.google.com/privacy',
      leavesDevice: true,
    },
    {
      name: 'Apple iCloud',
      purpose: 'Sync across devices (iOS)',
      dataShared: ['Task and settings data (encrypted)'],
      privacyUrl: 'https://www.apple.com/legal/privacy/',
      leavesDevice: true,
    },
    {
      name: 'Google Play / Apple App Store',
      purpose: 'Payment processing',
      dataShared: ['Transaction data (processed by the platform)'],
      privacyUrl: 'https://policies.google.com/privacy',
      leavesDevice: true,
    },
  ],
  deletion: {
    methods: [
      'In the app: Settings → Account → Delete account',
      'By email: hola@creapolis.dev',
    ],
    afterDeletion: 'All operational data is deleted. iCloud sync stops.',
    timeline: 'Within 30 business days',
  },
  specificClaims: [
    'iCloud sync is end-to-end encrypted (Apple)',
    'Productivity data is stored locally by default',
    'Crashlytics does not send personally identifiable information',
  ],
  exclusions: [
    'No access to your phone contacts',
    'No location collection',
    'No use of health data (Apple Health is opt-in)',
  ],
  legalNote: 'LFPDPPP/GDPR/CCPA compliance subject to legal review.',
};

const peliculas: PrivacyAppendix = {
  slug: 'peliculas',
  hasAppendix: true,
  dataCategories: {
    account: {
      collected: [
        'Email address (email sign-up or Google Sign-In)',
        'Name (only if you sign in with Google)',
        'Internal user ID linked to your account',
      ],
      stored: [
        'On the device: encrypted session (EncryptedSharedPreferences)',
        "In the cloud: Creapolis's own backend (api-peliculas.creapolis.dev)",
      ],
      access: ['Creapolis (to operate the service)'],
    },
    operational: {
      collected: [
        'Custom lists, favorites and watchlist',
        'Personal reviews and notes on movies and series',
        'Series progress (episodes watched) and achievements',
        'App preferences',
      ],
      stored: [
        'On the device (Room)',
        'In the cloud: own backend to sync across devices',
      ],
      access: ['Only you', 'Creapolis (support, with your consent)'],
    },
    technical: {
      collected: ['No analytics or crash reporting', 'No advertising ID'],
      stored: ['Not applicable'],
      access: ['None'],
    },
  },
  thirdParties: [
    {
      name: 'Google Sign-In',
      purpose: 'Optional authentication',
      dataShared: ['Name and verified email (if you choose this option)'],
      privacyUrl: 'https://policies.google.com/privacy',
      leavesDevice: true,
    },
    {
      name: 'TMDB (The Movie Database)',
      purpose: 'Movie catalog, posters, synopses',
      dataShared: ['No personal data (anonymous HTTP requests only)'],
      privacyUrl: 'https://www.themoviedb.org/documentation/api',
      leavesDevice: false,
    },
    {
      name: 'Google Play Billing',
      purpose: 'Processing of Pro purchases and subscriptions (when available)',
      dataShared: ['Transaction data (processed by the platform)'],
      privacyUrl: 'https://policies.google.com/privacy',
      leavesDevice: true,
    },
  ],
  deletion: {
    methods: [
      'In the app: Settings → Account → Delete account',
      'On the web: creapolis.dev/delete-account',
      'By email: hola@creapolis.dev with the subject "Delete my account"',
    ],
    afterDeletion:
      'Your account, lists, reviews, progress and related achievements are deleted',
    timeline: 'Within 30 calendar days of the request',
  },
  specificClaims: [
    'Account is optional: you can use the app without signing up (local catalog only)',
    'No analytics, no crash reporting, no advertising ID',
    'TMDB only receives anonymous HTTP requests (no identification)',
    'Sync requires an account and only stores your in-app content',
  ],
  exclusions: [
    'No ads or ad networks',
    'No collection of location, contacts or photos',
    'No health, financial or message data',
    'We do not sell or share personal data with third parties',
  ],
  legalNote: null,
};

const subscriptionGuardian: PrivacyAppendix = {
  slug: 'subscription-guardian',
  hasAppendix: true,
  dataCategories: {
    account: {
      collected: ['No account data is collected (no sign-up, no login)'],
      stored: ['N/A'],
      access: ['N/A'],
    },
    operational: {
      collected: [
        'Subscription details (name, amount, billing date)',
        'Alert preferences',
        'Subscription categories and presets',
      ],
      stored: [
        'On the device only (SwiftData)',
        'CloudKit (iCloud, if enabled — E2E encrypted)',
      ],
      access: ['Only you'],
    },
    technical: {
      collected: [
        'Device model, OS, version',
        'No analytics, no crash reporting',
      ],
      stored: ['On the device only'],
      access: ['None'],
    },
  },
  thirdParties: [
    {
      name: 'Apple iCloud (CloudKit)',
      purpose: 'Sync across devices (opt-in)',
      dataShared: ['Subscription data (E2E encrypted)'],
      privacyUrl: 'https://www.apple.com/legal/privacy/',
      leavesDevice: true,
    },
  ],
  deletion: {
    methods: [
      'In the app: Settings → Delete all data',
      'Uninstalling the app deletes all local data',
    ],
    afterDeletion: 'All local data is deleted. CloudKit sync stops.',
    timeline: 'Immediate',
  },
  specificClaims: [
    'No servers of our own — zero data on Creapolis infrastructure',
    'No sign-up, no login, no password',
    'No analytics, no crash reporting',
    'CloudKit is end-to-end encrypted (Apple)',
    'Face ID protects access to the app',
    'Subscription data never leaves the device without your explicit consent',
  ],
  exclusions: [
    'No user account',
    'No Creapolis servers',
    'No analytics or tracking',
    'No third parties processing personal data (except opt-in iCloud sync)',
    'Data is never sold or shared with anyone',
  ],
  legalNote:
    "SG's privacy claims are verifiable from the source code. Formal compliance subject to legal review.",
};

export const privacyAppendicesEn: Record<string, PrivacyAppendix> = {
  solennix,
  pepinillo,
  peliculas,
  'subscription-guardian': subscriptionGuardian,
};
