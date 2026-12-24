// The game on our own website. Everything that depends on where the game runs is behind window.PORTAL; the game itself (ui.js, game.js) is the same everywhere.
// tools/build_web.py puts this file into the build as portal.js. A new place (Playgama, CrazyGames) needs only a new file with the same names: see .agents/skills/game-web-nhieu-cong.
//   own       our own site: links to the store and the privacy page, home screen, offline copy, back button, Esc
//   ready     resolves when the saved game is there; nothing of the game may load before
//   box       get(key), set(key, text or null), keys(): what the player owns. flush() writes at once
//   language  language chosen by the place, or null for that of the browser        touch   fingers, not a mouse
//   sound, held   the place allows sound; the place has stopped the game. It calls change() when one of them turns
//   restored()   called by the place when the saved game arrives after the start: box now holds it, show it. Until then nothing may be written over it
//   videos, canVideo(), video(name, {open, end})   rewarded video: end(true) only after the whole video
//   rest(name)   a pause between two levels where the place may show an ad; resolves when the game may go on        breaks   rest() may bring an ad
//   straight   a new player starts in level 1 instead of the first screen
//   say(message, data), note(event, data), progress(0..1)   news for the place: start and end of a level, loading
window.PORTAL = (() => { 'use strict';
  // Private windows may forbid storage: then the memory of the page has to do.
  const PRE = 'rcg_', memory = new Map(); try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(PRE)) memory.set(k.slice(PRE.length), localStorage.getItem(k)); } } catch { /* go on without */ }
  const box = {get: k => memory.get(k) ?? null, keys: () => [...memory.keys()], set: (k, v) => { v == null ? memory.delete(k) : memory.set(k, v); try { v == null ? localStorage.removeItem(PRE + k) : localStorage.setItem(PRE + k, v); } catch { /* full or forbidden */ } }};
  // ADS (data.js): 'own' shows clips of our other games in every ad place, so that the owner can try them all, until there are real ads (skill admob-adsense-monetization, templates/web/quang-cao-thu). It sends nothing.
  const mine = ADS === 'own'; let kit = null;
  const house = () => kit ??= window.QuangCaoThu?.({self: 'rope-cut-garden', lang: () => document.documentElement.lang, sound: () => me.sound, hold: on => { me.held = on; me.change(); }}) ?? null;
  const me = {own: true, ready: Promise.resolve(), query: new URLSearchParams(location.search), box, flush() {}, language: null, touch: matchMedia('(pointer:coarse)').matches, sound: true, held: false, change() {}, restored() {}, videos: mine, canVideo: () => mine, async video(name, {open, end}) { const film = house()?.reward(); if (!film) return end(false); if (kit.open) open?.(); end(await film === true); }, rest: async () => { if (mine) await house()?.inter(); }, breaks: mine, straight: false, playing: false, say() {}, note() {}, progress() {}};
  return me;
})();
