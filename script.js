import { createSession, counts, move, rate, shuffle, reviewMissed } from "./js/study.js";
import { loadData, saveData, uid } from "./js/storage.js";

const $ = id => document.getElementById(id);
const data = loadData();
let editorMode = null;
let editingId = null;
let managed = false;

function currentDeck() { return data.decks.find(deck => deck.id === data.selected); }
function currentSession() {
  const deck = currentDeck();
  if (!deck) return createSession([]);
  let session = data.sessions[deck.id];
  const ids = new Set(deck.cards.map(card => card.id));
  if (!session || !Array.isArray(session.order) || session.order.some(id => !ids.has(id))) {
    session = data.sessions[deck.id] = createSession(deck.cards);
  }
  return session;
}
function notify(text) { $("status").textContent = text; }
function persist() {
  if (!saveData(data)) notify("Browser storage is unavailable. Changes will not survive a reload.");
}
function resetSession(deck = currentDeck()) {
  if (deck) data.sessions[deck.id] = createSession(deck.cards);
}
function button(label, className, action) {
  const el = document.createElement("button");
  el.type = "button";
  el.className = "button " + className;
  el.textContent = label;
  el.addEventListener("click", action);
  return el;
}
function text(tag, content, className) {
  const el = document.createElement(tag);
  el.textContent = content;
  if (className) el.className = className;
  return el;
}
function renderDecks() {
  $("decks").replaceChildren();
  data.decks.forEach(deck => {
    const el = button("", "deck", () => {
      data.selected = deck.id; managed = false; render(); persist();
    });
    el.className = "deck";
    el.setAttribute("aria-pressed", String(deck.id === data.selected));
    el.append(text("span", deck.name.slice(0,1).toUpperCase(), "deck-letter"));
    const info = document.createElement("span");
    info.className = "deck-text";
    info.append(text("span",deck.name,"deck-name"), text("span",deck.cards.length + " cards","deck-count"));
    el.append(info);
    $("decks").append(el);
  });
}
function renderLibrary(deck) {
  $("library").hidden = !managed || !deck;
  $("manage").textContent = managed ? "Hide cards" : "Manage cards";
  $("card-list").replaceChildren();
  if (!deck || !managed) return;
  if (!deck.cards.length) $("card-list").append(text("p","No cards yet.","muted"));
  deck.cards.forEach(card => {
    const row = document.createElement("div"); row.className = "card-row";
    const content = document.createElement("div");
    content.append(text("strong",card.question),text("p",card.answer));
    const actions = document.createElement("div"); actions.className = "actions";
    actions.append(button("Edit","subtle",()=>openEditor("edit",card)),
      button("Delete","danger",()=>{
        if (!confirm("Delete this flashcard?")) return;
        deck.cards = deck.cards.filter(c=>c.id!==card.id);
        resetSession(deck); render(); persist(); notify("Card deleted. Session restarted.");
      }));
    row.append(content,actions); $("card-list").append(row);
  });
}
function render() {
  if (!currentDeck() && data.decks.length) data.selected = data.decks[0].id;
  const deck = currentDeck();
  const session = currentSession();
  const stats = counts(session);
  renderDecks();
  $("deck-title").textContent = deck?.name || "Your study space";
  $("deck-meta").textContent = deck ? deck.cards.length + " flashcards" : "Create a deck to begin.";
  $("add-card").disabled = !deck;
  $("manage").disabled = !deck;
  $("study").hidden = !deck || !session.order.length || session.complete;
  $("summary").hidden = !deck || !session.complete;
  $("empty").hidden = Boolean(deck && session.order.length);
  $("empty-add").textContent = deck ? "Add first card" : "Create deck";
  $("known-count").textContent = stats.known;
  $("missed-count").textContent = stats.missed;
  $("remaining-count").textContent = stats.remaining;
  if (deck && session.order.length && !session.complete) {
    const card = deck.cards.find(c => c.id === session.order[session.index]);
    if (!card) { resetSession(deck); return render(); }
    const percentage = Math.round((session.order.length - stats.remaining) / session.order.length * 100);
    $("progress-label").textContent = "Card " + (session.index + 1) + " of " + session.order.length;
    $("progress-fill").style.width = percentage + "%";
    $("progress").setAttribute("aria-valuenow", percentage);
    $("card-side").textContent = session.flipped ? "ANSWER" : "QUESTION";
    $("card-text").textContent = session.flipped ? card.answer : card.question;
    $("flashcard").dataset.side = session.flipped ? "answer" : "question";
    $("flashcard").setAttribute("aria-label", session.flipped ? "Show question" : "Show answer");
    $("flip").textContent = session.flipped ? "Show question" : "Reveal answer";
    $("flip-hint").textContent = session.flipped ? "Click to show question (Space)" : "Click to reveal answer (Space)";
    $("answer-controls").hidden = !session.flipped;
    $("prev").disabled = session.index === 0;
    $("next").disabled = session.index === session.order.length - 1;
  }
  if (session.complete) {
    $("summary-text").textContent = "You knew " + stats.known + " of " + session.order.length + " cards. " + stats.missed + " to review.";
    $("review").disabled = stats.missed === 0;
  }
  renderLibrary(deck);
}
function updateSession(action) {
  if (!currentDeck()) return;
  const session = currentSession();
  action(session); render(); persist();
}
function flip() { updateSession(session => { if (session.order.length && !session.complete) session.flipped = !session.flipped; }); }
function applyTheme() {
  document.body.classList.toggle("light",data.theme === "light");
  $("theme").textContent = data.theme === "light" ? "Dark mode" : "Light mode";
}
$("theme").addEventListener("click",()=>{data.theme=data.theme==="light"?"dark":"light";applyTheme();persist();});
$("flashcard").addEventListener("click",flip);
$("flip").addEventListener("click",flip);
$("prev").addEventListener("click",()=>updateSession(s=>move(s,-1)));
$("next").addEventListener("click",()=>updateSession(s=>move(s,1)));
$("shuffle").addEventListener("click",()=>updateSession(shuffle));
$("know").addEventListener("click",()=>updateSession(s=>rate(s,"known")));
$("again").addEventListener("click",()=>updateSession(s=>rate(s,"again")));
$("restart").addEventListener("click",()=>{resetSession();render();persist();});
$("review").addEventListener("click",()=>{
  const deck=currentDeck(); if(!deck)return;
  data.sessions[deck.id]=reviewMissed(currentSession(),deck.cards);render();persist();
});
$("manage").addEventListener("click",()=>{managed=!managed;render();});
$("delete-deck").addEventListener("click",()=>{
  const deck=currentDeck();
  if (!deck || !confirm("Delete the entire deck and its cards?")) return;
  data.decks=data.decks.filter(d=>d.id!==deck.id);
  delete data.sessions[deck.id]; data.selected=null;managed=false;render();persist();notify("Deck deleted.");
});

function openEditor(mode,card) {
  editorMode=mode; editingId=card?.id || null;
  $("editor-title").textContent=mode==="deck"?"Create a deck":mode==="edit"?"Edit flashcard":"Add a flashcard";
  $("deck-fields").hidden=mode!=="deck";
  $("card-fields").hidden=mode==="deck";
  $("deck-name").required=mode==="deck";
  $("question").required=mode!=="deck";
  $("answer").required=mode!=="deck";
  $("deck-name").value="";
  $("question").value=card?.question || "";
  $("answer").value=card?.answer || "";
  $("editor").showModal();
  $(mode==="deck"?"deck-name":"question").focus();
}
$("new-deck").addEventListener("click",()=>openEditor("deck"));
$("add-card").addEventListener("click",()=>openEditor("add"));
$("empty-add").addEventListener("click",()=>openEditor(currentDeck()?"add":"deck"));
$("cancel").addEventListener("click",()=>$("editor").close());
$("close-editor").addEventListener("click",()=>$("editor").close());
$("editor-form").addEventListener("submit",event=>{
  event.preventDefault();
  if (editorMode==="deck") {
    const name=$("deck-name").value.trim();
    if (!name) { $("deck-name").setCustomValidity("Enter a deck name."); $("deck-name").reportValidity(); return; }
    const deck={id:uid(),name,cards:[]}; data.decks.push(deck);data.selected=deck.id;managed=false;
    resetSession(deck);
  } else {
    const question=$("question").value.trim(), answer=$("answer").value.trim();
    for (const [id,value] of [["question",question],["answer",answer]]) {
      if (!value) { $(id).setCustomValidity("Please enter text."); $(id).reportValidity(); return; }
    }
    const deck=currentDeck();if(!deck)return;
    if(editorMode==="edit"){
      const card=deck.cards.find(c=>c.id===editingId);if(!card)return;
      card.question=question;card.answer=answer;
    } else deck.cards.push({id:uid(),question,answer});
    resetSession(deck);
  }
  $("editor").close();render();persist();notify("Saved. Study session restarted.");
});
["deck-name","question","answer"].forEach(id=>$(id).addEventListener("input",()=>$(id).setCustomValidity("")));
document.addEventListener("keydown",event=>{
  if ($("editor").open || $("study").hidden || ["INPUT","TEXTAREA","BUTTON","SELECT","A"].includes(document.activeElement?.tagName)) return;
  if (event.code==="Space") {event.preventDefault();flip();}
  if(event.key==="ArrowLeft")updateSession(s=>move(s,-1));
  if(event.key==="ArrowRight")updateSession(s=>move(s,1));
});

applyTheme();render();persist();
