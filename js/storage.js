// Keep storage access in one place. Nothing is sent to a server.
const KEY = "recall-study-v1";
export function uid() {
  return globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
}
const makeDeck = (name, pairs) => ({ id: uid(), name, cards: pairs.map(([question, answer]) => ({id:uid(), question, answer})) });
export function starterData() {
  return {
    decks: [
      makeDeck("JavaScript", [
        ["What is the DOM?", "The Document Object Model: a tree of objects representing the HTML document."],
        ["What does filter() return?", "A new array containing the elements that satisfy a condition."],
        ["What is the difference between let and const?", "let can be reassigned; const cannot be reassigned after initialization."],
        ["What does an event listener do?", "Runs a function when a specified event occurs."],
        ["What does localStorage do?", "Stores string key–value pairs in the browser across page reloads."],
        ["What is an API?", "An interface that allows applications to communicate using defined rules."]
      ]),
      makeDeck("Discrete Structures", [
        ["What is a proposition?", "A declarative statement that is either true or false."],
        ["When is p ∧ q true?", "Only when both p and q are true."],
        ["When is p → q false?", "Only when p is true and q is false."],
        ["What is the power set?", "The set of all subsets of a set, including the empty set and the set itself."]
      ]),
      makeDeck("Computer Engineering", [
        ["What does CPU stand for?", "Central Processing Unit."],
        ["What is an embedded system?", "A computing system designed to perform a dedicated function within a larger device."],
        ["What is a sensor?", "A device that detects or measures a physical quantity and produces a usable signal."]
      ])
    ],
    selected: null, sessions: {}, theme:"dark"
  };
}
export function loadData() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (Array.isArray(data.decks) && data.sessions && typeof data.sessions === "object") return data;
    }
  } catch { /* Storage may be disabled or corrupted. */ }
  return starterData();
}
export function saveData(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)); return true; }
  catch { return false; }
}
