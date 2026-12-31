:root { --mk: #7a0610; --mk-r: 24px; --mk-r-sm: 14px; --mk-panel: rgba(22, 5, 7, .55); }

/* solid fallback colour sits behind the animated canvas */
.Root__top-container { position: relative; isolation: isolate; background: transparent !important; }
body { background: #120304 !important; }
#mk-bg {
  position: fixed; inset: 0; z-index: -1; overflow: hidden; pointer-events: none;
  background: linear-gradient(color-mix(in srgb, var(--mk) 55%, black), color-mix(in srgb, var(--mk) 12%, black));
}
#mk-bg canvas { width: 100%; height: 100%; display: block; }

/* see-through panels */
.Root__nav-bar, .Root__main-view, .Root__right-sidebar, .Root__now-playing-bar {
  background: var(--mk-panel) !important;
  --background-base: transparent;
  --background-elevated-base: transparent;
  border-radius: var(--mk-r) !important;
  overflow: hidden;
}
.Root__globalNav { background: transparent !important; }
.Root__now-playing-bar { margin: 0 8px 8px; padding: 0 8px; }
.Root__nav-bar > *, .Root__right-sidebar aside, .Root__now-playing-bar > *,
.main-yourLibraryX-library, .main-yourLibraryX-libraryContainer, .main-nowPlayingView-section,
.main-view-container, .main-view-container__scroll-node, .main-nowPlayingBar-container,
.main-nowPlayingView-nowPlayingWidget, .main-buddyFeed-container {
  background-color: transparent !important;
}
/* no tinted bands or fades, so every area has the same shade */
.main-home-homeHeader, .main-entityHeader-backgroundColor, .main-entityHeader-overlay,
.main-actionBarBackground-background, .main-topBar-background, .main-topBar-overlay,
.under-main-view { display: none !important; }
.main-home-filterChipsSection, .main-home-content, .main-shelf-shelf, .main-entityHeader-container,
.Root__main-view section, .Root__main-view section > div {
  background: transparent !important;
}
.Root__main-view section::before, .Root__main-view section::after,
.Root__main-view section div::before, .Root__main-view section div::after,
.main-home-filterChipsSection::before, .main-home-filterChipsSection::after {
  background-image: none !important;
}
.Root__main-view section, .Root__main-view section * { -webkit-mask-image: none !important; mask-image: none !important; }

/* accent on the progress and volume bars */
.x-progressBar-fillColor { background-color: var(--spice-button) !important; }

/* lift the dark box behind minimise, maximise and close (Windows) */
body::after {
  content: ""; position: fixed; top: 0; right: 0; width: 135px; height: 64px;
  z-index: 999; pointer-events: none; backdrop-filter: brightness(var(--mk-bright, 2.1));
}

/* round everything */
button, input, .main-card-card, .main-shelf-shelf, [role="menu"], [role="dialog"],
.main-contextMenu-menu, .main-trackList-trackListRow, .main-shortcut-shortcut,
.main-home-shortcut, .main-nowPlayingView-section, .main-trackCreditsModal-container,
.encore-bright-accent-set, .main-topBar-background, .main-yourLibraryX-listItem [role="group"],
.tippy-box, .x-searchInput-searchInputInput {
  border-radius: var(--mk-r-sm) !important;
}
button[class*="Button"], button[aria-label], .x-searchInput-searchInputInput,
[class*="chip"], [class*="Chip"] { border-radius: 999px !important; }
img, video, .main-image-image, .main-cardImage-imageWrapper, .main-cardImage-image,
.main-coverSlotCollapsed-container, .cover-art { border-radius: var(--mk-r-sm) !important; }
.main-avatar-image, [class*="circular"], [class*="circular"] img { border-radius: 50% !important; }
.progress-bar, .x-progressBar-progressBarBg, .x-progressBar-sliderArea,
::-webkit-scrollbar-thumb, .os-scrollbar-handle { border-radius: 999px !important; }

/* Makima: slow breathing, sway and glow */
#mk-girl {
  position: absolute; bottom: -1vh; right: var(--mk-x, 24%); height: 78vh;
  opacity: var(--mk-o, .55); transform-origin: 50% 100%;
  border-radius: 0 !important;
  animation: mk-breathe 5s ease-in-out infinite, mk-glow 7s ease-in-out infinite;
}
@keyframes mk-breathe {
  0%, 100% { transform: scale(1) rotate(0deg); }
  50% { transform: scale(1.012, 1.022) rotate(.5deg); }
}
@keyframes mk-glow {
  0%, 100% { filter: drop-shadow(0 0 10px var(--mk)); }
  50% { filter: drop-shadow(0 0 32px var(--mk)); }
}

/* settings panel */
.mk-set label { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 10px 0; }
.mk-set input { accent-color: var(--mk); }
@media (prefers-reduced-motion: reduce) { #mk-girl { animation: none; } }

/* hover backgrounds fade in and out */
button, button *, a, [role="menuitem"], [role="menuitem"] *, [role="row"], [role="row"] *,
.main-card-card, .main-card-card *, .main-shortcut-shortcut, .main-home-shortcut,
.main-trackList-trackListRow, .main-yourLibraryX-listItem, .main-yourLibraryX-listItem *,
[class*="chip"], [class*="Chip"], [class*="cardContainer"], [class*="shortcut"] {
  transition-property: background-color, color, opacity, border-color, box-shadow, transform !important;
  transition-duration: .28s !important;
  transition-timing-function: ease !important;
}
button::before, button::after, [role="row"]::before, [role="row"]::after,
.main-card-card::before, .main-card-card::after { transition: background-color .28s ease, opacity .28s ease !important; }

/* click splash layer */
#mk-fx { position: fixed; inset: 0; z-index: 99999; pointer-events: none; }

/* two-tone playlist icons */
.mk-duotone .Root__nav-bar [aria-labelledby*=":playlist:"] img,
.mk-duotone .Root__nav-bar [aria-labelledby*=":collection"] img,
.mk-duotone .Root__nav-bar [role="row"]:has([aria-labelledby*=":playlist:"]) img,
.mk-duotone .main-shortcut-shortcut:has(a[href*="/playlist/"]) img,
.mk-duotone [class*="shortcut"]:has(a[href*="/playlist/"]) img,
.mk-duotone [class*="shortcut"]:has([aria-labelledby*=":playlist:"]) img,
.mk-duotone section[data-testid="playlist-page"] .main-entityHeader-container img { filter: url(#mk-duo); }

.mk-set h3 { margin: 18px 0 4px; color: var(--spice-button); }
.mk-set select { background: var(--spice-card); color: var(--spice-text); border: 0; padding: 6px 12px; border-radius: 12px; }

/* every picture in the library bar: playlists, artists, albums */
.mk-duotone .Root__nav-bar img { filter: url(#mk-duo); }

/* top bar buttons and search box follow the theme colour */
.Root__globalNav button, .Root__globalNav .x-searchInput-searchInputInput, .Root__globalNav [role="search"] input {
  background-color: color-mix(in srgb, var(--mk) 45%, #12090a) !important;
  color: var(--spice-button-active) !important;
}
.Root__globalNav button:hover, .Root__globalNav .x-searchInput-searchInputInput:hover {
  background-color: color-mix(in srgb, var(--mk) 75%, #12090a) !important;
}
.Root__globalNav svg { color: var(--spice-button-active); }
.mk-reset { display: block; width: 100%; margin-top: 18px; padding: 10px; border: 0; cursor: pointer;
  background: var(--spice-button); color: #1a0505; font-weight: 700; }

/* scrolled playlist: the stuck column header follows the theme colour instead of grey */
.main-trackList-trackListHeaderStuck, .main-trackList-trackListHeaderStuck::before,
.main-trackList-trackListHeaderStuck::after, .main-trackList-trackListHeaderStuck > * {
  background-color: color-mix(in srgb, var(--mk) 35%, #120506) !important;
  background-image: none !important;
}
/* no second play button and title stuck over the top bar */
.main-topBar-topbarContent:has([data-testid="play-button"]),
.main-topBar-topbarContent:has(.main-playButton-PlayButton) { display: none !important; }
