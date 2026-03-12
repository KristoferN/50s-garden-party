// ============================================
// TRANSLATIONS — Edit text here for both languages
// ============================================

export type Language = 'sv' | 'en';

export const translations = {
  sv: {
    heroEmoji: '🥂',
    headline: 'Save the date: <span style="white-space: nowrap;">30/5-26</span>',
    subheadline: 'Vi gratulerar Stoffe fyllda 50 år!',
    location: 'Baksidan av Bandhagen',

    // Countdown
    days: 'dagar',
    hours: 'timmar',
    minutes: 'minuter',
    seconds: 'sekunder',

    // Form
    formTitle: 'Föranmälan!',
    attendLabel: 'Jag kommer!',
    optionYes: 'Ja, ja, jaaaaaaaaa!',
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
    sadGreetingLabel: 'Men skicka gärna ett förfirnings-grattis till Stoffe och så ses vi en annan dag!',

    submit: 'Skicka',
    submitted: 'Tack!',
    submitting: 'Skickar...',

    email: 'E-post',
    emailPlaceholder: 'din@email.se',
  },
  en: {
    heroEmoji: '🥂',
    headline: 'Save the date — 30/5-26',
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

    email: 'Email',
    emailPlaceholder: 'your@email.com',
  },
} as const;
