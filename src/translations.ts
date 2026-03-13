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

    // Form
    formTitle: 'Ska vi räkna med dig?',
    attendLabel: 'Jag kommer!',
    optionYes: 'Ja, ja, jaaaaaaaaa!',
    optionMaybe: 'Kanske',
    optionNo: 'Nej, tyvärr inte',

    numberOfPeople: 'Antal personer',
    myName: 'Mitt namn',
    ourNames: 'Våra namn',
    addGuest: 'Lägg till en gäst',
    removeGuest: 'Ta bort',
    greetingLabel: 'Förskotts-födelsedagshälsning!',
    greetingPlaceholder: 'Skriv en födelsedagshälsning eller något annat du vill dela med dig av till Stoffe!',

    sadMessage: 'Åh, så synd att du inte kan vara med på denna spektakulösa födelsedagsfest.',
    sadEmoji: '😢',
    sadGreetingLabel: 'Skriv en födelsedagshälsning eller något annat du vill dela med dig av till Stoffe och så ses vi en annan dag (eller om du ändrar dig)!',

    headingYes: 'Jaaaaaaa, vad kul att du kommer! 🎉',
    introYes: 'Fyll i dina gästers namn så vi kan planera bubbel och annat som behövs!',
    headingMaybe: 'Ett kanske är ju nästan ett halvt ja.',
    introMaybe: 'Fyll i ditt namn så skickar vi mer info och en påminnelse lite längre fram.',
    headingNo: 'Säg inte nej, säg kanske kanske kanske...',
    introNoLine1: 'Vad tråkigt att du inte kan vara med på detta spektakulära firande.',
    introNoLine2Before: 'Men det är inte försent att ändra dig, du borde kryssa ',
    introNoLine2After: ' istället?',

    thankYouHeadingYes: 'Härliga tider! 🥂',
    thankYouHeadingMaybe: 'Vi håller tummarna! 🤗',
    thankYouHeadingNo: 'Tack för ditt svar! 🙏',
    thankYouHeadingUpdated: 'TADA! 🤗',
    moreGuestsPrompt: 'Fler festsugna?',

    submit: 'Skicka',
    submitEdit: 'Spara ändringar',
    submitted: 'Tack!',
    submitting: 'Skickar...',
    submitError: 'Något gick fel när vi sparade. Försök igen.',
    submitErrorNoRowsUpdated: 'Ingen rad kunde uppdateras. Kontrollera att redigeringslänken är korrekt.',
    loadingEdit: 'Laddar din anmälan...',
    editingExisting: 'Du redigerar din anmälan. Spara för att uppdatera.',

    // Thank you state (shown after submission)
    thankYouTitle: 'Tack!',
    thankYouInfoYes: 'Ditt svar har mottagits och vi ser fram emot att fira med dig. Ytterligare info om kvällens innehåll kommer lite längre fram.',
    thankYouInfoMaybe: 'Vi håller tummarna för att du kan komma och skicka mer info om festligheterna och lite längre fram. Vi kanske ses ändå?',
    thankYouInfoNo: 'Om du ändå ändrar dig är du välkommen att skicka in en ny anmälan. 🤗',
    thankYouSubmitAnother: 'Skicka in en anmälan till',
    thankYouUpdated: 'Din anmälan har blivit uppdaterad.',
    thankYouClose: 'Stäng',
    thankYouEditLinkIntro: 'Du kan ändra ditt svar senare via',
    thankYouEditLink: 'denna länk',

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

    headingYes: "Yeees, so glad you're coming! 🎉",
    introYes: 'Fill in your guests’ names and we’ll send more info when there’s more to tell!',
    headingMaybe: 'A maybe is almost a half yes.',
    introMaybe: 'Fill in your name and we’ll send more info when there’s more to tell.',
    headingNo: "Don't say no, say maybe maybe maybe...",
    introNoLine1: "So sorry you can't join this spectacular celebration.",
    introNoLine2Before: "It's not too late to change your mind — maybe tick ",
    introNoLine2After: ' instead?',

    thankYouHeadingYes: 'Lovely! 🥂',
    thankYouHeadingMaybe: 'Fingers crossed! 🤗',
    thankYouHeadingNo: 'Thanks for your reply! 🙏',
    thankYouHeadingUpdated: 'TADA! 🤗',
    moreGuestsPrompt: 'More party people?',

    submit: 'Send',
    submitEdit: 'Save changes',
    submitted: 'Thank you!',
    submitting: 'Sending...',
    submitError: 'Something went wrong saving your response. Please try again.',
    submitErrorNoRowsUpdated: 'No row could be updated. Check that the edit link is correct.',
    loadingEdit: 'Loading your response...',
    editingExisting: "You're editing your response. Save to update.",

    // Thank you state (shown after submission)
    thankYouTitle: 'Thank you!',
    thankYouInfoYes: "We've received your response and look forward to celebrating with you. More details about time, place and what to expect will follow.",
    thankYouInfoMaybe: "Fingers crossed you can make it — we'll send more info about the festivities. Maybe we'll see you there?",
    thankYouInfoNo: "If you change your mind, you're welcome to submit another response. 🤗",
    thankYouSubmitAnother: 'Submit another response',
    thankYouUpdated: 'Your response has been updated.',
    thankYouClose: 'Close',
    thankYouEditLinkIntro: 'You can change your response later via',
    thankYouEditLink: 'this link',

    email: 'Email',
    emailPlaceholder: 'your@email.com',
  },
} as const;
