/* SAJ — Your Knowledge Space | Application Logic (Vanilla JS, Zero Dependencies) */

(function () {
  "use strict";

  const DATA = window.SAJ_DATA;
  const CATALOG = DATA.catalog || [];
  const STORE_KEY = "saj_knowledge_space_v1";

  const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    checkSquare: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  };

  function loadState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORE_KEY));
      if (parsed && typeof parsed === "object") {
        return {
          completed: Array.isArray(parsed.completed) ? parsed.completed : [],
          points: Number(parsed.points) || 0,
          attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
          dark: Boolean(parsed.dark),
          track: ["all", "specialist", "teacher", "special-ed"].includes(parsed.track) ? parsed.track : "all",
        };
      }
    } catch (_) {}
    return { completed: [], points: 0, attempts: [], dark: false, track: "all" };
  }

  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function esc(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function formatTime(sec) {
    const safe = Math.max(0, sec);
    const h = Math.floor(safe / 3600);
    const m = String(Math.floor((safe % 3600) / 60)).padStart(2, "0");
    const s = String(safe % 60).padStart(2, "0");
    return h > 0 ? `${h}:${m}:${s}` : `${m}:${s}`;
  }

  function trackLabel(tracks) {
    if (tracks.includes("special-ed") && tracks.length === 1) return "تربية خاصة";
    if (tracks.length >= 2) return "مشتركة";
    if (tracks[0] === "specialist") return "أخصائي تكنولوجيا";
    if (tracks[0] === "teacher") return "معلم حاسب آلي";
    return "تربية خاصة";
  }

  function examSummaryFor(item, track) {
    if (track === "specialist" && item.examByTrack.specialist) {
      const e = item.examByTrack.specialist;
      return `${e.day} ${e.date}`;
    }
    if (track === "teacher" && item.examByTrack.teacher) {
      const e = item.examByTrack.teacher;
      return `${e.day} ${e.date}`;
    }
    if (track === "special-ed" && item.examByTrack["special-ed"]) {
      const e = item.examByTrack["special-ed"];
      return `${e.day} ${e.date}`;
    }
    const sp = item.examByTrack.specialist;
    const tc = item.examByTrack.teacher;
    const se = item.examByTrack["special-ed"];
    if (sp && tc && sp.date === tc.date) return `${sp.day} ${sp.date}`;
    if (sp && tc) return `معلم: ${tc.date} · أخصائي: ${sp.date}`;
    const only = sp || tc || se;
    return only ? `${only.day} ${only.date}` : "";
  }

  function getExamObjFor(item, track) {
    if (!item || !item.examByTrack) return null;
    if (track === "specialist" && item.examByTrack.specialist) return item.examByTrack.specialist;
    if (track === "teacher" && item.examByTrack.teacher) return item.examByTrack.teacher;
    if (track === "special-ed" && item.examByTrack["special-ed"]) return item.examByTrack["special-ed"];
    const entries = Object.values(item.examByTrack).filter(Boolean);
    if (!entries.length) return null;
    entries.sort((a, b) => (a.sort || "9999").localeCompare(b.sort || "9999"));
    return entries[0];
  }

  function sortByExamPriority(list, track) {
    return list.slice().sort((a, b) => {
      const ea = getExamObjFor(a, track);
      const eb = getExamObjFor(b, track);
      const sa = ea && ea.sort ? ea.sort : "9999-99-99";
      const sb = eb && eb.sort ? eb.sort : "9999-99-99";
      return sa.localeCompare(sb);
    });
  }

  function getCountdownInfo(item, track) {
    const ex = getExamObjFor(item, track);
    if (!ex || !ex.sort) return null;
    const parts = ex.sort.split("-").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    const examDate = new Date(parts[0], parts[1] - 1, parts[2]);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diff = Math.round((examDate.getTime() - today.getTime()) / 86400000);
    if (diff < 0) return { diff, text: "انتهى الامتحان", cls: "" };
    if (diff === 0) return { diff, text: "الامتحان اليوم", cls: "err" };
    if (diff === 1) return { diff, text: "امتحان غدًا", cls: "err" };
    if (diff === 2) return { diff, text: "باقي يومان", cls: "err" };
    if (diff <= 5) return { diff, text: `باقي ${diff} أيام`, cls: "err" };
    if (diff <= 10) return { diff, text: `باقي ${diff} أيام`, cls: "warn" };
    return { diff, text: `باقي ${diff} يومًا`, cls: "ok" };
  }

  function filterCatalogByTrack(track) {
    if (track === "all") return CATALOG.slice();
    return CATALOG.filter((item) => item.tracks.includes(track));
  }

  function getAvailableSubjects() {
    return CATALOG.filter((item) => item.available && DATA.subjects[item.id]);
  }

  function accentClassFor(subjectId) {
    if (subjectId === "mental-health") return "mh";
    if (subjectId === "philosophy") return "phil";
    return "ok";
  }

  function shortSubjectTitle(subjectId) {
    const subj = DATA.subjects[subjectId];
    if (!subj) return subjectId;
    if (subjectId === "philosophy") return "الأصول الفلسفية";
    if (subjectId === "digital-repos") return "المستودعات الرقمية";
    return subj.titleAr;
  }

  const state = loadState();
  let currentTab = "home";
  let selectedSubject = null;
  let subjectsView = "modules"; // "modules" | "schedule"
  let activeModuleId = null;
  let activePlaceholderId = null;
  let activeCramSubject = null;
  let activeFormBankSubject = null;
  let activePastExamId = null;
  let pastExamFilter = "all";
  let pastExamAnswers = {};
  let pastEssayOpen = {};
  let formBankChapter = "all";
  let formBankAnswers = {};
  let moduleMode = "understand";
  let fcFilter = "all";
  let fcIdx = 0;
  let fcFlipped = false;

  let examConfig = { mode: "official", subject: "mental-health", count: 10, minutes: 10 };
  let examSession = null;
  let examTimer = null;
  let examResult = null;

  let searchQuery = "";
  let searchSubject = "all";

  function applyTheme() {
    document.documentElement.classList.toggle("dark", state.dark);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.innerHTML = state.dark ? ICONS.sun : ICONS.moon;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.dark ? "#0E1116" : "#F7F7F5");
  }

  function hydrateStaticIcons() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
      const name = el.getAttribute("data-icon");
      if (ICONS[name]) el.innerHTML = ICONS[name];
    });
  }

  function syncNav() {
    const activeKey = ["module", "upcoming"].includes(currentTab) ? "subjects" : currentTab;
    document.querySelectorAll(".bnav-btn, .dnav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === activeKey);
    });
  }

  window.SAJ = {
    go(tab, opts) {
      currentTab = tab;
      if (opts && opts.subject) selectedSubject = opts.subject;
      if (opts && opts.view) subjectsView = opts.view;
      if (opts && opts.moduleId) {
        activeModuleId = opts.moduleId;
        moduleMode = opts.mode || "understand";
      }
      if (opts && opts.placeholderId) {
        activePlaceholderId = opts.placeholderId;
      }
      syncNav();
      window.scrollTo({ top: 0, behavior: "instant" });
      render();
    },

    openSubjectExam(subjectId) {
      examConfig.mode = "official";
      examConfig.subject = subjectId;
      examSession = null;
      examResult = null;
      if (examTimer) clearInterval(examTimer);
      currentTab = "exam";
      window.scrollTo({ top: 0, behavior: "smooth" });
      render();
    },

    openCram(subjectId) {
      activeCramSubject = subjectId;
      currentTab = "cram";
      window.scrollTo({ top: 0, behavior: "smooth" });
      render();
    },

    openPastExams(subjectFilter) {
      activePastExamId = null;
      if (subjectFilter) pastExamFilter = subjectFilter;
      currentTab = "pastexams";
      window.scrollTo({ top: 0, behavior: "smooth" });
      render();
    },

    setPastExamFilter(subj) {
      pastExamFilter = subj;
      render();
    },

    openPastExam(id) {
      activePastExamId = id;
      pastExamAnswers = {};
      pastEssayOpen = {};
      currentTab = "pastexams";
      window.scrollTo({ top: 0, behavior: "smooth" });
      render();
    },

    answerPastExam(qid, optIdx) {
      if (pastExamAnswers[qid] !== undefined) return;
      pastExamAnswers[qid] = optIdx;
      render();
    },

    togglePastEssay(eid) {
      pastEssayOpen[eid] = !pastEssayOpen[eid];
      render();
    },

    resetPastExam() {
      pastExamAnswers = {};
      pastEssayOpen = {};
      render();
    },

        openFormBank(subjectId) {
      activeFormBankSubject = subjectId;
      formBankChapter = "all";
      formBankAnswers = {};
      currentTab = "formbank";
      window.scrollTo({ top: 0, behavior: "smooth" });
      render();
    },

    setFormBankChapter(ch) {
      formBankChapter = ch;
      render();
    },

    answerFormBank(qid, optIdx) {
      if (formBankAnswers[qid] !== undefined) return;
      formBankAnswers[qid] = optIdx;
      render();
    },

    resetFormBank() {
      formBankAnswers = {};
      render();
    },

    openCatalogItem(id) {
      const item = CATALOG.find((c) => c.id === id);
      if (!item) return;
      if (item.available) {
        selectedSubject = id;
        subjectsView = "modules";
        window.SAJ.go("subjects", { subject: id, view: "modules" });
      } else {
        window.SAJ.go("upcoming", { placeholderId: id });
      }
    },

    openDoctorBank(subjectId) {
      docBankState.subjectId = subjectId;
      docBankState.part = 0;
      docBankState.answers = {};
      docBankState.solvedMode = false;
      currentTab = "doctorbank";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    openDoctorBankSolved(subjectId) {
      docBankState.subjectId = subjectId;
      docBankState.part = 0;
      docBankState.answers = {};
      docBankState.solvedMode = true;
      currentTab = "doctorbank";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    docBankSetPart(partIdx) {
      docBankState.part = partIdx;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    docBankAnswer(qid, optIdx) {
      if (docBankState.answers[qid] !== undefined) return;
      docBankState.answers[qid] = optIdx;
      render();
    },
    docBankResetPart() {
      const qs = (DATA.doctorBanks && DATA.doctorBanks[docBankState.subjectId]) || [];
      const start = docBankState.part * 50;
      const slice = qs.slice(start, start + 50);
      slice.forEach((q) => { delete docBankState.answers[q.id]; });
      render();
    },

    openMatching(subjectId) {
      initMatching(subjectId);
      currentTab = "matching";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    matchPickA(id) {
      if (matchState.matched[id]) return;
      matchState.selectedA = id;
      matchState.feedback = "الآن اختر الوصف المطابق من العمود (ب).";
      render();
    },
    matchPickB(id) {
      if (matchState.matched[id]) return;
      if (!matchState.selectedA) {
        matchState.feedback = "اختر مصطلحًا من العمود (أ) أولًا.";
        render();
        return;
      }
      if (matchState.selectedA === id) {
        matchState.matched[id] = true;
        matchState.selectedA = null;
        matchState.feedback = "مطابقة صحيحة!";
        matchState.wrongId = null;
        render();
      } else {
        matchState.errors += 1;
        matchState.wrongId = id;
        matchState.feedback = "غير متطابق — جرّب وصفًا آخر.";
        render();
        setTimeout(() => {
          if (matchState.wrongId === id) {
            matchState.wrongId = null;
            render();
          }
        }, 450);
      }
    },
    matchReset() {
      initMatching(matchState.subjectId);
      render();
    },

    dismissUpdateNotice() {
      try {
        localStorage.setItem("saj_notice_2026_12_26_v2", "1");
      } catch (e) {}
      render();
    },

    setTrack(track) {
      state.track = track;
      saveState();
      render();
    },

    setSubject(subj) {
      selectedSubject = subj;
      subjectsView = "modules";
      render();
    },

    setSubjectsView(view) {
      subjectsView = view;
      render();
    },

    setModuleMode(mode) {
      moduleMode = mode;
      render();
    },

    toggleComplete(moduleId) {
      const idx = state.completed.indexOf(moduleId);
      if (idx >= 0) state.completed.splice(idx, 1);
      else {
        state.completed.push(moduleId);
        state.points += 20;
      }
      saveState();
      render();
    },

    answerInline(btn, qid, picked, correct) {
      const card = document.getElementById("mq-" + qid);
      if (!card) return;
      card.querySelectorAll(".option").forEach((el, i) => {
        el.disabled = true;
        if (i === correct) el.classList.add("correct");
        else if (i === picked && picked !== correct) el.classList.add("wrong");
      });
      const q = DATA.questions.find((item) => item.id === qid);
      const box = document.getElementById("mq-exp-" + qid);
      if (box && q) {
        const isRight = picked === correct;
        box.style.display = "block";
        box.className = "callout " + (isRight ? "mh" : "warn");
        box.innerHTML =
          `<span class="callout-label">${isRight ? "إجابة صحيحة" : "إجابة غير صحيحة"}</span>` +
          `${esc(q.explanationAr)}` +
          `<div class="muted" style="margin-top:6px;">المصدر: ${esc(q.sourceReference)}</div>`;
      }
    },

    setFcFilter(filter) {
      fcFilter = filter;
      fcIdx = 0;
      fcFlipped = false;
      render();
    },

    flipCard() {
      fcFlipped = !fcFlipped;
      render();
    },

    stepCard(delta) {
      const cards = getFlashcards(fcFilter);
      if (!cards.length) return;
      fcIdx = (fcIdx + delta + cards.length) % cards.length;
      fcFlipped = false;
      render();
    },

    setExamConfig(key, value) {
      if (key === "mode") {
        examConfig.mode = value;
        if (value === "official" && examConfig.subject === "all") {
          const first = getAvailableSubjects()[0];
          examConfig.subject = first ? first.id : "mental-health";
        }
        render();
        return;
      }
      examConfig[key] = key === "subject" ? value : Number(value);
      if (key === "subject" && examConfig.mode === "official") render();
    },

    startExam() {
      const isOfficial = examConfig.mode === "official";
      const mockBank = (DATA.mockExams && DATA.mockExams[examConfig.subject]) || [];
      let pool;
      if (isOfficial) {
        if (mockBank.length > 0) {
          const midQs = mockBank.filter((q) => q.isMidterm || (q.questionAr && q.questionAr.indexOf("[ميدتيرم]") === 0));
          const restQs = shuffle(mockBank.filter((q) => !(q.isMidterm || (q.questionAr && q.questionAr.indexOf("[ميدتيرم]") === 0))));
          pool = midQs.concat(restQs).slice(0, Math.min(60, mockBank.length));
        } else {
          pool = DATA.questions.filter((q) => q.subjectId === examConfig.subject);
          pool = shuffle(pool).slice(0, Math.min(60, pool.length));
        }
      } else {
        pool = DATA.questions.filter(
          (q) => examConfig.subject === "all" || q.subjectId === examConfig.subject
        );
        const midP = pool.filter((q) => q.isMidterm || (q.questionAr && q.questionAr.indexOf("[ميدتيرم]") === 0));
        const restP = shuffle(pool.filter((q) => !(q.isMidterm || (q.questionAr && q.questionAr.indexOf("[ميدتيرم]") === 0))));
        pool = midP.concat(restP).slice(0, Math.min(examConfig.count, pool.length));
      }
      if (!pool.length) {
        window.alert("لا توجد أسئلة متاحة لهذه المادة حاليًا.");
        return;
      }
      const totalSeconds = isOfficial ? 90 * 60 : examConfig.minutes * 60;
      const questions = pool.map((q) => {
        const opts = shuffle(q.optionsAr.map((text, orig) => ({ text, orig })));
        return {
          ...q,
          subjectId: q.subjectId || examConfig.subject,
          dispOptions: opts.map((o) => o.text),
          dispCorrect: opts.findIndex((o) => o.orig === q.correctIndex),
        };
      });
      examSession = {
        mode: examConfig.mode,
        subject: examConfig.subject,
        totalSeconds,
        questions,
        cur: 0,
        answers: {},
        flags: {},
        remaining: totalSeconds,
        sourceKind: isOfficial && mockBank.length > 0 ? "official-bank" : "practice-bank",
      };
      examResult = null;
      if (examTimer) clearInterval(examTimer);
      examTimer = setInterval(() => {
        if (!examSession) {
          clearInterval(examTimer);
          return;
        }
        examSession.remaining -= 1;
        const timerEl = document.getElementById("timerVal");
        if (timerEl) timerEl.textContent = formatTime(examSession.remaining);
        if (examSession.remaining <= 0) window.SAJ.submitExam(true);
      }, 1000);
      render();
    },

    selectExamOption(index) {
      if (!examSession) return;
      examSession.answers[examSession.cur] = index;
      render();
    },

    toggleFlag() {
      if (!examSession) return;
      examSession.flags[examSession.cur] = !examSession.flags[examSession.cur];
      render();
    },

    jumpExam(index) {
      if (!examSession) return;
      examSession.cur = index;
      render();
    },

    submitExam(skipConfirm) {
      if (!examSession) return;
      const qs = examSession.questions;
      const answeredCount = Object.keys(examSession.answers).length;
      const unanswered = qs.length - answeredCount;
      if (!skipConfirm) {
        const msg = unanswered > 0
          ? `متبقي ${unanswered} سؤال لم يتم الإجابة عنه. هل تريد تسليم الاختبار الآن؟`
          : "هل تريد تسليم الاختبار الآن؟";
        if (!window.confirm(msg)) return;
      }
      if (examTimer) clearInterval(examTimer);
      let correct = 0;
      const details = qs.map((q, i) => {
        const picked = examSession.answers[i];
        const ok = picked === q.dispCorrect;
        if (ok) correct += 1;
        return { q, picked, ok };
      });
      const accuracy = Math.round((correct / qs.length) * 100);
      const timeTakenSec = Math.max(0, examSession.totalSeconds - examSession.remaining);
      const pts = correct * 15 + (accuracy >= 80 ? 25 : 0);
      state.points += pts;
      state.attempts.unshift({
        date: new Date().toISOString(),
        subject: examSession.subject,
        mode: examSession.mode,
        total: qs.length,
        correct,
        accuracy,
        pts,
        timeTakenSec,
      });
      saveState();
      examResult = { details, total: qs.length, correct, accuracy, pts, timeTakenSec, mode: examSession.mode, subject: examSession.subject };
      examSession = null;
      render();
    },

    clearExamResult() {
      examResult = null;
      render();
    },

    setSearchSubject(subj) {
      searchSubject = subj;
      render();
    },

    onSearchInput(val) {
      searchQuery = val;
      const box = document.getElementById("searchResults");
      if (box) box.innerHTML = renderSearchList();
    },
  };

  function getFlashcards(filter) {
    const out = [];
    for (const m of DATA.modules) {
      if (filter !== "all" && m.subjectId !== filter) continue;
      for (const d of (m.memorize && m.memorize.definitions) || []) {
        out.push({
          moduleCode: m.code,
          moduleTitle: m.titleAr,
          front: d.termAr,
          frontEn: d.termEn || "",
          back: d.definitionAr,
          simple: d.simplifiedAr || "",
        });
      }
      for (const c of (m.memorize && m.memorize.confusedConcepts) || []) {
        out.push({
          moduleCode: m.code,
          moduleTitle: m.titleAr,
          front: `الفرق بين ${c.conceptA} و${c.conceptB}`,
          frontEn: "مقارنة مفاهيم متشابهة",
          back: c.differenceAr,
          simple: "",
        });
      }
    }
    return out;
  }

  function renderTrackTabs() {
    const spCount = CATALOG.filter((c) => c.tracks.includes("specialist")).length;
    const tcCount = CATALOG.filter((c) => c.tracks.includes("teacher")).length;
    const seCount = CATALOG.filter((c) => c.tracks.includes("special-ed")).length;
    return `
      <div class="tabs" aria-label="اختيار الشعبة" style="flex-wrap:wrap;">
        <button class="tab-btn ${state.track === "all" ? "active" : ""}" onclick="SAJ.setTrack('all')">الكل (${CATALOG.length})</button>
        <button class="tab-btn ${state.track === "specialist" ? "active" : ""}" onclick="SAJ.setTrack('specialist')">أخصائي تكنولوجيا (${spCount})</button>
        <button class="tab-btn ${state.track === "teacher" ? "active" : ""}" onclick="SAJ.setTrack('teacher')">معلم حاسب آلي (${tcCount})</button>
        <button class="tab-btn ${state.track === "special-ed" ? "active" : ""}" onclick="SAJ.setTrack('special-ed')">تربية خاصة (${seCount})</button>
      </div>
    `;
  }

  function renderHome() {
    const visibleCatalog = sortByExamPriority(filterCatalogByTrack(state.track), state.track);
    const availableItems = visibleCatalog.filter((c) => c.available && DATA.subjects[c.id]);
    const upcoming = visibleCatalog.filter((c) => !c.available);

    const visibleModIds = new Set(availableItems.map((c) => c.id));
    const visibleMods = DATA.modules.filter((m) => visibleModIds.has(m.subjectId));
    const totalDone = visibleMods.filter((m) => state.completed.includes(m.id)).length;
    const avg = state.attempts.length
      ? Math.round(state.attempts.reduce((sum, a) => sum + a.accuracy, 0) / state.attempts.length)
      : null;

    return `
      <section class="page-head">
        <div class="eyebrow">SAJ · Your Knowledge Space</div>
        <h1 class="page-title">قسم تكنولوجيا التعليم — الفرقة الرابعة</h1>
        <p class="page-desc">محتوى منظم ومنفصل لكل شعبة: أخصائي تكنولوجيا، معلم حاسب آلي، وقسم تربية خاصة.</p>
      </section>

      ${(() => {
        let dismissed = false;
        try {
          dismissed = localStorage.getItem("saj_notice_2026_12_26_v2") === "1";
        } catch (e) {}
        if (dismissed) return "";
        return `
          <div class="update-notice" role="status" aria-label="إشعار تحديث المنصة">
            <div class="update-notice-head">
              <div>
                <span class="update-notice-tag">تحديث · 26 ديسمبر</span>
                <h2 class="update-notice-title">أسئلة جديدة وتحسينات على المنصة</h2>
              </div>
              <button class="btn btn-secondary btn-sm" onclick="SAJ.dismissUpdateNotice()">إخفاء</button>
            </div>
            <ul class="update-notice-list">
              <li>زيادة عدد الأسئلة في جميع فصول المواد لتصبح 10 أسئلة على الأقل لكل فصل للمساعدة على التطبيق بعد المذاكرة.</li>
              <li>تعديل صياغة الأسئلة لتقترب أكثر من أسلوب أسئلة الامتحان، وإضافة أسئلة الميدتيرم في بداية أسئلة الكيانات والبيئات الافتراضية (معلم).</li>
              <li>إضافة قسم جديد لأسئلة المطابقة داخل كل مادة للتدريب على ربط المصطلحات بأوصافها قبل الامتحان.</li>
            </ul>
          </div>
        `;
      })()}

      <div class="metrics">
        <div class="metric">
          <div class="metric-val">${totalDone}/${visibleMods.length}</div>
          <div class="metric-lbl">وحدات مكتملة</div>
        </div>
        <div class="metric">
          <div class="metric-val">${availableItems.length}/${visibleCatalog.length}</div>
          <div class="metric-lbl">مواد مفعّلة</div>
        </div>
        <div class="metric">
          <div class="metric-val">${avg !== null ? avg + "%" : "—"}</div>
          <div class="metric-lbl">متوسط الدقة</div>
        </div>
      </div>

      ${renderTrackTabs()}

      ${(() => {
        const nextItem = availableItems.find((it) => {
          const cd = getCountdownInfo(it, state.track);
          return cd && cd.diff >= 0;
        }) || availableItems[0];
        if (!nextItem) return "";
        const cd = getCountdownInfo(nextItem, state.track);
        const mods = DATA.modules.filter((m) => m.subjectId === nextItem.id);
        const done = mods.filter((m) => state.completed.includes(m.id)).length;
        const pct = mods.length ? Math.round((done / mods.length) * 100) : 0;
        const barCls = accentClassFor(nextItem.id) === "ok" ? "mh" : accentClassFor(nextItem.id);
        return `
          <section class="card next-exam-card" aria-label="أقرب امتحان">
            <div class="row-between" style="flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <span class="next-exam-kicker">أقرب امتحان قادم · ${esc(trackLabel(nextItem.tracks))}</span>
              ${cd ? `<span class="badge ${cd.cls}">${ICONS.clock}<span>${esc(cd.text)}</span></span>` : ""}
            </div>
            <h2 class="next-exam-title">${esc(nextItem.titleAr)}</h2>
            <p class="subject-meta" style="margin:0 0 12px;">
              ${examSummaryFor(nextItem, state.track) ? `امتحان ${esc(examSummaryFor(nextItem, state.track))} · ${esc(nextItem.examTime || "1:00 – 2:30")} · ` : ""}مكتمل ${done} من ${mods.length} (${pct}%)
            </p>
            <div class="progress-track" style="height:5px;margin-bottom:14px;">
              <div class="progress-bar ${barCls}" style="width:${pct}%"></div>
            </div>
            <div class="actions-row" style="gap:8px;flex-wrap:wrap;">
              <button class="btn btn-primary" style="flex:1;min-width:120px;" onclick="SAJ.openCatalogItem('${nextItem.id}')">ابدأ المذاكرة</button>
              <button class="btn btn-secondary" style="flex:1;min-width:130px;" onclick="SAJ.openCram('${nextItem.id}')">مراجعة ليلة الامتحان</button>
              <button class="btn btn-secondary" style="flex:1;min-width:150px;" onclick="SAJ.openSubjectExam('${nextItem.id}')">امتحان شامل (90 دقيقة)</button>
            </div>
          </section>
        `;
      })()}

      <div class="row-between" style="margin-bottom:10px;">
        <h2 class="section-title" style="margin:0;">المواد المتاحة الآن</h2>
        <button class="btn btn-secondary btn-sm" onclick="SAJ.go('subjects',{view:'schedule'})">${ICONS.calendar}<span>جدول الامتحانات</span></button>
      </div>

      <div class="subjects-grid">
        ${availableItems
          .map((c) => {
            const mods = DATA.modules.filter((m) => m.subjectId === c.id);
            const done = mods.filter((m) => state.completed.includes(m.id)).length;
            const pct = mods.length ? Math.round((done / mods.length) * 100) : 0;
            const cls = accentClassFor(c.id);
            const unitLabel = c.id === "philosophy" ? "فصول" : "وحدات";
            const barCls = cls === "ok" ? "mh" : cls;
            const cd = getCountdownInfo(c, state.track);
            return `
              <article class="subject-card">
                <div class="row-between" style="flex-wrap:wrap;gap:6px;">
                  <span class="badge ${cls}">متاحة الآن · ${mods.length} ${unitLabel}</span>
                  ${cd ? `<span class="badge ${cd.cls}">${ICONS.clock}<span>${esc(cd.text)}</span></span>` : `<span class="muted">${done} / ${mods.length}</span>`}
                </div>
                <div>
                  <h3 class="subject-title">${esc(c.titleAr)}</h3>
                  <p class="subject-meta">${examSummaryFor(c, state.track) ? `امتحان ${esc(examSummaryFor(c, state.track))} · ${esc(c.examTime || "1:00 – 2:30")} · ` : ""}مكتمل ${done}/${mods.length}</p>
                </div>
                <div class="progress-track">
                  <div class="progress-bar ${barCls}" style="width:${pct}%"></div>
                </div>
                <div class="actions-row" style="gap:8px;flex-wrap:wrap;">
                  <button class="btn btn-secondary btn-role-open" style="flex:1;min-width:100px;" onclick="SAJ.openCatalogItem('${c.id}')">فتح المادة</button>
                  <button class="btn btn-secondary btn-role-review" style="flex:1;min-width:120px;" onclick="SAJ.openCram('${c.id}')">مراجعة ليلة الامتحان</button>
                  ${(DATA.formBanks && DATA.formBanks[c.id] && DATA.formBanks[c.id].length) ? `<button class="btn btn-secondary btn-full btn-role-extra" onclick="SAJ.openFormBank('${c.id}')">أسئلة وتدريبات Google Forms</button>` : ""}
                  ${(DATA.pastExams && DATA.pastExams.some((p) => p.subjectId === c.id)) ? `<button class="btn btn-secondary btn-full btn-role-extra" onclick="SAJ.openPastExams('${c.id}')">امتحانات السنوات السابقة</button>` : ""}
                                    ${(DATA.doctorBanks && DATA.doctorBanks[c.id] && DATA.doctorBanks[c.id].length) ? `<button class="btn btn-secondary btn-full btn-role-extra" onclick="SAJ.openDoctorBank('${c.id}')">أسئلة الدكتور</button>
                                    <button class="btn btn-secondary btn-full btn-role-extra" onclick="SAJ.openDoctorBankSolved('${c.id}')">أسئلة الدكتور للبصمجة 😂</button>` : ""}
                                    <button class="btn btn-secondary btn-full btn-role-extra" onclick="SAJ.openMatching('${c.id}')">أسئلة المطابقة (Matching)</button>
                                    <button class="btn btn-primary btn-full btn-role-exam" onclick="SAJ.openSubjectExam('${c.id}')">امتحان شامل للمادة (90 دقيقة)</button>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>

      <div class="actions-row" style="margin-bottom:22px;">
        <button class="btn btn-primary" onclick="SAJ.go('exam')">${ICONS.checkSquare}<span>ابدأ اختبارًا</span></button>
        <button class="btn btn-secondary" onclick="SAJ.go('flashcards')">${ICONS.layers}<span>بطاقات الحفظ</span></button>
      </div>

      ${
        upcoming.length
          ? `
        <div class="row-between" style="margin-bottom:10px;">
          <h2 class="section-title" style="margin:0;">باقي مواد الشعبة (قيد الإضافة)</h2>
          <span class="badge">${upcoming.length} مواد</span>
        </div>

        <div class="catalog-grid">
          ${upcoming
            .map((c) => {
              const cd = getCountdownInfo(c, state.track);
              return `
            <button class="upcoming-card" type="button" onclick="SAJ.openCatalogItem('${c.id}')">
              <div class="row-between" style="width:100%;flex-wrap:wrap;gap:6px;">
                <span class="badge">${esc(trackLabel(c.tracks))}</span>
                ${cd ? `<span class="badge ${cd.cls}">${esc(cd.text)}</span>` : `<span class="badge warn">قيد الإضافة</span>`}
              </div>
              <h3 class="upcoming-title">${esc(c.titleAr)}</h3>
              <div class="upcoming-meta">
                <span>${esc(examSummaryFor(c, state.track))}</span>
                ${c.noteAr ? `<span>· ${esc(c.noteAr)}</span>` : ""}
              </div>
            </button>
          `;
            })
            .join("")}
        </div>
      `
          : ""
      }

      <div class="site-footer">SAJ — Your Knowledge Space. الفصل الدراسي الأول 2025/2026.</div>
    `;
  }

  function renderScheduleList() {
    const rows = [];
    for (const c of filterCatalogByTrack(state.track)) {
      const targetTrack =
        state.track === "all"
          ? (c.examByTrack.specialist ? "specialist" : c.examByTrack.teacher ? "teacher" : "special-ed")
          : state.track;
      const ex = c.examByTrack[targetTrack];
      if (!ex) continue;
      rows.push({ ...c, sortKey: ex.sort, day: ex.day, date: ex.date });
    }
    rows.sort((a, b) => a.sortKey.localeCompare(b.sortKey));

    return `
      <div class="callout">
        <span class="callout-label">جدول الامتحانات النظرية — 2025/2026</span>
        الزمن لجميع المواد: من <strong>1:00</strong> إلى <strong>2:30</strong>. اختر الشعبة بالأعلى لمشاهدة التواريخ الخاصة بها (مادة الكيانات والبيئات الافتراضية لها تاريخ مختلف بين الشعبتين).
      </div>
      <div class="sched-list">
        ${rows.length === 0 ? `<div class="card muted" style="text-align:center;">لم يتم تحديد مواعيد امتحانات لهذا القسم بعد.</div>` : rows
          .map(
            (r) => `
          <button class="sched-row" type="button" onclick="SAJ.openCatalogItem('${r.id}')">
            <div class="sched-date">
              <div class="sched-day">${esc(r.day)}</div>
              <div class="sched-num">${esc(r.date)}</div>
            </div>
            <div style="flex:1;min-width:0;text-align:start;">
              <div class="module-name" style="margin-top:0;">${esc(r.titleAr)}</div>
              <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:4px;">
                <span class="badge ${r.available ? "ok" : "warn"}">${r.available ? "متاحة الآن" : "قيد الإضافة"}</span>
                ${(() => { const cd = getCountdownInfo(r, state.track); return cd ? `<span class="badge ${cd.cls}">${esc(cd.text)}</span>` : ""; })()}
                <span class="muted">${esc(trackLabel(r.tracks))}</span>

              </div>
            </div>
            <span class="chev">${ICONS.chevronLeft}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderSubjects() {
    const avail = sortByExamPriority(getAvailableSubjects(), state.track);
    if (!selectedSubject || !DATA.subjects[selectedSubject]) {
      selectedSubject = avail.length ? avail[0].id : "mental-health";
    }
    const mods = DATA.modules.filter((m) => m.subjectId === selectedSubject);
    const meta = DATA.subjects[selectedSubject];
    const activeCat = CATALOG.find((c) => c.id === selectedSubject);
    const isMh = selectedSubject === "mental-health";
    const calloutCls = isMh ? "warn" : selectedSubject === "philosophy" ? "phil" : "mh";

    return `
      <section class="page-head">
        <div class="eyebrow">${subjectsView === "schedule" ? "Exam Schedule" : esc(meta.titleEn || "")}</div>
        <h1 class="page-title">${subjectsView === "schedule" ? "جدول الامتحانات والمواد" : esc(meta.titleAr)}</h1>
        <p class="page-desc">${
          subjectsView === "schedule"
            ? "جميع مواد الفرقة الرابعة لشعب أخصائي تكنولوجيا ومعلم حاسب آلي وقسم تربية خاصة."
            : esc(meta.taglineAr || meta.descriptionAr || "")
        }</p>
      </section>

      <div class="card subject-picker-card">
        <div class="subject-picker-row">
          <div style="flex:1;min-width:200px;">
            <label class="label" for="subjPicker">اختر المادة (${avail.length} مادة متاحة)</label>
            <select id="subjPicker" class="select" onchange="SAJ.setSubject(this.value)">
              ${avail
                .map((c) => {
                  const count = DATA.modules.filter((m) => m.subjectId === c.id).length;
                  return `<option value="${c.id}" ${selectedSubject === c.id ? "selected" : ""}>${esc(c.titleAr)} — ${esc(trackLabel(c.tracks))} (${count} وحدة)</option>`;
                })
                .join("")}
            </select>
          </div>
          <div class="tabs" style="margin:0;flex:0 0 auto;">
            <button class="tab-btn ${subjectsView === "modules" ? "active" : ""}" onclick="SAJ.setSubjectsView('modules')">الوحدات</button>
            <button class="tab-btn ${subjectsView === "schedule" ? "active" : ""}" onclick="SAJ.setSubjectsView('schedule')">جدول الامتحانات</button>
          </div>
        </div>
        ${
          subjectsView === "modules"
            ? `<div class="actions-row" style="margin-top:12px;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-primary" onclick="SAJ.openSubjectExam('${selectedSubject}')">امتحان شامل لهذه المادة (90 دقيقة)</button>
                <button class="btn btn-secondary" onclick="SAJ.openCram('${selectedSubject}')">مراجعة ليلة الامتحان</button>
                ${(DATA.pastExams && DATA.pastExams.some((p) => p.subjectId === selectedSubject)) ? `<button class="btn btn-secondary" onclick="SAJ.openPastExams('${selectedSubject}')">امتحانات السنوات السابقة</button>` : ""}
                ${(DATA.formBanks && DATA.formBanks[selectedSubject] && DATA.formBanks[selectedSubject].length) ? `<button class="btn btn-secondary" onclick="SAJ.openFormBank('${selectedSubject}')">أسئلة وتدريبات Google Forms</button>` : ""}
                ${activeCat ? (() => { const cd = getCountdownInfo(activeCat, state.track); return cd ? `<span class="badge ${cd.cls}" style="align-self:center;">${ICONS.clock}<span>${esc(cd.text)}</span></span>` : ""; })() : ""}
              </div>`
            : ""
        }
      </div>

      ${
        subjectsView === "schedule"
          ? renderTrackTabs() + renderScheduleList()
          : `
            <div class="callout ${calloutCls}">
              <span class="callout-label">ملاحظة المصدر</span>
              ${esc(meta.sourceBadgeAr)}${
                isMh
                  ? " — أُعدّ هذا المحتوى كدليل دراسي أكاديمي استنادًا إلى مراجع موثوقة (WHO, APA, DSM-5-TR, Frankl)، وليس نسخة حرفية من أوراق التكليف، ولا يشجّع على التشخيص الذاتي."
                  : ""
              }
            </div>
            ${mods
              .map((m) => {
                const done = state.completed.includes(m.id);
                const qCount = DATA.questions.filter((q) => q.moduleId === m.id).length;
                return `
                  <button class="module-row" type="button" onclick="SAJ.go('module',{moduleId:'${m.id}',mode:'understand'})">
                    <div style="min-width:0;">
                      <div class="row" style="flex-wrap:wrap;gap:6px;">
                        <span class="module-code">${esc(m.code)}</span>
                        ${done ? '<span class="badge ok">مكتمل</span>' : ""}
                        <span class="muted">${m.estimatedMinutes} دقيقة · ${qCount} سؤال</span>
                      </div>
                      <div class="module-name">${esc(m.titleAr)}</div>
                      <div class="module-sub">${esc(m.subtitleAr || m.titleEn)}</div>
                    </div>
                    <span class="chev">${ICONS.chevronLeft}</span>
                  </button>
                `;
              })
              .join("")}
          `
      }
    `;
  }

  function renderUpcoming() {
    const item = CATALOG.find((c) => c.id === activePlaceholderId);
    if (!item) return renderHome();

    const examLines = [];
    if (item.examByTrack.specialist) {
      examLines.push(`أخصائي تكنولوجيا: ${item.examByTrack.specialist.day} ${item.examByTrack.specialist.date} (${item.examTime})`);
    }
    if (item.examByTrack.teacher) {
      examLines.push(`معلم حاسب آلي: ${item.examByTrack.teacher.day} ${item.examByTrack.teacher.date} (${item.examTime})`);
    }

    return `
      <div class="row-between" style="margin-bottom:14px;">
        <button class="btn btn-secondary btn-sm" onclick="SAJ.go('subjects',{view:'schedule'})">${ICONS.arrowRight}<span>الجدول والمواد</span></button>
        <span class="badge warn">قيد الإضافة</span>
      </div>

      <section class="page-head" style="padding-top:0;">
        <div class="eyebrow">${esc(item.titleEn)}</div>
        <h1 class="page-title">${esc(item.titleAr)}</h1>
        <p class="page-desc">${esc(item.summaryAr)}</p>
      </section>

      <div class="card">
        <h2 class="section-title">بيانات الامتحان</h2>
        <div class="row" style="flex-wrap:wrap;gap:6px;margin-bottom:10px;">
          <span class="badge">${esc(trackLabel(item.tracks))}</span>
          ${item.noteAr ? `<span class="badge">${esc(item.noteAr)}</span>` : ""}
        </div>
        <ul class="clean-list" style="margin-top:0;">
          ${examLines.map((line) => `<li>${esc(line)}</li>`).join("")}
        </ul>
      </div>

      <div class="card">
        <h2 class="section-title">هيكل المحتوى المجهّز للمادة</h2>
        <p class="muted" style="margin:0;">بمجرد توفر المذكرة أو المادة العلمية، ستتم إضافة الأقسام التالية داخل هذه الصفحة بنفس أسلوب المادتين المفعّلتين:</p>
        <div class="plan-grid">
          <div class="plan-item">شرح منظم (فهم)</div>
          <div class="plan-item">تعريفات ومقارنات (حفظ)</div>
          <div class="plan-item">بنك أسئلة MCQ</div>
          <div class="plan-item">بطاقات مراجعة واختبار</div>
        </div>
      </div>

      <div class="actions-row">
        <button class="btn btn-primary" onclick="SAJ.openCatalogItem('mental-health')">الصحة النفسية</button>
        <button class="btn btn-secondary" onclick="SAJ.openCatalogItem('philosophy')">الأصول الفلسفية</button>
      </div>
    `;
  }

  function renderModule() {
    const m = DATA.modules.find((item) => item.id === activeModuleId);
    if (!m) return renderSubjects();
    const done = state.completed.includes(m.id);
    const modQs = DATA.questions.filter((q) => q.moduleId === m.id);
    const accent = accentClassFor(m.subjectId);

    let body = "";
    if (moduleMode === "understand") {
      body = `
        <div class="card">
          <h2 class="section-title">نظرة عامة</h2>
          <p class="body-text">${esc(m.understand.overviewAr)}</p>
        </div>
        ${(m.understand.sections || [])
          .map(
            (s, i) => `
          <article class="card">
            <div class="row" style="margin-bottom:6px;">
              <span class="badge ${accent}">${i + 1}</span>
              ${s.titleEn ? `<span class="muted">${esc(s.titleEn)}</span>` : ""}
            </div>
            <h3 class="section-title" style="margin-top:4px;">${esc(s.titleAr)}</h3>
            <p class="body-text">${esc(s.academicContentAr)}</p>
            ${
              s.egyptianExplanationAr
                ? `<div class="callout mh"><span class="callout-label">تبسيط المفهوم</span>${esc(s.egyptianExplanationAr)}</div>`
                : ""
            }
            ${
              (s.keyPointsAr || []).length
                ? `<ul class="clean-list">${s.keyPointsAr.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`
                : ""
            }
            ${
              s.practicalExampleAr
                ? `<div class="callout phil"><span class="callout-label">مثال تطبيقي</span>${esc(s.practicalExampleAr)}</div>`
                : ""
            }
          </article>
        `
          )
          .join("")}
        ${
          m.understand.conceptRelationshipsAr
            ? `<div class="card"><h2 class="section-title">العلاقات بين المفاهيم</h2><p class="body-text">${esc(m.understand.conceptRelationshipsAr)}</p></div>`
            : ""
        }
        ${
          (m.references || []).length
            ? `<div class="card"><h2 class="section-title">المصادر والمراجع</h2>${m.references
                .map(
                  (r) => {
                    const isObj = r && typeof r === "object";
                    const title = isObj ? (r.title || "") : String(r || "");
                    const author = isObj ? (r.authorOrOrg || "") : "";
                    const url = isObj ? (r.url || "") : "";
                    return `
                <div class="ref-item">
                  <strong>${esc(title)}</strong>${author ? ` — ${esc(author)}` : ""}
                  ${url ? `<br/><a class="ref-link" href="${esc(url)}" target="_blank" rel="noopener">${esc(url)}</a>` : ""}
                </div>
              `;
                  }
                )
                .join("")}</div>`
            : ""
        }
      `;
    } else if (moduleMode === "memorize") {
      const mem = m.memorize || {};
      body = `
        ${
          (mem.definitions || []).length
            ? `<h2 class="section-title">التعريفات الأساسية</h2>` +
              mem.definitions
                .map(
                  (d) => `
                <div class="card">
                  <div class="row-between" style="flex-wrap:wrap;">
                    <strong>${esc(d.termAr)}</strong>
                    ${d.termEn ? `<span class="muted">${esc(d.termEn)}</span>` : ""}
                  </div>
                  <p class="body-text">${esc(d.definitionAr)}</p>
                  ${d.simplifiedAr ? `<div class="callout" style="margin-bottom:0;">${esc(d.simplifiedAr)}</div>` : ""}
                </div>
              `
                )
                .join("")
            : ""
        }
        ${(mem.classifications || [])
          .map(
            (c) => `
          <div class="card">
            <h3 class="section-title">${esc(c.titleAr)}</h3>
            <ul class="clean-list">${(c.items || []).map((it) => `<li>${esc(it)}</li>`).join("")}</ul>
          </div>
        `
          )
          .join("")}
        ${(mem.enumerations || [])
          .map(
            (e) => `
          <div class="card">
            <h3 class="section-title">${esc(e.titleAr)}</h3>
            <ul class="clean-list">${(e.items || []).map((it) => `<li>${esc(it)}</li>`).join("")}</ul>
          </div>
        `
          )
          .join("")}
        ${(mem.comparisons || [])
          .map(
            (cmp) => `
          <div class="card">
            <h3 class="section-title">${esc(cmp.titleAr)}</h3>
            <div class="table-wrap">
              <table class="cmp">
                <thead><tr>${(cmp.headers || []).map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
                <tbody>${(cmp.rows || [])
                  .map((r) => `<tr>${r.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`)
                  .join("")}</tbody>
              </table>
            </div>
          </div>
        `
          )
          .join("")}
        ${
          (mem.confusedConcepts || []).length
            ? `<h2 class="section-title">فروق مهمة للامتحان</h2>` +
              mem.confusedConcepts
                .map(
                  (c) => `
                <div class="card">
                  <div style="font-weight:700;font-size:14px;color:var(--warn);margin-bottom:4px;">${esc(c.conceptA)} — ${esc(c.conceptB)}</div>
                  <p class="body-text" style="margin-bottom:0;">${esc(c.differenceAr)}</p>
                </div>
              `
                )
                .join("")
            : ""
        }
        ${
          (mem.examTipsAr || []).length
            ? `<div class="callout warn"><span class="callout-label">نقاط تركيز للامتحان</span><ul class="clean-list">${mem.examTipsAr
                .map((t) => `<li style="color:var(--ink);">${esc(t)}</li>`)
                .join("")}</ul></div>`
            : ""
        }
      `;
    } else {
      body = modQs.length
        ? modQs
            .map(
              (q, qi) => `
            <div class="card" id="mq-${q.id}">
              <div class="row-between" style="margin-bottom:8px;">
                <span class="badge">سؤال ${qi + 1}</span>
                <span class="badge ${q.verificationStatus === "verified" ? "ok" : "warn"}">${
                  q.verificationStatus === "verified" ? "موثّق" : "قيد المراجعة"
                }</span>
              </div>
              <div style="font-weight:600;font-size:14.5px;line-height:1.7;margin-bottom:12px;">${esc(q.questionAr)}</div>
              ${q.optionsAr
                .map(
                  (opt, oi) => `
                <button class="option" type="button" onclick="SAJ.answerInline(this,'${q.id}',${oi},${q.correctIndex})">
                  <span class="opt-key">${["أ", "ب", "ج", "د"][oi]}</span>
                  <span>${esc(opt)}</span>
                </button>
              `
                )
                .join("")}
              <div id="mq-exp-${q.id}" style="display:none;margin-top:10px;"></div>
            </div>
          `
            )
            .join("")
        : `<div class="card muted">لا توجد أسئلة مضافة لهذه الوحدة بعد.</div>`;
    }

    const sibMods = DATA.modules
      .filter((x) => x.subjectId === m.subjectId)
      .sort((a, b) => (a.order || 0) - (b.order || 0));
    const curIdx = sibMods.findIndex((x) => x.id === m.id);
    const prevMod = curIdx > 0 ? sibMods[curIdx - 1] : null;
    const nextMod = curIdx >= 0 && curIdx < sibMods.length - 1 ? sibMods[curIdx + 1] : null;

    return `
      <div class="row-between module-topbar" style="margin-bottom:14px;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-secondary btn-sm" onclick="SAJ.go('subjects',{subject:'${m.subjectId}',view:'modules'})">${ICONS.arrowRight}<span>رجوع</span></button>
        <div class="module-top-actions">
          <button class="btn ${done ? "btn-success" : "btn-secondary"} btn-sm" onclick="SAJ.toggleComplete('${m.id}')">${
            done ? ICONS.check + "<span>مكتمل</span>" : "<span>تحديد كمكتمل</span>"
          }</button>
          ${nextMod
            ? `<button class="btn btn-primary btn-sm" onclick="SAJ.go('module',{moduleId:'${nextMod.id}',mode:'understand'})"><span>الانتقال إلى ${esc(nextMod.code)}</span>${ICONS.arrowLeft}</button>`
            : `<button class="btn btn-primary btn-sm" onclick="SAJ.openSubjectExam('${m.subjectId}')"><span>امتحان شامل للمادة</span>${ICONS.arrowLeft}</button>`
          }
        </div>
      </div>

      <section class="page-head" style="padding-top:0;">
        <div class="eyebrow">${esc(m.code)} · ${esc(m.sourceLabelAr)}</div>
        <h1 class="page-title">${esc(m.titleAr)}</h1>
        <p class="page-desc">${esc(m.subtitleAr || m.titleEn)}</p>
      </section>

      ${m.disclaimerAr ? `<div class="callout warn">${esc(m.disclaimerAr)}</div>` : ""}

      <div class="tabs">
        <button class="tab-btn ${moduleMode === "understand" ? "active" : ""}" onclick="SAJ.setModuleMode('understand')">فهم</button>
        <button class="tab-btn ${moduleMode === "memorize" ? "active" : ""}" onclick="SAJ.setModuleMode('memorize')">حفظ</button>
        <button class="tab-btn ${moduleMode === "test" ? "active" : ""}" onclick="SAJ.setModuleMode('test')">اختبر (${modQs.length})</button>
      </div>

      ${body}

      <div class="module-footer-nav">
        <button class="btn ${done ? "btn-success" : "btn-secondary"}" onclick="SAJ.toggleComplete('${m.id}')">${
          done ? ICONS.check + "<span>مكتمل</span>" : "<span>تحديد كمكتمل</span>"
        }</button>
        <div class="module-footer-links">
          ${prevMod
            ? `<button class="btn btn-secondary" onclick="SAJ.go('module',{moduleId:'${prevMod.id}',mode:'understand'})">${ICONS.arrowRight}<span>${esc(prevMod.code)}</span></button>`
            : ""
          }
          ${nextMod
            ? `<button class="btn btn-primary" onclick="SAJ.go('module',{moduleId:'${nextMod.id}',mode:'understand'})"><span>الانتقال إلى ${esc(nextMod.code)}: ${esc(nextMod.titleAr)}</span>${ICONS.arrowLeft}</button>`
            : `<button class="btn btn-primary" onclick="SAJ.openSubjectExam('${m.subjectId}')"><span>انتهى آخر فصل — ابدأ امتحان شامل للمادة</span>${ICONS.arrowLeft}</button>`
          }
        </div>
      </div>
    `;
  }

  function renderFlashcards() {
    const cards = getFlashcards(fcFilter);
    if (fcIdx >= cards.length) fcIdx = 0;
    const c = cards[fcIdx];
    return `
      <section class="page-head">
        <div class="eyebrow">Active Recall</div>
        <h1 class="page-title">بطاقات المراجعة السريعة</h1>
        <p class="page-desc">تتضمن بطاقات جميع المواد المفعّلة حاليًا. اضغط على البطاقة لعرض الإجابة.</p>
      </section>

      <div class="tabs">
        <button class="tab-btn ${fcFilter === "all" ? "active" : ""}" onclick="SAJ.setFcFilter('all')">الكل</button>
        ${getAvailableSubjects()
          .map(
            (c) =>
              `<button class="tab-btn ${fcFilter === c.id ? "active" : ""}" onclick="SAJ.setFcFilter('${c.id}')">${esc(shortSubjectTitle(c.id))}</button>`
          )
          .join("")}
      </div>

      <div class="row-between" style="padding:0 2px;">
        <span class="muted">بطاقة ${fcIdx + 1} من ${cards.length}</span>
        <span class="badge">${esc(c.moduleCode)}</span>
      </div>

      <button class="flashcard ${fcFlipped ? "flipped" : ""}" type="button" onclick="SAJ.flipCard()">
        <span class="badge ${fcFlipped ? "mh" : ""}">${fcFlipped ? "الإجابة" : "المصطلح"}</span>
        <div class="fc-main">${fcFlipped ? esc(c.back) : esc(c.front)}</div>
        ${fcFlipped && c.simple ? `<div class="muted" style="max-width:520px;line-height:1.65;">${esc(c.simple)}</div>` : ""}
        ${!fcFlipped && c.frontEn ? `<div class="muted">${esc(c.frontEn)}</div>` : ""}
        <div class="muted" style="margin-top:16px;font-size:11.5px;">${esc(c.moduleTitle)}</div>
      </button>

      <div class="actions-row">
        <button class="btn btn-secondary" onclick="SAJ.stepCard(-1)">${ICONS.arrowRight}<span>السابقة</span></button>
        <button class="btn btn-primary" onclick="SAJ.stepCard(1)"><span>التالية</span>${ICONS.arrowLeft}</button>
      </div>
    `;
  }

  function renderExam() {
    if (examResult) {
      const grade =
        examResult.accuracy >= 85 ? "امتياز" :
        examResult.accuracy >= 75 ? "جيد جدًا" :
        examResult.accuracy >= 65 ? "جيد" :
        examResult.accuracy >= 50 ? "مقبول" : "يحتاج مراجعة";
      return `
        <div class="card" style="text-align:center;">
          <span class="badge ${examResult.accuracy >= 65 ? "ok" : "warn"}">${examResult.mode === "official" ? "نتيجة محاكاة الامتحان الرسمي" : "نتيجة الاختبار"} · ${grade}</span>
          <div class="score-big">${examResult.accuracy}%</div>
          <p class="muted" style="margin:0 0 16px;">إجابات صحيحة: <strong>${examResult.correct}</strong> من <strong>${examResult.total}</strong> · الزمن المستغرق: <strong>${formatTime(examResult.timeTakenSec || 0)}</strong> · +${examResult.pts} نقطة</p>
          <div class="actions-row">
            <button class="btn btn-primary" onclick="SAJ.clearExamResult()">اختبار جديد</button>
            <button class="btn btn-secondary" onclick="SAJ.clearExamResult();SAJ.go('home')">الرئيسية</button>
          </div>
        </div>

        <h2 class="section-title">مراجعة الإجابات</h2>
        ${examResult.details
          .map(
            (d, i) => `
          <div class="card" style="border-inline-start:3px solid ${d.ok ? "var(--ok)" : "var(--err)"};">
            <div class="row-between" style="margin-bottom:8px;">
              <span class="badge">سؤال ${i + 1}</span>
              <span class="badge ${d.ok ? "ok" : "err"}">${d.ok ? "صحيحة" : "خاطئة"}</span>
            </div>
            <div style="font-weight:600;font-size:14px;margin-bottom:8px;">${esc(d.q.questionAr)}</div>
            <div class="muted" style="margin-bottom:4px;">إجابتك: <strong style="color:var(--ink);">${
              d.picked !== undefined ? esc(d.q.dispOptions[d.picked]) : "لم يتم الاختيار"
            }</strong></div>
            <div style="font-size:13px;color:var(--ok);margin-bottom:8px;">الإجابة الصحيحة: <strong>${esc(
              d.q.dispOptions[d.q.dispCorrect]
            )}</strong></div>
            <div class="callout" style="margin:0;">${esc(d.q.explanationAr)}<div class="muted" style="margin-top:4px;">المصدر: ${esc(
              d.q.sourceReference
            )}</div></div>
          </div>
        `
          )
          .join("")}
      `;
    }

    if (examSession) {
      const es = examSession;
      const q = es.questions[es.cur];
      const picked = es.answers[es.cur];
      const flagged = Boolean(es.flags[es.cur]);

      return `
        <div class="card row-between" style="padding:12px 16px;flex-wrap:wrap;gap:8px;">
          <div>
            <strong style="font-size:14px;">السؤال ${es.cur + 1} من ${es.questions.length}</strong>
            <div class="muted" style="font-size:12px;">${es.mode === "official" ? "محاكاة الامتحان الرسمي (90 دقيقة)" : "اختبار تدريبي"} · تمت الإجابة: ${Object.keys(es.answers).length}/${es.questions.length}</div>
          </div>
          <span class="badge ${es.remaining < 600 ? "err" : ""}">
            <span class="timer">${ICONS.clock}<span id="timerVal">${formatTime(es.remaining)}</span></span>
          </span>
        </div>

        <div class="card">
          <div class="row-between" style="margin-bottom:12px;">
            <span class="badge ${accentClassFor(q.subjectId)}">${esc(shortSubjectTitle(q.subjectId))}</span>
            <button class="btn btn-sm ${flagged ? "btn-primary" : "btn-secondary"}" onclick="SAJ.toggleFlag()">
              ${ICONS.flag}<span>${flagged ? "مُعلّم للمراجعة" : "تعليم"}</span>
            </button>
          </div>
          <div style="font-weight:600;font-size:15px;line-height:1.75;margin-bottom:14px;">${esc(q.questionAr)}</div>
          ${q.dispOptions
            .map(
              (opt, i) => `
            <button class="option ${picked === i ? "selected" : ""}" type="button" onclick="SAJ.selectExamOption(${i})">
              <span class="opt-key">${["أ", "ب", "ج", "د"][i]}</span>
              <span>${esc(opt)}</span>
            </button>
          `
            )
            .join("")}
          <div class="actions-row" style="margin-top:14px;">
            <button class="btn btn-secondary" ${es.cur === 0 ? "disabled" : ""} onclick="SAJ.jumpExam(${es.cur - 1})">${ICONS.arrowRight}<span>السابق</span></button>
            ${
              es.cur < es.questions.length - 1
                ? `<button class="btn btn-primary" onclick="SAJ.jumpExam(${es.cur + 1})"><span>التالي</span>${ICONS.arrowLeft}</button>`
                : `<button class="btn btn-success" onclick="SAJ.submitExam(false)">تسليم الاختبار</button>`
            }
          </div>
        </div>

        <div class="card">
          <div class="row-between">
            <span class="muted">خريطة الأسئلة</span>
            <button class="btn btn-danger btn-sm" onclick="SAJ.submitExam(false)">إنهاء وتسليم</button>
          </div>
          <div class="q-grid">
            ${es.questions
              .map((_, i) => {
                const cls = ["q-dot"];
                if (i === es.cur) cls.push("current");
                if (es.flags[i]) cls.push("flagged");
                else if (es.answers[i] !== undefined) cls.push("answered");
                return `<button class="${cls.join(" ")}" type="button" onclick="SAJ.jumpExam(${i})">${i + 1}</button>`;
              })
              .join("")}
          </div>
        </div>
      `;
    }

    const availSubjects = sortByExamPriority(getAvailableSubjects(), state.track);
    const isOfficial = examConfig.mode === "official";
    const activeMockSubj = examConfig.subject === "all" && availSubjects[0] ? availSubjects[0].id : examConfig.subject;
    const mockBankCount = (DATA.mockExams && DATA.mockExams[activeMockSubj] ? DATA.mockExams[activeMockSubj].length : 0);
    const subjPracticeCount = DATA.questions.filter((q) => q.subjectId === activeMockSubj).length;

    return `
      <section class="page-head">
        <div class="eyebrow">Exam Simulator</div>
        <h1 class="page-title">محاكي الاختبارات</h1>
        <p class="page-desc">اختر بين محاكاة الامتحان الرسمي (60 سؤال · ساعة ونص) أو اختبار تدريبي سريع.</p>
      </section>

      <div class="tabs" aria-label="نوع الاختبار" style="margin-bottom:14px;">
        <button class="tab-btn ${isOfficial ? "active" : ""}" onclick="SAJ.setExamConfig('mode','official')">محاكاة الامتحان الرسمي (90 دقيقة)</button>
        <button class="tab-btn ${!isOfficial ? "active" : ""}" onclick="SAJ.setExamConfig('mode','quick')">تدريب سريع</button>
      </div>

      ${
        isOfficial
          ? `<div class="card">
              <div class="callout" style="margin-top:0;">
                <span class="callout-label">نظام المحاكاة الرسمية</span>
                المدة: <strong>ساعة ونص (90 دقيقة · 1:30:00)</strong> — نفس زمن الامتحان الرسمي، مع خريطة أسئلة، تعليم للمراجعة، وتسليم تلقائي عند انتهاء الوقت. بنك المحاكاة (60 سؤال) منفصل عن أسئلة الشرح الـ4 بكل وحدة.
              </div>
              <div class="field">
                <label class="label" for="examSubj">المادة</label>
                <select id="examSubj" class="select" onchange="SAJ.setExamConfig('subject', this.value)">
                  ${availSubjects
                    .map((c) => {
                      const mc = (DATA.mockExams && DATA.mockExams[c.id] ? DATA.mockExams[c.id].length : 0);
                      const qc = DATA.questions.filter((q) => q.subjectId === c.id).length;
                      const label = mc >= 60 ? `${mc} سؤال رسمي` : `${mc > 0 ? mc : qc} سؤال متاح حاليًا`;
                      return `<option value="${c.id}" ${activeMockSubj === c.id ? "selected" : ""}>${esc(shortSubjectTitle(c.id))} (${label})</option>`;
                    })
                    .join("")}
                </select>
              </div>
              <p class="muted" style="font-size:13px;margin:0 0 14px;">
                ${
                  mockBankCount >= 60
                    ? `جاهز: <strong>60 سؤال رسمي منفصل</strong> لهذه المادة بزمن <strong>1:30:00</strong>.`
                    : `حالة البنك لهذه المادة: <strong>${mockBankCount}/60</strong> في بنك المحاكاة الرسمي المنفصل. يمكنك بدء جلسة مؤقتة بـ <strong>90 دقيقة</strong> حاليًا من الأسئلة المتاحة (${subjPracticeCount} سؤال) لحين اكتمال بنك الـ60 سؤال.`
                }
              </p>
              <button class="btn btn-primary btn-full" onclick="SAJ.startExam()">ابدأ محاكاة الامتحان (1:30:00)</button>
            </div>`
          : `<div class="card">
              <div class="field">
                <label class="label" for="examSubj">المادة</label>
                <select id="examSubj" class="select" onchange="SAJ.setExamConfig('subject', this.value)">
                  <option value="all" ${examConfig.subject === "all" ? "selected" : ""}>جميع المواد المفعّلة (${DATA.questions.length} سؤال)</option>
                  ${availSubjects
                    .map((c) => {
                      const cnt = DATA.questions.filter((q) => q.subjectId === c.id).length;
                      return `<option value="${c.id}" ${examConfig.subject === c.id ? "selected" : ""}>${esc(shortSubjectTitle(c.id))} (${cnt} سؤال)</option>`;
                    })
                    .join("")}
                </select>
              </div>

              <div class="actions-row" style="margin-bottom:14px;">
                <div>
                  <label class="label" for="examCount">عدد الأسئلة</label>
                  <select id="examCount" class="select" onchange="SAJ.setExamConfig('count', this.value)">
                    ${[5, 10, 15, 20, 30, 60]
                      .map((n) => `<option value="${n}" ${examConfig.count === n ? "selected" : ""}>${n} سؤال</option>`)
                      .join("")}
                  </select>
                </div>
                <div>
                  <label class="label" for="examMinutes">المدة</label>
                  <select id="examMinutes" class="select" onchange="SAJ.setExamConfig('minutes', this.value)">
                    ${[5, 10, 15, 20, 30, 90]
                      .map((n) => `<option value="${n}" ${examConfig.minutes === n ? "selected" : ""}>${n} دقيقة</option>`)
                      .join("")}
                  </select>
                </div>
              </div>

              <button class="btn btn-primary btn-full" onclick="SAJ.startExam()">ابدأ الاختبار</button>
            </div>`
      }

      ${
        state.attempts.length
          ? `<div class="card">
              <h2 class="section-title">سجل المحاولات</h2>
              ${state.attempts
                .slice(0, 5)
                .map(
                  (a) => `
                <div class="row-between" style="padding:10px 0;border-bottom:1px solid var(--border);font-size:13.5px;">
                  <span>${a.subject === "all" ? "اختبار شامل" : esc(shortSubjectTitle(a.subject))} (${a.correct}/${a.total})</span>
                  <span class="badge ${a.accuracy >= 70 ? "ok" : "warn"}">${a.accuracy}%</span>
                </div>
              `
                )
                .join("")}
            </div>`
          : ""
      }
    `;
  }

  function runSearch(q, subj) {
    const clean = q.trim().toLowerCase();
    if (clean.length < 2) return [];
    const terms = clean.split(/\s+/).filter((t) => t.length >= 2);
    const hits = [];
    for (const m of DATA.modules) {
      if (subj !== "all" && m.subjectId !== subj) continue;
      for (const s of (m.understand && m.understand.sections) || []) {
        const hay = `${s.titleAr} ${s.academicContentAr} ${s.egyptianExplanationAr || ""}`.toLowerCase();
        let score = 0;
        for (const t of terms) if (hay.includes(t)) score += 1;
        if (score > 0) {
          hits.push({
            score,
            moduleId: m.id,
            code: m.code,
            subjectId: m.subjectId,
            title: s.titleAr,
            snippet: (s.egyptianExplanationAr || s.academicContentAr).slice(0, 210),
            source: m.sourceLabelAr,
          });
        }
      }
      for (const d of (m.memorize && m.memorize.definitions) || []) {
        const hay = `${d.termAr} ${d.definitionAr} ${d.simplifiedAr || ""}`.toLowerCase();
        let score = 0;
        for (const t of terms) if (hay.includes(t)) score += 1;
        if (score > 0) {
          hits.push({
            score: score + 0.5,
            moduleId: m.id,
            code: m.code,
            subjectId: m.subjectId,
            title: `تعريف: ${d.termAr}`,
            snippet: d.definitionAr.slice(0, 210),
            source: m.sourceLabelAr,
          });
        }
      }
    }
    return hits.sort((a, b) => b.score - a.score).slice(0, 10);
  }

  function renderSearchList() {
    if (searchQuery.trim().length < 2) {
      return `<div class="card muted" style="text-align:center;">ابحث بكلمة مثل: التوافق النفسي، العصاب، أفلاطون، جون ديوي، المستودعات الرقمية، TRUST، SCORM.</div>`;
    }
    const results = runSearch(searchQuery, searchSubject);
    if (!results.length) {
      return `<div class="card muted" style="text-align:center;">لا توجد نتائج مطابقة لعبارة "${esc(searchQuery)}".</div>`;
    }
    return results
      .map(
        (r) => `
      <button class="module-row" type="button" style="display:block;" onclick="SAJ.go('module',{moduleId:'${r.moduleId}',mode:'understand'})">
        <div class="row-between" style="margin-bottom:6px;">
          <span class="badge ${accentClassFor(r.subjectId)}">${esc(r.code)}</span>
          <span class="muted">${esc(r.source)}</span>
        </div>
        <div class="module-name">${esc(r.title)}</div>
        <div class="module-sub">${esc(r.snippet)}...</div>
      </button>
    `
      )
      .join("");
  }

  function renderSearch() {
    return `
      <section class="page-head">
        <div class="eyebrow">Grounded Search</div>
        <h1 class="page-title">البحث الموثّق في المنهج</h1>
        <p class="page-desc">يبحث مباشرة داخل الوحدات والتعريفات المفعّلة ويعرض مقتطفات مرتبطة بمصدرها الأصلي.</p>
      </section>

      <div class="card">
        <input class="input" type="search" placeholder="اكتب مصطلحًا أو مفهومًا للبحث..." value="${esc(searchQuery)}" oninput="SAJ.onSearchInput(this.value)" />
        <div class="tabs" style="margin-top:12px;margin-bottom:0;">
          <button class="tab-btn ${searchSubject === "all" ? "active" : ""}" onclick="SAJ.setSearchSubject('all')">الكل</button>
          ${getAvailableSubjects()
            .map(
              (c) =>
                `<button class="tab-btn ${searchSubject === c.id ? "active" : ""}" onclick="SAJ.setSearchSubject('${c.id}')">${esc(shortSubjectTitle(c.id))}</button>`
            )
            .join("")}
        </div>
      </div>

      <div id="searchResults">${renderSearchList()}</div>
    `;
  }

  function renderCram() {
    const subjId = activeCramSubject || selectedSubject || "mental-health";
    const cat = CATALOG.find((c) => c.id === subjId);
    const subj = DATA.subjects[subjId];
    if (!subj) {
      return `<div class="card muted" style="text-align:center;">المحتوى غير متاح بعد لهذه المادة.</div>`;
    }
    const mods = DATA.modules
      .filter((m) => m.subjectId === subjId)
      .sort((a, b) => (a.order || 0) - (b.order || 0));
    const cd = cat ? getCountdownInfo(cat, state.track) : null;

    return `
      <div class="row-between" style="margin-bottom:12px;flex-wrap:wrap;gap:8px;">
        <button class="btn btn-secondary btn-sm" onclick="SAJ.go('home')">${ICONS.arrowRight}<span>الرئيسية</span></button>
        <div class="row" style="gap:8px;flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" onclick="SAJ.openCatalogItem('${subjId}')">كل الوحدات</button>
          <button class="btn btn-secondary btn-sm" onclick="SAJ.openSubjectExam('${subjId}')">امتحان شامل (90 دقيقة)</button>
          <button class="btn btn-primary btn-sm" onclick="window.print()">طباعة / حفظ PDF</button>
        </div>
      </div>

      <section class="page-head">
        <div class="eyebrow">Night-Before Review · مراجعة ليلة الامتحان</div>
        <h1 class="page-title">${esc(subj.titleAr)}</h1>
        <p class="page-desc">
          ملخص مركز لكل فصل مستخلص مباشرة من المادة العلمية الرسمية (${mods.length} وحدات)
          ${cat ? ` · امتحان ${esc(examSummaryFor(cat, state.track))} (${esc(cat.examTime || "1:00 – 2:30")})` : ""}
        </p>
        ${cd ? `<div style="margin-top:8px;"><span class="badge ${cd.cls}">${ICONS.clock}<span>${esc(cd.text)}</span></span></div>` : ""}
      </section>

      <div class="card" style="padding:12px 14px;margin-bottom:16px;">
        <div class="muted" style="font-size:12px;margin-bottom:8px;">انتقال سريع للفصل:</div>
        <div class="row" style="flex-wrap:wrap;gap:6px;">
          ${mods
            .map(
              (m, i) =>
                `<a class="tab-btn" href="#cram-${esc(m.id)}" style="text-decoration:none;">${i + 1}. ${esc(m.code || "وحدة")}</a>`
            )
            .join("")}
        </div>
      </div>

      ${mods
        .map((m, i) => {
          const overview = (m.understand && m.understand.overviewAr) || m.subtitleAr || "";
          const defs = (m.memorize && Array.isArray(m.memorize.definitions)) ? m.memorize.definitions : [];
          const tips = (m.memorize && Array.isArray(m.memorize.examTipsAr)) ? m.memorize.examTipsAr : [];
          const comparisons = (m.memorize && Array.isArray(m.memorize.comparisons)) ? m.memorize.comparisons : [];
          const keyPts = [];
          for (const sec of (m.understand && m.understand.sections) || []) {
            if (Array.isArray(sec.keyPointsAr)) {
              for (const kp of sec.keyPointsAr) {
                if (kp && keyPts.length < 10) keyPts.push(kp);
              }
            }
          }
          return `
            <article class="card" id="cram-${esc(m.id)}" style="margin-bottom:16px;">
              <div class="row-between" style="flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                <span class="badge ${accentClassFor(subjId)}">${esc(m.code || "فصل " + (i + 1))}</span>
                <button class="btn btn-secondary btn-sm" onclick="SAJ.go('module',{moduleId:'${m.id}',mode:'understand'})">الشرح الكامل</button>
              </div>
              <h2 class="section-title" style="margin-top:0;">${esc(m.titleAr)}</h2>
              ${overview ? `<p style="font-size:14px;line-height:1.75;margin:0 0 12px;"><strong>خلاصة الفصل:</strong> ${esc(overview)}</p>` : ""}

              ${
                defs.length
                  ? `<div style="margin-bottom:12px;">
                      <div style="font-weight:700;font-size:13.5px;margin-bottom:6px;">أهم التعريفات</div>
                      <ul style="margin:0;padding-inline-start:18px;font-size:13.5px;line-height:1.7;">
                        ${defs
                          .slice(0, 6)
                          .map((d) => `<li><strong>${esc(d.termAr)}:</strong> ${esc(d.definitionAr || d.simplifiedAr || "")}</li>`)
                          .join("")}
                      </ul>
                    </div>`
                  : ""
              }

              ${
                keyPts.length
                  ? `<div style="margin-bottom:12px;">
                      <div style="font-weight:700;font-size:13.5px;margin-bottom:6px;">أهم النقاط</div>
                      <ul style="margin:0;padding-inline-start:18px;font-size:13.5px;line-height:1.7;">
                        ${keyPts.map((kp) => `<li>${esc(kp)}</li>`).join("")}
                      </ul>
                    </div>`
                  : ""
              }

              ${
                tips.length
                  ? `<div class="callout" style="margin:0 0 10px;">
                      <span class="callout-label">نقاط امتحانية مهمة</span>
                      <ul style="margin:4px 0 0;padding-inline-start:18px;font-size:13.5px;line-height:1.65;">
                        ${tips.map((t) => `<li>${esc(typeof t === "string" ? t : (t.textAr || t.tipAr || JSON.stringify(t)))}</li>`).join("")}
                      </ul>
                    </div>`
                  : ""
              }

              ${
                comparisons.length
                  ? `<div class="muted" style="font-size:12.5px;">يتضمن هذا الفصل <strong>${comparisons.length}</strong> مقارنة — راجع جدولها كاملًا من زر «الشرح الكامل».</div>`
                  : ""
              }
            </article>
          `;
        })
        .join("")}
    `;
  }

  function renderFormBank() {
    const subjId = activeFormBankSubject || selectedSubject;
    const subj = DATA.subjects[subjId];
    const bank = (DATA.formBanks && DATA.formBanks[subjId]) || [];
    if (!subj || !bank.length) {
      return `<div class="card muted" style="text-align:center;">لا يوجد بنك تدريبات معتمد منفصل لهذه المادة حاليًا.</div>`;
    }
    const chapters = [];
    for (const q of bank) {
      if (q.chapterAr && !chapters.includes(q.chapterAr)) chapters.push(q.chapterAr);
    }
    const shown = formBankChapter === "all" ? bank : bank.filter((q) => q.chapterAr === formBankChapter);
    let answered = 0;
    let correct = 0;
    for (const q of shown) {
      if (formBankAnswers[q.id] !== undefined) {
        answered++;
        if (formBankAnswers[q.id] === q.correctIndex) correct++;
      }
    }
    const pct = shown.length ? Math.round((answered / shown.length) * 100) : 0;

    return `
      <div class="actions-row" style="justify-content:space-between;align-items:center;margin-bottom:14px;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-secondary btn-sm" onclick="SAJ.openCatalogItem('${subjId}')">العودة إلى وحدات المادة</button>
        <div class="actions-row" style="gap:8px;flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" onclick="SAJ.resetFormBank()">إعادة التعيين</button>
          <button class="btn btn-primary btn-sm" onclick="SAJ.openSubjectExam('${subjId}')">امتحان شامل (90 دقيقة)</button>
        </div>
      </div>

      <section class="page-head">
        <div class="eyebrow">Google Forms · أسئلة وتدريبات Google Forms</div>
        <h1 class="page-title">${esc(subj.titleAr)}</h1>
        <p class="page-desc">
          أسئلة وتدريبات Google Forms مقسمة حسب الفصول عشان تراجع فصل فصل براحتك (منفصلة عن أسئلة الوحدات وامتحان الـ60 سؤال الشامل).
        </p>
      </section>

      <div class="card" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <div style="font-size:13.5px;font-weight:700;">تصفية حسب الفصل</div>
          <div class="muted" style="font-size:13px;">تمت الإجابة: <strong>${answered}/${shown.length}</strong> · صحيح: <strong>${correct}</strong></div>
        </div>
        <div class="progress-track" style="height:5px;margin-bottom:12px;">
          <div class="progress-bar" style="width:${pct}%"></div>
        </div>
        <div class="actions-row" style="gap:6px;flex-wrap:wrap;">
          <button class="btn btn-sm ${formBankChapter === "all" ? "btn-primary" : "btn-secondary"}" onclick="SAJ.setFormBankChapter('all')">الكل</button>
          ${chapters
            .map((ch) => {
              const cnt = bank.filter((q) => q.chapterAr === ch).length;
              return `<button class="btn btn-sm ${formBankChapter === ch ? "btn-primary" : "btn-secondary"}" onclick="SAJ.setFormBankChapter('${ch.replace(/'/g, "\'")}')">${esc(ch)}</button>`;
            })
            .join("")}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:12px;">
        ${shown
          .map((q, idx) => {
            const chosen = formBankAnswers[q.id];
            const isDone = chosen !== undefined;
            const isCorrect = isDone && chosen === q.correctIndex;
            return `
              <article class="card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
                  <span class="badge">${esc(q.chapterAr || "عام")}</span>
                  <span class="muted" style="font-size:12px;">سؤال ${idx + 1} من ${shown.length}</span>
                </div>
                <p style="font-weight:700;font-size:15px;line-height:1.7;margin:0 0 10px;">${esc(q.questionAr)}</p>
                <div style="display:flex;flex-direction:column;gap:6px;">
                  ${q.optionsAr
                    .map((opt, oi) => {
                      const letters = ["أ", "ب", "ج", "د"];
                      let cls = "option";
                      if (isDone) {
                        if (oi === q.correctIndex) cls += " correct";
                        else if (oi === chosen) cls += " wrong";
                      }
                      return `<button class="${cls}" ${isDone ? "disabled" : ""} onclick="SAJ.answerFormBank('${q.id}', ${oi})"><span class="opt-key">${letters[oi] || oi + 1}</span><span>${esc(opt)}</span></button>`;
                    })
                    .join("")}
                </div>
                ${
                  isDone
                    ? `<div class="callout ${isCorrect ? "ok" : "warn"}" style="margin-top:10px;margin-bottom:0;">
                        <span class="callout-label">${isCorrect ? "إجابة صحيحة" : "إجابة غير صحيحة"}</span>
                        ${esc(q.explanationAr || "")}
                      </div>`
                    : ""
                }
              </article>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderPastExams() {
    const exams = DATA.pastExams || [];
    if (activePastExamId) {
      const ex = exams.find((x) => x.id === activePastExamId);
      if (ex) return renderPastExamDetail(ex);
    }

    const subjects = [];
    for (const ex of exams) {
      if (!subjects.some((s) => s.id === ex.subjectId)) {
        subjects.push({ id: ex.subjectId, titleAr: ex.subjectTitleAr });
      }
    }
    const list = pastExamFilter === "all" ? exams : exams.filter((x) => x.subjectId === pastExamFilter);

    return `
      <section class="page-head">
        <div class="eyebrow">Past Exams · امتحانات السنوات السابقة</div>
        <h1 class="page-title">امتحانات السنوات السابقة</h1>
        <p class="page-desc">
          امتحانات فعلية سابقة بالاختيارات التفاعلية (مع تصحيح فوري وتفسير لكل سؤال) والأسئلة المقالية بإجاباتها النموذجية.
        </p>
      </section>

      <div class="card" style="margin-bottom:16px;">
        <div class="actions-row" style="gap:6px;flex-wrap:wrap;">
          <button class="btn btn-sm ${pastExamFilter === "all" ? "btn-primary" : "btn-secondary"}" onclick="SAJ.setPastExamFilter('all')">الكل</button>
          ${subjects
            .map(
              (s) => `<button class="btn btn-sm ${pastExamFilter === s.id ? "btn-primary" : "btn-secondary"}" onclick="SAJ.setPastExamFilter('${s.id}')">${esc(s.titleAr)}</button>`
            )
            .join("")}
        </div>
      </div>

      <div class="subjects-grid">
        ${list
          .map((ex) => {
            const mcqsCount = (ex.mcqs || []).length;
            const essaysCount = (ex.essays || []).length;
            return `
              <article class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
                    <span class="badge">${esc(ex.subjectTitleAr)}</span>
                    <span class="muted" style="font-size:12px;">${esc(ex.dateAr || "")}</span>
                  </div>
                  <h2 style="font-size:16px;font-weight:700;margin:0 0 6px;line-height:1.5;">${esc(ex.titleAr)}</h2>
                  <p class="muted" style="font-size:13px;margin:0 0 6px;">${esc(ex.instructorAr || "")}${ex.courseCode ? ` · كود ${esc(ex.courseCode)}` : ""}</p>
                  <p class="muted" style="font-size:12.5px;margin:0;">
                    ${mcqsCount ? `<strong>${mcqsCount}</strong> اختيار من متعدد` : ""}${mcqsCount && essaysCount ? " · " : ""}${essaysCount ? `<strong>${essaysCount}</strong> سؤال مقالي بإجابة نموذجية` : ""}
                  </p>
                </div>
                <button class="btn btn-primary btn-full" onclick="SAJ.openPastExam('${ex.id}')">${mcqsCount ? "ابدأ الامتحان والمقالي" : "فتح الأسئلة المقالية"}</button>
              </article>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderPastExamDetail(ex) {
    const mcqs = ex.mcqs || [];
    const essays = ex.essays || [];
    let answered = 0;
    let correct = 0;
    for (const q of mcqs) {
      if (pastExamAnswers[q.id] !== undefined) {
        answered++;
        if (pastExamAnswers[q.id] === q.correctIndex) correct++;
      }
    }
    const pct = mcqs.length ? Math.round((answered / mcqs.length) * 100) : 0;
    const letters = ["أ", "ب", "ج", "د"];

    return `
      <div class="actions-row" style="justify-content:space-between;align-items:center;margin-bottom:14px;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-secondary btn-sm" onclick="SAJ.openPastExams()">العودة إلى قائمة الامتحانات</button>
        <button class="btn btn-secondary btn-sm" onclick="SAJ.resetPastExam()">إعادة المحاولة</button>
      </div>

      <section class="page-head">
        <div class="eyebrow">${esc(ex.subjectTitleAr)}${ex.courseCode ? ` · ${esc(ex.courseCode)}` : ""}</div>
        <h1 class="page-title">${esc(ex.titleAr)}</h1>
        <p class="page-desc">
          ${esc(ex.facultyAr || "")}${ex.dateAr ? ` · ${esc(ex.dateAr)}` : ""}${ex.durationAr ? ` · الزمن: ${esc(ex.durationAr)}` : ""}${ex.instructorAr ? ` · ${esc(ex.instructorAr)}` : ""}
        </p>
        ${ex.notesAr ? `<p class="muted" style="font-size:13px;margin:4px 0 0;">${esc(ex.notesAr)}</p>` : ""}
      </section>

      ${
        mcqs.length
          ? `
        <div class="card" style="margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <div style="font-size:14px;font-weight:700;">أسئلة الاختيار من متعدد (${mcqs.length})</div>
            <div class="muted" style="font-size:13px;">تمت الإجابة: <strong>${answered}/${mcqs.length}</strong> · صحيح: <strong>${correct}</strong></div>
          </div>
          <div class="progress-track" style="height:5px;">
            <div class="progress-bar" style="width:${pct}%"></div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:24px;">
          ${mcqs
            .map((q, idx) => {
              const chosen = pastExamAnswers[q.id];
              const isDone = chosen !== undefined;
              const isCorrect = isDone && chosen === q.correctIndex;
              return `
                <article class="card">
                  <div class="muted" style="font-size:12px;margin-bottom:6px;">سؤال ${idx + 1} من ${mcqs.length}</div>
                  <p style="font-weight:700;font-size:15px;line-height:1.7;margin:0 0 10px;">${esc(q.questionAr)}</p>
                  <div style="display:flex;flex-direction:column;gap:6px;">
                    ${q.optionsAr
                      .map((opt, oi) => {
                        let cls = "option";
                        if (isDone) {
                          if (oi === q.correctIndex) cls += " correct";
                          else if (oi === chosen) cls += " wrong";
                        }
                        return `<button class="${cls}" ${isDone ? "disabled" : ""} onclick="SAJ.answerPastExam('${q.id}', ${oi})"><span class="opt-key">${letters[oi] || oi + 1}</span><span>${esc(opt)}</span></button>`;
                      })
                      .join("")}
                  </div>
                  ${
                    isDone
                      ? `<div class="callout ${isCorrect ? "ok" : "warn"}" style="margin-top:10px;margin-bottom:0;">
                          <span class="callout-label">${isCorrect ? "إجابة صحيحة" : "إجابة غير صحيحة"}</span>
                          ${esc(q.explanationAr || "")}
                        </div>`
                      : ""
                  }
                </article>
              `;
            })
            .join("")}
        </div>
      `
          : ""
      }

      ${
        essays.length
          ? `
        <h2 class="section-title" style="margin-bottom:10px;">الأسئلة المقالية والإجابات النموذجية (${essays.length})</h2>
        <div style="display:flex;flex-direction:column;gap:12px;">
          ${essays
            .map((es, idx) => {
              const isOpen = !!pastEssayOpen[es.id];
              return `
                <article class="card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
                    <span class="badge">${esc(es.groupAr || `سؤال ${idx + 1}`)}</span>
                    <button class="btn btn-sm ${isOpen ? "btn-primary" : "btn-secondary"}" onclick="SAJ.togglePastEssay('${es.id}')">${isOpen ? "إخفاء الإجابة" : "إظهار الإجابة النموذجية"}</button>
                  </div>
                  <p style="font-weight:700;font-size:15px;line-height:1.7;margin:0;">${esc(es.questionAr)}</p>
                  ${
                    isOpen
                      ? `<div class="callout" style="margin-top:12px;margin-bottom:0;white-space:pre-line;line-height:1.85;">
                          <span class="callout-label">الإجابة النموذجية</span>
                          ${esc(es.answerAr || "")}
                          ${
                            es.table
                              ? `<div class="table-wrap" style="margin-top:10px;">
                                  <table class="cmp">
                                    <thead><tr>${es.table.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
                                    <tbody>${es.table.rows.map((r) => `<tr>${r.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
                                  </table>
                                </div>`
                              : ""
                          }
                        </div>`
                      : ""
                  }
                </article>
              `;
            })
            .join("")}
        </div>
      `
          : ""
      }
    `;
  }


  let matchState = {
    subjectId: null,
    pairs: [],
    orderA: [],
    orderB: [],
    selectedA: null,
    matched: {},
    errors: 0,
    wrongId: null,
    feedback: "اضغط على أي مصطلح من العمود (أ) للبدء.",
  };

  function shuffleMatch(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function initMatching(subjectId) {
    const src = (DATA.matching && DATA.matching[subjectId]) ? DATA.matching[subjectId] : [];
    matchState = {
      subjectId,
      pairs: src,
      orderA: shuffleMatch(src),
      orderB: shuffleMatch(src),
      selectedA: null,
      matched: {},
      errors: 0,
      wrongId: null,
      feedback: "اضغط على أي مصطلح من العمود (أ) للبدء.",
    };
  }

  function renderMatching() {
    const sid = matchState.subjectId;
    const cat = (DATA.catalog || []).find((c) => c.id === sid);
    const title = cat ? cat.titleAr : "تدريب المطابقة";
    const pairs = matchState.pairs || [];
    const total = pairs.length;
    const done = Object.keys(matchState.matched).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const letters = ["أ", "ب", "ج", "د", "هـ", "و", "ز", "ح", "ط", "ي", "ك", "ل"];

    const colAHtml = matchState.orderA.map((p, idx) => {
      const isDone = !!matchState.matched[p.id];
      const isSel = matchState.selectedA === p.id;
      const cls = "match-item" + (isDone ? " correct" : (isSel ? " selected" : ""));
      return `<button class="${cls}" ${isDone ? "disabled" : ""} onclick="SAJ.matchPickA('${p.id}')"><span>${esc(p.termAr)}</span><span class="match-badge">${isDone ? "✓" : idx + 1}</span></button>`;
    }).join("");

    const colBHtml = matchState.orderB.map((p, idx) => {
      const isDone = !!matchState.matched[p.id];
      const isWrong = matchState.wrongId === p.id;
      const cls = "match-item" + (isDone ? " correct" : (isWrong ? " wrong" : ""));
      return `<button class="${cls}" ${isDone ? "disabled" : ""} onclick="SAJ.matchPickB('${p.id}')"><span>${esc(p.matchAr)}</span><span class="match-badge">${isDone ? "✓" : (letters[idx] || idx + 1)}</span></button>`;
    }).join("");

    return `
      <div class="match-wrap">
        <div class="match-topbar">
          <div>
            <span class="update-notice-tag">تدريب المطابقة · Matching</span>
            <h1 class="section-title" style="margin:2px 0 4px;">${esc(title)}</h1>
            <p class="section-sub" style="margin:0;">اختَر مصطلحًا من العمود (أ) ثم اضغط على الوصف المناسب له في العمود (ب).</p>
          </div>
          <div class="actions-row" style="gap:8px;">
            <button class="btn btn-secondary" onclick="SAJ.go('home')">العودة للرئيسية</button>
            <button class="btn btn-primary" onclick="SAJ.matchReset()">إعادة خلط</button>
          </div>
        </div>
        ${total === 0 ? `<div class="card"><p>لا تتوفر أزواج مطابقة لهذه المادة حاليًا.</p></div>` : `
          <div class="match-stats">
            <span>المُنجَز: <strong>${done}</strong> / <strong>${total}</strong></span>
            <div class="match-progress"><div class="match-progress-fill" style="width:${pct}%"></div></div>
            <span>أخطاء المحاولة: <strong>${matchState.errors}</strong></span>
          </div>
          <div class="match-grid">
            <div>
              <p class="match-col-title">العمود (أ) — المصطلح / الأداة</p>
              <div class="match-list">${colAHtml}</div>
            </div>
            <div>
              <p class="match-col-title">العمود (ب) — الوصف / الوظيفة</p>
              <div class="match-list">${colBHtml}</div>
            </div>
          </div>
          <div class="match-feedback">${esc(matchState.feedback)}</div>
          ${done === total ? `<div class="match-done">أحسنت! طابقت كل عناصر مادة ${esc(title)} بنجاح.</div>` : ""}
        `}
      </div>
    `;
  }


  let docBankState = {
    subjectId: null,
    part: 0,
    answers: {},
    solvedMode: false,
  };

  function renderDoctorBank() {
    const sid = docBankState.subjectId;
    const cat = (DATA.catalog || []).find((c) => c.id === sid);
    const title = cat ? cat.titleAr : "أسئلة الدكتور";
    const allQs = (DATA.doctorBanks && DATA.doctorBanks[sid]) || [];
    const CHUNK = 50;
    const totalParts = Math.max(1, Math.ceil(allQs.length / CHUNK));
    const isSolved = Boolean(docBankState.solvedMode);
    const part = Math.min(docBankState.part, totalParts - 1);
    const start = part * CHUNK;
    const slice = allQs.slice(start, start + CHUNK);

    let answered = 0;
    let correct = 0;
    slice.forEach((q) => {
      const a = docBankState.answers[q.id];
      if (a !== undefined) {
        answered += 1;
        if (a === q.correctIndex) correct += 1;
      }
    });
    const wrong = answered - correct;
    const letters = ["أ", "ب", "ج", "د"];

    const partTabs = Array.from({ length: totalParts }, (_, i) => {
      const s = i * CHUNK;
      const len = Math.min(CHUNK, allQs.length - s);
      const isAct = i === part;
      return `<button class="btn ${isAct ? "btn-primary" : "btn-secondary"} btn-sm" onclick="SAJ.docBankSetPart(${i})">الجزء ${i + 1} (${len})</button>`;
    }).join("");

    const cardsHtml = slice.map((q, idx) => {
      const userAns = docBankState.answers[q.id];
      const isDone = isSolved || userAns !== undefined;
      const num = start + idx + 1;
      const optsHtml = (q.optionsAr || []).map((opt, oi) => {
        let cls = "docbank-opt";
        if (isDone) {
          if (oi === q.correctIndex) cls += " correct";
          else if (!isSolved && oi === userAns) cls += " wrong";
        }
        return `<button class="${cls}" ${isDone ? "disabled" : ""} ${isSolved ? "" : `onclick="SAJ.docBankAnswer('${q.id}', ${oi})"`}><span class="match-badge">${letters[oi] || oi + 1}</span><span>${esc(opt)}</span></button>`;
      }).join("");

      const statusBadge = isSolved
        ? `<span class="badge ok">محلول</span>`
        : (userAns !== undefined ? `<span class="badge ${userAns === q.correctIndex ? "ok" : "err"}">${userAns === q.correctIndex ? "صحيحة" : "خاطئة"}</span>` : "");

      return `
        <article class="card docbank-card">
          <div class="docbank-head">
            <span class="badge">سؤال ${num}</span>
            ${statusBadge}
          </div>
          <p class="docbank-stem">${esc(q.questionAr)}</p>
          <div class="docbank-opts">${optsHtml}</div>
          ${isDone && q.explanationAr ? `<p class="docbank-exp">${esc(q.explanationAr)}</p>` : ""}
        </article>
      `;
    }).join("");

    return `
      <div class="docbank-wrap">
        <div class="match-topbar">
          <div>
            <span class="update-notice-tag">${isSolved ? `أسئلة الدكتور للبصمجة 😂 · ${allQs.length} سؤال` : `أسئلة الدكتور · ${allQs.length} سؤال`}</span>
            <h1 class="section-title" style="margin:2px 0 4px;">${esc(title)} — ${isSolved ? "أسئلة الدكتور للبصمجة 😂" : "أسئلة الدكتور"}</h1>
            <p class="section-sub" style="margin:0;">${isSolved ? "كل الأسئلة محلولة جاهزة مع الشرح عشان تراجعها وتبصمجها بسرعة." : "متقسمة 50 سؤال في كل جزء عشان تذاكرهم براحتك من غير ضغط."}</p>
          </div>
          <div class="actions-row" style="gap:8px;">
            <button class="btn btn-secondary" onclick="SAJ.go('home')">العودة للرئيسية</button>
            ${isSolved
              ? `<button class="btn btn-primary" onclick="SAJ.openDoctorBank('${sid}')">جرّب تحلهم بنفسك</button>`
              : `<button class="btn btn-secondary" onclick="SAJ.docBankResetPart()">إعادة حل الجزء</button>`}
          </div>
        </div>
        <div class="docbank-tabs">${partTabs}</div>
        ${isSolved ? "" : `<div class="match-stats">
          <span>تم الحل: <strong>${answered}</strong> / <strong>${slice.length}</strong></span>
          <span>صحيحة: <strong style="color:var(--ok);">${correct}</strong></span>
          <span>خاطئة: <strong style="color:var(--err);">${wrong}</strong></span>
        </div>`}
        <div class="docbank-list">${cardsHtml}</div>
      </div>
    `;
  }

  function render() {
    const app = document.getElementById("app");
    if (!app) return;
    if (currentTab === "home") app.innerHTML = renderHome();
    else if (currentTab === "subjects") app.innerHTML = renderSubjects();
    else if (currentTab === "upcoming") app.innerHTML = renderUpcoming();
    else if (currentTab === "module") app.innerHTML = renderModule();
    else if (currentTab === "flashcards") app.innerHTML = renderFlashcards();
    else if (currentTab === "exam") app.innerHTML = renderExam();
    else if (currentTab === "cram") app.innerHTML = renderCram();
    else if (currentTab === "formbank") app.innerHTML = renderFormBank();
    else if (currentTab === "pastexams") app.innerHTML = renderPastExams();
    else if (currentTab === "matching") app.innerHTML = renderMatching();
    else if (currentTab === "doctorbank") app.innerHTML = renderDoctorBank();
    else if (currentTab === "search") app.innerHTML = renderSearch();
  }

  document.getElementById("themeToggle").addEventListener("click", () => {
    state.dark = !state.dark;
    applyTheme();
    saveState();
  });

  document.getElementById("dirToggle").addEventListener("click", (e) => {
    const isRtl = document.documentElement.dir !== "ltr";
    document.documentElement.dir = isRtl ? "ltr" : "rtl";
    e.currentTarget.textContent = isRtl ? "RTL" : "LTR";
  });

  document.getElementById("brandLink").addEventListener("click", (e) => {
    e.preventDefault();
    window.SAJ.go("home");
  });

  document.querySelectorAll(".bnav-btn, .dnav-btn").forEach((btn) => {
    btn.addEventListener("click", () => window.SAJ.go(btn.dataset.tab));
  });

  hydrateStaticIcons();
  applyTheme();
  render();
})();
