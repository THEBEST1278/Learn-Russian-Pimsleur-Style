// What each word the voices say means on its own, for the word card (tap a word in the follow-along text).
// Keys are the words as the voices say them, with their stress marks (app/lang.js: wordKey). en: meaning(s);
// match: English words that translate it in the course's sentences (used to light the matching English
// word); note: usage tips. Keep it in step with the course: tools/check_course.js lists any word without
// a meaning.
window.LEXICON = (() => {
const L = (en, match, note) => (note ? { en, match, note } : { en, match });
return {
};
})();
