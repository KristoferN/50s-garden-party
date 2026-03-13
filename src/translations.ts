// ============================================
// TRANSLATIONS — Edit text here for both languages
// ============================================

export type Language = 'sv' | 'en';

export const translations = {
  sv: {
    heroEmoji: '🥂',
    headline: 'Dags att fira',
    subheadline: 'Kom och gratulera Stoffe fyllda 50 år!',
    location: 'I Trädgården, Bandhagen',

    // Countdown
    days: 'dagar',
    hours: 'timmar',
    minutes: 'minuter',
    seconds: 'sekunder',

    // Form (shared)
    formTitle: 'Ska vi räkna med dig?',
    attendLabel: 'Jag kommer!',
    numberOfPeople: 'Antal personer',
    myName: 'Mitt namn',
    ourNames: 'Våra namn',
    addGuest: 'Lägg till en gäst',
    removeGuest: 'Ta bort',
    greetingLabel: 'Förskotts-födelsedagshälsning!',
    greetingPlaceholder: 'Skriv en födelsedagshälsning eller något annat du vill dela med dig av till Stoffe!',
    email: 'E-post',
    emailPlaceholder: 'din@email.se',

    // --- Yes ---
    optionYes: 'Ja, ja, jaaaaaaaaa!',
    headingYes: 'Jaaaaaaa, vad kul att du kommer! 🎉',
    introYes: 'Fyll i dina gästers namn så vi kan planera bubbel och annat som behövs!',
    thankYouHeadingYes: 'Härliga tider! 🥂',
    thankYouInfoYes: 'Ditt svar har mottagits och vi ser fram emot att fira med dig. Ytterligare info om kvällens innehåll kommer lite längre fram.',

    // --- Maybe ---
    optionMaybe: 'Kanske',
    headingMaybe: 'Ett kanske är ju nästan ett halvt ja.',
    introMaybe: 'Fyll i ditt namn så skickar vi mer info och en påminnelse lite längre fram.',
    thankYouHeadingMaybe: 'Vi håller tummarna! 🤗',
    thankYouInfoMaybe: 'Hoppas att du ändå kan komma, vi skickar mer info om festligheterna och lite längre fram. Vi kanske ses ändå?',

    // --- No ---
    optionNo: 'Nej, tyvärr inte',
    headingNo: 'Säg inte nej, säg kanske kanske kanske...',
    introNoLine1: 'Vad tråkigt att du inte kan vara med på detta spektakulära firande.',
    introNoLine2Before: 'Men det är inte försent att ångra dig! Du skulle kunna kryssa ',
    introNoLine2After: ' istället?',
    sadMessage: 'Åh, så synd att du inte kan vara med på denna spektakulösa födelsedagsfest.',
    sadEmoji: '😢',
    sadGreetingLabel: 'Skriv en födelsedagshälsning eller något annat du vill dela med dig av till Stoffe och så ses vi en annan dag (eller om du ändrar dig)!',
    thankYouHeadingNo: 'Tack för ditt svar! 🙏',
    thankYouInfoNo: 'Om du ångrar dig så är det bara att komma tillbaka. 🤗',

    // Thank you (common)
    thankYouTitle: 'Tack!',
    thankYouHeadingUpdated: 'TADA! 🤗',
    thankYouUpdated: 'Din anmälan har blivit uppdaterad.',
    moreGuestsPrompt: 'Fler festsugna?',
    thankYouSubmitAnother: 'Skicka in en anmälan till',
    thankYouClose: 'Stäng',
    thankYouEditLinkIntro: 'Du kan ändra ditt svar senare via',
    thankYouEditLink: 'denna länk',

    // Submit / errors / edit
    submit: 'Skicka',
    submitEdit: 'Spara ändringar',
    submitted: 'Tack!',
    submitting: 'Skickar...',
    submitError: 'Något gick fel när vi sparade. Försök igen.',
    submitErrorNoRowsUpdated: 'Ingen rad kunde uppdateras. Kontrollera att redigeringslänken är korrekt.',
    loadingEdit: 'Laddar din anmälan...',
    editingExisting: 'Du redigerar din anmälan. Spara för att uppdatera.',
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

    // Form (shared)
    formTitle: 'Pre sign up!',
    attendLabel: 'I will attend!',
    numberOfPeople: 'Number of people',
    myName: 'My name',
    ourNames: 'Our names',
    addGuest: 'Add a guest',
    removeGuest: 'Remove',
    greetingLabel: 'Pre-anniversary greeting!',
    greetingPlaceholder: 'Write a greeting to Stoffe...',
    email: 'Email',
    emailPlaceholder: 'your@email.com',

    // --- Yes ---
    optionYes: 'Yes, yes, yeeees!',
    headingYes: "Yeees, so glad you're coming! 🎉",
    introYes: "Fill in your guests' names and we'll send more info when there's more to tell!",
    thankYouHeadingYes: 'Lovely! 🥂',
    thankYouInfoYes: "We've received your response and look forward to celebrating with you. More details about time, place and what to expect will follow.",

    // --- Maybe ---
    optionMaybe: 'Maybe',
    headingMaybe: 'A maybe is almost a half yes.',
    introMaybe: "Fill in your name and we'll send more info when there's more to tell.",
    thankYouHeadingMaybe: 'Fingers crossed! 🤗',
    thankYouInfoMaybe: "Fingers crossed you can make it — we'll send more info about the festivities. Maybe we'll see you there?",

    // --- No ---
    optionNo: 'No, unfortunately not',
    headingNo: "Don't say no, say maybe maybe maybe...",
    introNoLine1: "So sorry you can't join this spectacular celebration.",
    introNoLine2Before: "It's not too late to change your mind — maybe tick ",
    introNoLine2After: ' instead?',
    sadMessage: "Oh, so sad you can't join us in this spectacular celebration.",
    sadEmoji: '😢',
    sadGreetingLabel: "Send a pre-anniversary greeting to Stoffe and we'll see you another day!",

    thankYouHeadingNo: 'Thanks for your reply! 🙏',
    thankYouInfoNo: "If you change your mind, you're welcome to submit another response. 🤗",

    // Thank you (common)
    thankYouTitle: 'Thank you!',
    thankYouHeadingUpdated: 'TADA! 🤗',
    thankYouUpdated: 'Your response has been updated.',
    moreGuestsPrompt: 'More party people?',
    thankYouSubmitAnother: 'Submit another response',
    thankYouClose: 'Close',
    thankYouEditLinkIntro: 'You can change your response later via',
    thankYouEditLink: 'this link',

    // Submit / errors / edit

    submit: 'Send',
    submitEdit: 'Save changes',
    submitted: 'Thank you!',
    submitting: 'Sending...',
    submitError: 'Something went wrong saving your response. Please try again.',
    submitErrorNoRowsUpdated: 'No row could be updated. Check that the edit link is correct.',
    loadingEdit: 'Loading your response...',
    editingExisting: "You're editing your response. Save to update.",
  },
} as const;
