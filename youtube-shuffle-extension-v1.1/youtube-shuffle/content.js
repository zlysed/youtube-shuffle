(() => {
  "use strict";
  const api = globalThis.browser || globalThis.chrome;
  const KEY = "ytShuffleSettings";
  const DEFAULTS = {
    genres: ["Gaming", "Tech & Coding", "Music", "Comedy", "Science", "Documentary", "Vlogs", "Mystery"],
    hideSeen: false,
    seen: [],
    shuffleMode: "mixed",
    minFreshDays: 30
  };
  const GENRES = {
    "Gaming": ["gaming", "gameplay", "minecraft", "fortnite", "valorant", "gta", "ark", "steam", "playthrough", "speedrun", "mod"],
    "Tech & Coding": ["tech", "technology", "coding", "programming", "javascript", "python", "linux", "pc build", "hardware", "software", "ai", "artificial intelligence", "developer"],
    "Music": ["music", "song", "album", "beat", "remix", "live performance", "trap", "rap", "rock", "playlist", "producer"],
    "Comedy": ["funny", "comedy", "meme", "memes", "skit", "reaction", "fails", "try not to laugh"],
    "Science": ["science", "space", "physics", "biology", "experiment", "NASA", "universe", "engineering"],
    "Documentary": ["documentary", "history", "explained", "investigation", "deep dive", "story of", "case", "war"],
    "Vlogs": ["vlog", "day in my life", "irl", "travel", "challenge", "life update", "behind the scenes"],
    "Mystery": ["mystery", "true crime", "crime", "unsolved", "creepy", "dark web", "missing", "horror", "conspiracy"]
  };
  let settings = {...DEFAULTS};
  let cards = [];
  let panel = null;
  let toggleButton = null;
  let scanTimer = null;
  const cardCache = new WeakMap();

  const getStore = async () => {
    try {
      const data = await api.storage.local.get(KEY);
      return {...DEFAULTS, ...(data?.[KEY] || {})};
    } catch { return {...DEFAULTS}; }
  };
  const save = () => { try { api.storage.local.set({[KEY]: settings}); } catch {} };
  const home = () => location.pathname === "/" || location.pathname === "/feed/recommended";
  const getCards = () => [...document.querySelectorAll(
    "ytd-rich-item-renderer, ytd-video-renderer, ytd-grid-video-renderer, yt-lockup-view-model"
  )].filter(el => el.querySelector("a[href*='watch?v='], a[href*='/shorts/']") && !el.closest("#yt-shuffle-panel"));
  const info = el => {
    const link = el.querySelector("a[href*='watch?v='], a[href*='/shorts/']");
    const title = el.querySelector("#video-title, h3, .yt-lockup-metadata-view-model__title")?.textContent?.trim() || link?.getAttribute("title") || "";
    const channel = el.querySelector("#channel-name, ytd-channel-name, .yt-content-metadata-view-model__metadata-text")?.textContent?.trim() || "";
    const id = link?.href?.match(/(?:watch\?v=|shorts\/)([\w-]{6,})/)?.[1] || link?.href || title;
    const text = `${title} ${channel}`.toLowerCase();
    const matches = Object.entries(GENRES).filter(([genre, words]) => words.some(word => text.includes(word))).map(([genre]) => genre);
    return {el, id, title, channel, genres: matches};
  };
  const scan = () => {
    const elements = getCards();
    cards = elements.map(el => {
      let card = cardCache.get(el);
      if (!card) { card = info(el); cardCache.set(el, card); }
      return card;
    });
    if (settings.hideSeen) applySeen();
    updateCount();
  };
  const applySeen = () => cards.forEach(c => {
    c.el.classList.toggle("yt-shuffle-seen", settings.hideSeen && settings.seen.includes(c.id));
  });
  const active = () => cards.filter(c => !c.el.classList.contains("yt-shuffle-seen") &&
    !c.el.classList.contains("yt-shuffle-filtered") &&
    (settings.genres.length === 0 || c.genres.some(g => settings.genres.includes(g))));
  const shuffle = () => {
    scan();
    const container = cards[0]?.el.parentElement;
    if (!container) return;
    const chosen = active();
    if (!chosen.length) { toast("No videos match your selected genres. Try selecting more genres."); return; }
    // Shuffle only the currently loaded matching cards; YouTube still loads more as you scroll.
    for (let i = chosen.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [chosen[i], chosen[j]] = [chosen[j], chosen[i]];
    }
    chosen.forEach(c => container.appendChild(c.el));
    cards.filter(c => !chosen.includes(c)).forEach(c => container.appendChild(c.el));
    toast(`Shuffled ${chosen.length} matching videos`);
  };
  const filter = () => {
    scan();
    cards.forEach(c => {
      const genreMatch = settings.genres.length === 0 || c.genres.some(g => settings.genres.includes(g));
      const seen = settings.hideSeen && settings.seen.includes(c.id);
      c.el.classList.toggle("yt-shuffle-filtered", !genreMatch || seen);
    });
    updateCount();
  };
  const markVisibleSeen = () => {
    scan();
    const visible = cards.filter(c => !c.el.classList.contains("yt-shuffle-filtered") && !c.el.classList.contains("yt-shuffle-seen"));
    const ids = visible.map(c => c.id);
    settings.seen = [...new Set([...settings.seen, ...ids])].slice(-3000);
    save();
    applySeen();
    toast(`Saved ${ids.length} videos to your seen list`);
  };
  const clearSeen = () => { settings.seen = []; save(); scan(); toast("Watch/recommendation history cleared"); };
  const updateCount = () => {
    if (!panel) return;
    const count = active().length;
    const el = panel.querySelector(".ys-count");
    if (el) el.textContent = `${count} matching loaded videos`;
  };
  const toast = msg => {
    let t = document.querySelector(".yt-shuffle-toast");
    if (!t) { t = document.createElement("div"); t.className = "yt-shuffle-toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._timer); t._timer = setTimeout(() => t.classList.remove("show"), 2600);
  };
  const buildPanel = () => {
    if (panel) panel.remove();
    panel = document.createElement("section");
    panel.id = "yt-shuffle-panel";
    panel.hidden = true;
    panel.innerHTML = `
      <div class="ys-head"><div><strong>Shuffle feed</strong><span>Find something new</span></div><button class="ys-close" aria-label="Close">×</button></div>
      <div class="ys-genres"><div class="ys-label">CHOOSE GENRES</div><div class="ys-chips"></div></div>
      <div class="ys-controls"><label class="ys-check"><input type="checkbox" class="ys-hide-seen"> Hide marked videos</label><button class="ys-btn ys-filter">Apply</button></div>
      <div class="ys-actions"><button class="ys-btn ys-shuffle">↻ Shuffle feed</button><button class="ys-btn ys-mark">Mark loaded as seen</button></div>
      <div class="ys-count"></div><div class="ys-note">Genre guesses use titles/channel names. Shuffle uses loaded videos; scroll to load more.</div>`;
    const chips = panel.querySelector(".ys-chips");
    Object.keys(GENRES).forEach(genre => {
      const b = document.createElement("button");
      b.className = "ys-chip" + (settings.genres.includes(genre) ? " selected" : "");
      b.textContent = genre; b.dataset.genre = genre;
      b.addEventListener("click", () => {
        if (settings.genres.includes(genre)) settings.genres = settings.genres.filter(g => g !== genre);
        else settings.genres.push(genre);
        b.classList.toggle("selected", settings.genres.includes(genre));
        save(); updateCount();
      });
      chips.appendChild(b);
    });
    panel.querySelector(".ys-hide-seen").checked = settings.hideSeen;
    panel.querySelector(".ys-hide-seen").addEventListener("change", e => { settings.hideSeen = e.target.checked; save(); filter(); });
    panel.querySelector(".ys-filter").addEventListener("click", filter);
    panel.querySelector(".ys-shuffle").addEventListener("click", shuffle);
    panel.querySelector(".ys-mark").addEventListener("click", markVisibleSeen);
    panel.querySelector(".ys-close").addEventListener("click", () => { panel.hidden = true; toggleButton?.classList.remove("active"); });
    document.body.appendChild(panel);
    updateCount();
  };
  const inject = () => {
    if (!home()) {
      panel?.remove(); panel = null; toggleButton?.remove(); toggleButton = null;
      return;
    }
    const start = document.querySelector("#start, ytd-masthead #start, #masthead #start");
    if (start && !toggleButton) {
      toggleButton = document.createElement("button");
      toggleButton.id = "yt-shuffle-toggle";
      toggleButton.title = "YouTube Shuffle";
      toggleButton.setAttribute("aria-label", "Open YouTube Shuffle");
      toggleButton.innerHTML = '<span class="ys-icon">⤨</span><span class="ys-toggle-label">Shuffle</span>';
      toggleButton.addEventListener("click", () => {
        if (!panel) buildPanel();
        panel.hidden = !panel.hidden;
        toggleButton.classList.toggle("active", !panel.hidden);
        if (!panel.hidden) scan();
      });
      start.appendChild(toggleButton);
    }
    if (!panel) buildPanel();
    scan();
  };
  const start = async () => {
    settings = await getStore();
    inject();
    const observer = new MutationObserver(mutations => {
      // Ignore text/attribute updates and our own panel; react only when nodes are added.
      const relevant = mutations.some(m => [...m.addedNodes].some(n =>
        n.nodeType === 1 && !n.closest?.("#yt-shuffle-panel") &&
        (n.matches?.("ytd-rich-item-renderer,ytd-video-renderer,ytd-grid-video-renderer,yt-lockup-view-model") ||
         n.querySelector?.("ytd-rich-item-renderer,ytd-video-renderer,ytd-grid-video-renderer,yt-lockup-view-model"))));
      if (!relevant && !home()) {
        clearTimeout(scanTimer); scanTimer = setTimeout(inject, 350);
      } else if (relevant && home()) {
        clearTimeout(scanTimer); scanTimer = setTimeout(scan, 700);
      }
    });
    observer.observe(document.documentElement, {childList:true, subtree:true});
    window.addEventListener("yt-navigate-finish", inject);
    window.addEventListener("popstate", inject);
  };
  start();
})();