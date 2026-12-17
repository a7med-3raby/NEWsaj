/* SAJ — Your Knowledge Space | Refined Editorial Design System */

:root {
  --bg: #f7f7f5;
  --surface: #ffffff;
  --surface-subtle: #f1f1ed;
  --ink: #111827;
  --ink-secondary: #4b5563;
  --ink-muted: #6b7280;
  --border: #e5e5e0;
  --border-strong: #d1d5db;

  --accent: #0f172a;
  --accent-hover: #1e293b;
  --accent-ink: #ffffff;

  --mh: #0f766e;
  --mh-soft: #f0fdfa;
  --mh-border: #ccfbf1;

  --phil: #1d4ed8;
  --phil-soft: #eff6ff;
  --phil-border: #dbeafe;

  --warn: #b45309;
  --warn-soft: #fffbeb;
  --warn-border: #fde68a;

  --ok: #15803d;
  --ok-soft: #f0fdf4;
  --ok-border: #bbf7d0;

  --err: #b91c1c;
  --err-soft: #fef2f2;
  --err-border: #fecaca;

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --shadow-xs: 0 1px 2px rgba(17, 24, 39, 0.04);
  --shadow-sm: 0 2px 8px rgba(17, 24, 39, 0.05);

  --font-ar: "IBM Plex Sans Arabic", system-ui, -apple-system, sans-serif;
  --font-latin: "Plus Jakarta Sans", "IBM Plex Sans Arabic", system-ui, sans-serif;
}

.dark {
  --bg: #0e1116;
  --surface: #161b22;
  --surface-subtle: #1c222b;
  --ink: #f3f4f6;
  --ink-secondary: #c9d1d9;
  --ink-muted: #8b949e;
  --border: #262c36;
  --border-strong: #374151;

  --accent: #f3f4f6;
  --accent-hover: #ffffff;
  --accent-ink: #0e1116;

  --mh: #2dd4bf;
  --mh-soft: #0c2624;
  --mh-border: #134e4a;

  --phil: #60a5fa;
  --phil-soft: #111f38;
  --phil-border: #1e3a8a;

  --warn: #f59e0b;
  --warn-soft: #2a1d08;
  --warn-border: #78350f;

  --ok: #4ade80;
  --ok-soft: #092414;
  --ok-border: #14532d;

  --err: #f87171;
  --err-soft: #2a1111;
  --err-border: #7f1d1d;

  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.25);
  --shadow-sm: 0 4px 12px rgba(0, 0, 0, 0.3);
}

*, *::before, *::after {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

html, body {
  margin: 0;
  padding: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-ar);
  font-size: 15px;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}

button, input, select {
  font-family: inherit;
  color: inherit;
}

.shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Header */
.topbar {
  position: sticky;
  top: 0;
  z-index: 40;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

.topbar-inner {
  max-width: 920px;
  margin: 0 auto;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--ink);
  flex-shrink: 0;
}

.brand-logo {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  display: block;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.brand-name {
  font-family: var(--font-latin);
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 0.04em;
}

.brand-tagline {
  font-family: var(--font-latin);
  font-size: 11px;
  font-weight: 500;
  color: var(--ink-muted);
}

.desktop-nav {
  display: none;
  align-items: center;
  gap: 4px;
}

.dnav-btn {
  border: none;
  background: transparent;
  color: var(--ink-secondary);
  font-size: 13.5px;
  font-weight: 600;
  padding: 7px 12px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;
}

.dnav-btn:hover {
  background: var(--surface-subtle);
  color: var(--ink);
}

.dnav-btn.active {
  background: var(--surface-subtle);
  color: var(--ink);
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.tool-btn {
  height: 34px;
  min-width: 34px;
  padding: 0 10px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--ink-secondary);
  font-family: var(--font-latin);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: border-color 140ms ease, color 140ms ease, background 140ms ease;
}

.tool-btn.icon-only {
  padding: 0;
  width: 34px;
}

.tool-btn:hover {
  border-color: var(--border-strong);
  color: var(--ink);
  background: var(--surface-subtle);
}

.tool-btn svg,
.bnav-icon svg,
.btn svg,
.inline-ico svg {
  width: 17px;
  height: 17px;
  display: block;
}

/* Main */
.main {
  width: 100%;
  max-width: 920px;
  margin: 0 auto;
  padding: 20px 16px 96px;
  flex: 1;
}

/* Editorial Header */
.page-head {
  padding: 8px 0 18px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 18px;
}

.eyebrow {
  font-family: var(--font-latin);
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-muted);
  margin-bottom: 6px;
}

.page-title {
  margin: 0 0 6px;
  font-size: 24px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.01em;
}

.page-desc {
  margin: 0;
  font-size: 14px;
  color: var(--ink-secondary);
  max-width: 640px;
}

/* Metrics */
.metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 18px;
}

.metric {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 14px 12px;
  box-shadow: var(--shadow-xs);
}

.metric-val {
  font-family: var(--font-latin);
  font-size: 22px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
  color: var(--ink);
}

.metric-lbl {
  font-size: 12px;
  color: var(--ink-muted);
  margin-top: 4px;
}

/* Grid helpers */
.subjects-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  margin-bottom: 18px;
}

.actions-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.row-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

/* Cards */
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 18px;
  margin-bottom: 12px;
  box-shadow: var(--shadow-xs);
}

.subject-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 18px;
  box-shadow: var(--shadow-xs);
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: border-color 150ms ease, box-shadow 150ms ease;
}

.subject-card:hover {
  border-color: var(--border-strong);
  box-shadow: var(--shadow-sm);
}

.subject-title {
  font-size: 17px;
  font-weight: 700;
  margin: 0;
}

.subject-meta {
  font-size: 12.5px;
  color: var(--ink-muted);
  margin: 2px 0 0;
}

.progress-track {
  height: 6px;
  background: var(--surface-subtle);
  border-radius: 99px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  border-radius: 99px;
  transition: width 260ms ease;
}

.progress-bar.mh { background: var(--mh); }
.progress-bar.phil { background: var(--phil); }

/* Badges */
.badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11.5px;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-subtle);
  color: var(--ink-secondary);
  white-space: nowrap;
}

.badge.mh { background: var(--mh-soft); border-color: var(--mh-border); color: var(--mh); }
.badge.phil { background: var(--phil-soft); border-color: var(--phil-border); color: var(--phil); }
.badge.ok { background: var(--ok-soft); border-color: var(--ok-border); color: var(--ok); }
.badge.warn { background: var(--warn-soft); border-color: var(--warn-border); color: var(--warn); }
.badge.err { background: var(--err-soft); border-color: var(--err-border); color: var(--err); }

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 42px;
  padding: 0 16px;
  border-radius: var(--radius-md);
  font-size: 13.5px;
  font-weight: 600;
  border: 1px solid transparent;
  cursor: pointer;
  transition: background 140ms ease, border-color 140ms ease, transform 80ms ease;
}

.btn:active:not(:disabled) {
  transform: translateY(1px);
}

.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.btn-primary {
  background: var(--accent);
  color: var(--accent-ink);
}

.btn-primary:hover:not(:disabled) {
  background: var(--accent-hover);
}

.btn-secondary {
  background: var(--surface);
  color: var(--ink);
  border-color: var(--border);
}

.btn-secondary:hover:not(:disabled) {
  background: var(--surface-subtle);
  border-color: var(--border-strong);
}

.btn-success {
  background: var(--ok);
  color: #ffffff;
}

.btn-danger {
  background: var(--err);
  color: #ffffff;
}

.btn-sm {
  height: 34px;
  padding: 0 12px;
  font-size: 12.5px;
  border-radius: var(--radius-sm);
}

.btn-full {
  width: 100%;
}

/* Segmented Tabs */
.tabs {
  display: flex;
  gap: 4px;
  background: var(--surface-subtle);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 4px;
  margin-bottom: 14px;
}

.tab-btn {
  flex: 1;
  border: none;
  background: transparent;
  color: var(--ink-secondary);
  font-size: 13px;
  font-weight: 600;
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease, box-shadow 140ms ease;
}

.tab-btn.active {
  background: var(--surface);
  color: var(--ink);
  box-shadow: var(--shadow-xs);
}

/* Notice & Callouts */
.callout {
  border-radius: var(--radius-md);
  padding: 13px 15px;
  font-size: 13px;
  line-height: 1.7;
  margin: 12px 0;
  border: 1px solid var(--border);
  background: var(--surface-subtle);
  color: var(--ink-secondary);
}

.callout.warn {
  background: var(--warn-soft);
  border-color: var(--warn-border);
  color: var(--ink);
}

.callout.mh {
  background: var(--mh-soft);
  border-color: var(--mh-border);
  border-inline-start: 3px solid var(--mh);
  color: var(--ink);
}

.callout.phil {
  background: var(--phil-soft);
  border-color: var(--phil-border);
  border-inline-start: 3px solid var(--phil);
  color: var(--ink);
}

.callout-label {
  font-size: 11.5px;
  font-weight: 700;
  margin-bottom: 4px;
  color: var(--ink);
  display: block;
}

/* Module List */
.module-row {
  width: 100%;
  text-align: start;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 15px 16px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  margin-bottom: 8px;
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease;
}

.module-row:hover {
  border-color: var(--border-strong);
  background: var(--surface-subtle);
}

.module-code {
  font-family: var(--font-latin);
  font-size: 11.5px;
  font-weight: 700;
  color: var(--ink-muted);
  letter-spacing: 0.03em;
}

.module-name {
  font-size: 14.5px;
  font-weight: 700;
  margin: 3px 0 2px;
  color: var(--ink);
}

.module-sub {
  font-size: 12.5px;
  color: var(--ink-secondary);
}

.chev {
  color: var(--ink-muted);
  flex-shrink: 0;
}

.chev svg {
  width: 18px;
  height: 18px;
  display: block;
}

/* Content Typography */
.section-title {
  font-size: 15.5px;
  font-weight: 700;
  margin: 18px 0 10px;
}

.card .section-title:first-child {
  margin-top: 0;
}

.body-text {
  font-size: 14px;
  line-height: 1.85;
  color: var(--ink);
  margin: 6px 0;
}

.clean-list {
  margin: 8px 0 0;
  padding-inline-start: 20px;
}

.clean-list li {
  font-size: 13.5px;
  line-height: 1.75;
  margin-bottom: 4px;
  color: var(--ink-secondary);
}

.muted {
  font-size: 12.5px;
  color: var(--ink-muted);
}

.ref-item {
  padding: 8px 0;
  border-bottom: 1px solid var(--border);
  font-size: 13px;
}

.ref-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.ref-link {
  color: var(--phil);
  text-decoration: none;
  font-size: 12px;
  word-break: break-all;
}

.ref-link:hover {
  text-decoration: underline;
}

/* Tables */
.table-wrap {
  overflow-x: auto;
  margin-top: 8px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
}

table.cmp {
  width: 100%;
  border-collapse: collapse;
  font-size: 12.5px;
  min-width: 440px;
}

table.cmp th, table.cmp td {
  padding: 9px 11px;
  text-align: start;
  vertical-align: top;
  border-bottom: 1px solid var(--border);
  border-inline-end: 1px solid var(--border);
  line-height: 1.55;
}

table.cmp th:last-child, table.cmp td:last-child {
  border-inline-end: none;
}

table.cmp tr:last-child td {
  border-bottom: none;
}

table.cmp th {
  background: var(--surface-subtle);
  font-weight: 700;
  color: var(--ink);
}

/* Flashcards */
.flashcard {
  width: 100%;
  min-height: 240px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-lg);
  padding: 28px 22px;
  margin: 14px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  transition: border-color 160ms ease, background 160ms ease;
}

.flashcard.flipped {
  border-color: var(--mh);
  background: var(--mh-soft);
}

.fc-main {
  font-size: 18px;
  font-weight: 700;
  line-height: 1.65;
  margin: 12px 0 8px;
  max-width: 560px;
}

.flashcard.flipped .fc-main {
  font-size: 15px;
  font-weight: 500;
}

/* Options / Quiz */
.option {
  width: 100%;
  text-align: start;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  margin-bottom: 8px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  font-size: 13.5px;
  line-height: 1.6;
  cursor: pointer;
  transition: border-color 120ms ease, background 120ms ease;
}

.option:hover:not(:disabled) {
  border-color: var(--border-strong);
  background: var(--surface-subtle);
}

.option.selected {
  border-color: var(--accent);
  background: var(--surface-subtle);
  font-weight: 600;
}

.option.correct {
  border-color: var(--ok);
  background: var(--ok-soft);
}

.option.wrong {
  border-color: var(--err);
  background: var(--err-soft);
}

.opt-key {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: var(--surface-subtle);
  font-size: 12px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.option.selected .opt-key {
  background: var(--accent);
  color: var(--accent-ink);
  border-color: var(--accent);
}

/* Navigator Grid */
.q-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}

.q-dot {
  width: 34px;
  height: 34px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  font-family: var(--font-latin);
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}

.q-dot.current {
  border-color: var(--accent);
  box-shadow: 0 0 0 1px var(--accent);
}

.q-dot.answered {
  background: var(--accent);
  color: var(--accent-ink);
  border-color: var(--accent);
}

.q-dot.flagged {
  background: var(--warn-soft);
  color: var(--warn);
  border-color: var(--warn);
}

/* Form Controls */
.field {
  margin-bottom: 12px;
}

.label {
  display: block;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ink-secondary);
  margin-bottom: 5px;
}

.input, .select {
  width: 100%;
  height: 42px;
  padding: 0 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--ink);
  font-size: 14px;
  outline: none;
  transition: border-color 140ms ease;
}

.input:focus, .select:focus {
  border-color: var(--ink-secondary);
}

.timer {
  font-family: var(--font-latin);
  font-variant-numeric: tabular-nums;
  font-size: 13px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.score-big {
  font-family: var(--font-latin);
  font-size: 44px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
  margin: 10px 0 6px;
}

/* Mobile Bottom Nav */
.bottom-nav {
  position: fixed;
  bottom: 0;
  inset-inline: 0;
  z-index: 50;
  background: var(--surface);
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: space-around;
  padding: 6px 4px calc(6px + env(safe-area-inset-bottom));
}

.bnav-btn {
  flex: 1;
  border: none;
  background: transparent;
  color: var(--ink-muted);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 5px 2px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  border-radius: var(--radius-sm);
  transition: color 140ms ease;
}

.bnav-btn.active {
  color: var(--ink);
}

.bnav-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 22px;
  border-radius: 999px;
}

.bnav-btn.active .bnav-icon {
  background: var(--surface-subtle);
}

.site-footer {
  text-align: center;
  padding: 18px 0 4px;
  font-size: 12px;
  color: var(--ink-muted);
}

@media (min-width: 720px) {
  .desktop-nav { display: flex; }
  .bottom-nav { display: none; }
  .main { padding: 28px 24px 48px; }
  .subjects-grid { grid-template-columns: 1fr 1fr; }
  .page-title { font-size: 28px; }
}

/* Track Catalog & Upcoming Subject Slots */
.catalog-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

.upcoming-card {
  width: 100%;
  text-align: start;
  background: var(--surface);
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-md);
  padding: 14px 16px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: border-color 140ms ease, background 140ms ease;
}

.upcoming-card:hover {
  border-color: var(--ink-secondary);
  background: var(--surface-subtle);
}

.upcoming-title {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--ink);
  margin: 0;
  line-height: 1.45;
}

.upcoming-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 12px;
  color: var(--ink-muted);
}

.sched-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sched-row {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 12px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease;
}

.sched-row:hover {
  border-color: var(--border-strong);
  background: var(--surface-subtle);
}

.sched-date {
  flex-shrink: 0;
  min-width: 82px;
  padding: 6px 8px;
  border-radius: var(--radius-sm);
  background: var(--surface-subtle);
  text-align: center;
}

.sched-day {
  font-size: 11px;
  font-weight: 700;
  color: var(--ink-secondary);
}

.sched-num {
  font-family: var(--font-latin);
  font-size: 11.5px;
  font-weight: 700;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}

.plan-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 10px;
}

.plan-item {
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 10px 12px;
  background: var(--surface-subtle);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ink-secondary);
}

@media (min-width: 720px) {
  .catalog-grid { grid-template-columns: 1fr 1fr; }
}
