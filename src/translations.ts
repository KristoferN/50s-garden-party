// ============================================
// TRANSLATIONS — Edit text here for both languages
// ============================================

export type Language = 'sv' | 'en';

export const translations = {
  sv: {
    heroEmoji: '🥂',
    headline: 'Save the date — 25.05.30',
    subheadline: 'Grattis på 50-årsdagen Stoffe',
    location: 'Bandhagen',

    // Countdown
    days: 'dagar',
    hours: 'timmar',
    minutes: 'minuter',
    seconds: 'sekunder',

    // Form
    formTitle: 'Föranmälan!',
    attendLabel: 'Jag kommer!',
    optionYes: 'Ja, ja, jaaa!',
    optionMaybe: 'Kanske',
    optionNo: 'Nej, tyvärr inte',

    numberOfPeople: 'Antal personer',
    myName: 'Mitt namn',
    ourNames: 'Våra namn',
    addGuest: 'Lägg till en gäst',
    removeGuest: 'Ta bort',
    greetingLabel: 'Förfirningsgrattis!',
    greetingPlaceholder: 'Skriv en hälsning till Stoffe...',

    sadMessage: 'Åh, så synd att du inte kan vara med på denna spektakulära fest.',
    sadEmoji: '😢',
    sadGreetingLabel: 'Skicka en förfirningsgrattis till Stoffe så ses vi en annan dag!',

    submit: 'Skicka',
    submitted: 'Tack!',
    submitting: 'Skickar...',

    email: 'E-post (valfritt)',
    emailPlaceholder: 'din@email.se',
  },
  en: {
    heroEmoji: '🥂',
    headline: 'Save the date — 25.05.30',
    subheadline: 'Happy 50th Anniversary, Stoffe',
    location: 'Bandhagen',

    // Countdown
    days: 'days',
    hours: 'hours',
    minutes: 'minutes',
    seconds: 'seconds',

    // Form
    formTitle: 'Pre sign up!',
    attendLabel: 'I will attend!',
    optionYes: 'Yes, yes, yeeees!',
    optionMaybe: 'Maybe',
    optionNo: 'No, unfortunately not',

    numberOfPeople: 'Number of people',
    myName: 'My name',
    ourNames: 'Our names',
    addGuest: 'Add a guest',
    removeGuest: 'Remove',
    greetingLabel: 'Pre-anniversary greeting!',
    greetingPlaceholder: 'Write a greeting to Stoffe...',

    sadMessage: "Oh, so sad you can't join us in this spectacular celebration.",
    sadEmoji: '😢',
    sadGreetingLabel: "Send a pre-anniversary greeting to Stoffe and we'll see you another day!",

    submit: 'Send',
    submitted: 'Thank you!',
    submitting: 'Sending...',

    email: 'Email (optional)',
    emailPlaceholder: 'your@email.com',
  },
} as const;
