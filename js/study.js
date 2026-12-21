// Pure functions: the study rules, independent of the webpage.
export function createSession(cards) {
  return { order: cards.map(card => card.id), index: 0, ratings: {}, flipped: false, complete: false };
}
export function counts(session) {
  const ratings = session.order.map(id => session.ratings[id]);
  return {
    known: ratings.filter(r => r === "known").length,
    missed: ratings.filter(r => r === "again").length,
    remaining: ratings.filter(r => !r).length
  };
}
export function move(session, delta) {
  session.index = Math.max(0, Math.min(session.order.length - 1, session.index + delta));
  session.flipped = false;
}
export function rate(session, rating) {
  if (!session.order.length || !session.flipped || session.complete || !["known","again"].includes(rating)) return;
  session.ratings[session.order[session.index]] = rating;
  const next = session.order.findIndex((id, i) => i > session.index && !session.ratings[id]);
  const remaining = session.order.findIndex(id => !session.ratings[id]);
  if (remaining === -1) session.complete = true;
  else session.index = next === -1 ? remaining : next;
  session.flipped = false;
}
export function shuffle(session) {
  // Fisher–Yates: uniformly shuffle the cards.
  for (let i = session.order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [session.order[i], session.order[j]] = [session.order[j], session.order[i]];
  }
  session.index = 0;
  session.flipped = false;
}
export function reviewMissed(session, cards) {
  return createSession(cards.filter(card => session.ratings[card.id] === "again"));
}
