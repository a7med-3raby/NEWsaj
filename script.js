document.addEventListener("DOMContentLoaded", () => {
  let currentTrack = "teacher";
  let lastNightMode = false;
  let currentPastExamId = "philosophical-foundations-2024";
  let timerInterval = null;

  // 1. إدارة الوضع الليلي والنهاري
  const themeToggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("saj-theme") || "light";
  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggleBtn.textContent = "الوضع النهاري";
  }

  themeToggleBtn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("saj-theme", "light");
      themeToggleBtn.textContent = "الوضع الليلي";
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("saj-theme", "dark");
      themeToggleBtn.textContent = "الوضع النهاري";
    }
  });

  // 2. التنقل بين الرئيسية وامتحانات السنوات السابقة
  const navBtns = document.querySelectorAll(".nav-btn");
  const views = document.querySelectorAll(".view-section");

  navBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      navBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.dataset.view;
      views.forEach(v => v.classList.remove("active"));
      document.getElementById(`view-${target}`).classList.add("active");
    });
  });

  // 3. حساب الأيام المتبقية وترتيب الأولويات
  function getDaysRemaining(dateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(dateStr);
    target.setHours(0, 0, 0, 0);
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  }

  function renderHub() {
    const filtered = subjectsData
      .filter(s => s.tracks.includes(currentTrack))
      .sort((a, b) => new Date(a.examDate) - new Date(b.examDate));

    const nextSubject = filtered[0];
    const banner = document.getElementById("priority-banner");
    if (nextSubject) {
      const days = getDaysRemaining(nextSubject.examDate);
      const dayText = days > 0 ? `متبقي ${days} يوم` : days === 0 ? "الامتحان اليوم" : "تم عقد الامتحان";
      banner.innerHTML = `
        <strong>أولوية المذاكرة الحالية (${currentTrack === "teacher" ? "مسار المعلم" : "مسار الأخصائي"}):</strong>
        مادة <strong>${nextSubject.title}</strong> — موعد الامتحان: ${nextSubject.examDateLabel} (${dayText})
      `;
    }

    const grid = document.getElementById("subjects-grid");
    grid.innerHTML = "";

    filtered.forEach(sub => {
      const days = getDaysRemaining(sub.examDate);
      const countdownLabel = days > 0 ? `باقي ${days} يوم` : days === 0 ? "اليوم" : "منتهي";

      const card = document.createElement("div");
      card.className = "subject-card";

      const formsButtonHtml = sub.formsUrl
        ? `<a href="${sub.formsUrl}" class="btn-secondary">أسئلة وتدريبات Google Forms</a>`
        : "";

      const lastNightBox = lastNightMode
        ? `<div class="explanation-panel show" style="margin-top:0.5rem;"><strong>ملخص ليلة الامتحان:</strong><p>${sub.lastNightSummary}</p></div>`
        : "";

      card.innerHTML = `
        <div>
          <div class="subject-top">
            <h3 class="subject-title">${sub.title}</h3>
            <span class="countdown-tag">${countdownLabel}</span>
          </div>
          <p class="subject-meta">موعد الامتحان: ${sub.examDateLabel}</p>
          ${lastNightBox}
        </div>
        <div class="subject-actions">
          <a href="${sub.bookUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary">فتح الكتاب الرسمي (Google Drive)</a>
          <button class="btn-primary start-mock-btn" data-sub-id="${sub.id}">بدء اختبار محاكاة (60 سؤال / 90 دقيقة)</button>
          ${formsButtonHtml}
        </div>
      `;

      card.querySelector(".start-mock-btn").addEventListener("click", () => openMockModal(sub));
      grid.appendChild(card);
    });
  }

  document.querySelectorAll(".track-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".track-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentTrack = btn.dataset.track;
      renderHub();
    });
  });

  const lastNightBtn = document.getElementById("last-night-toggle");
  lastNightBtn.addEventListener("click", () => {
    lastNightMode = !lastNightMode;
    lastNightBtn.classList.toggle("active", lastNightMode);
    renderHub();
  });

  // 4. نافذة الاختبار المحاكي للمقررات (60 سؤال في 90 دقيقة)
  const modal = document.getElementById("mock-exam-modal");
  const closeModalBtn = document.getElementById("close-modal-btn");

  function openMockModal(subject) {
    document.getElementById("modal-exam-title").textContent = `اختبار محاكاة: ${subject.title} (60 سؤالاً)`;
    const body = document.getElementById("modal-exam-body");

    const questions = Array.from({ length: 60 }, (_, idx) => {
      const base = subject.sampleQuestions[idx % subject.sampleQuestions.length];
      return { ...base, num: idx + 1 };
    });

    body.innerHTML = questions.map(item => `
      <div class="mcq-card">
        <div class="mcq-question">${item.num}. ${item.q}</div>
        <div class="mcq-options">
          ${item.options.map((opt, i) => `
            <button class="mcq-option" data-q="${item.num}" data-opt="${i}" data-correct="${item.correct}">${opt}</button>
          `).join("")}
        </div>
        <div class="explanation-panel" id="mock-exp-${item.num}">
          <span class="exp-badge" id="mock-status-${item.num}"></span>
          <p>${item.explanation}</p>
        </div>
      </div>
    `).join("");

    body.querySelectorAll(".mcq-option").forEach(btn => {
      btn.addEventListener("click", () => {
        const qNum = btn.dataset.q;
        const chosen = Number(btn.dataset.opt);
        const correct = Number(btn.dataset.correct);
        const siblings = body.querySelectorAll(`.mcq-option[data-q="${qNum}"]`);

        siblings.forEach(s => {
          s.disabled = true;
          const idx = Number(s.dataset.opt);
          if (idx === correct) s.classList.add("correct");
          if (idx === chosen && chosen !== correct) s.classList.add("wrong");
        });

        const exp = document.getElementById(`mock-exp-${qNum}`);
        const status = document.getElementById(`mock-status-${qNum}`);
        status.textContent = chosen === correct ? "إجابة صحيحة" : "إجابة غير صحيحة";
        status.className = `exp-badge ${chosen === correct ? "ok" : "no"}`;
        exp.classList.add("show");
      });
    });

    clearInterval(timerInterval);
    let secondsLeft = 90 * 60;
    const timerEl = document.getElementById("modal-exam-timer");
    timerEl.textContent = "90:00";

    timerInterval = setInterval(() => {
      secondsLeft--;
      if (secondsLeft <= 0) {
        clearInterval(timerInterval);
        timerEl.textContent = "انتهى الوقت";
        return;
      }
      const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
      const secs = String(secondsLeft % 60).padStart(2, "0");
      timerEl.textContent = `${mins}:${secs}`;
    }, 1000);

    modal.classList.remove("hidden");
  }

  closeModalBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    modal.classList.add("hidden");
  });

  // 5. قسم امتحانات السنوات السابقة (إخفاء الإجابات + التفسير عند الاختيار + الأسئلة المقالية)
  function renderPastExam(examId) {
    currentPastExamId = examId;
    const exam = pastExamsData.find(e => e.id === examId) || pastExamsData[0];
    let answeredCount = 0;
    let correctCount = 0;

    document.getElementById("past-exam-meta").innerHTML = `
      <strong>المقرر:</strong> ${exam.subject} (${exam.courseCode}) &nbsp;|&nbsp;
      <strong>الفصل الدراسي:</strong> ${exam.term} &nbsp;|&nbsp;
      <strong>تاريخ الامتحان:</strong> ${exam.examDate} &nbsp;|&nbsp;
      <strong>الزمن:</strong> ${exam.duration} &nbsp;|&nbsp;
      <strong>أستاذ المقرر:</strong> ${exam.professor}
    `;

    document.getElementById("pe-answered").textContent = "0";
    document.getElementById("pe-correct").textContent = "0";
    document.getElementById("pe-total").textContent = exam.mcq.length;

    const mcqList = document.getElementById("pe-mcq-list");
    mcqList.innerHTML = "";

    exam.mcq.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = "mcq-card";

      card.innerHTML = `
        <div class="mcq-question">${index + 1}. ${item.question}</div>
        <div class="mcq-options">
          ${item.options.map((opt, idx) => `<button class="mcq-option" data-idx="${idx}">${opt}</button>`).join("")}
        </div>
        <div class="explanation-panel" id="pe-exp-${item.id}">
          <span class="exp-badge" id="pe-status-${item.id}"></span>
          <p>${item.explanation}</p>
        </div>
      `;

      const optionBtns = card.querySelectorAll(".mcq-option");
      optionBtns.forEach(btn => {
        btn.addEventListener("click", () => {
          const chosen = Number(btn.dataset.idx);
          const isCorrect = chosen === item.correctIndex;

          answeredCount++;
          if (isCorrect) correctCount++;

          document.getElementById("pe-answered").textContent = answeredCount;
          document.getElementById("pe-correct").textContent = correctCount;

          optionBtns.forEach((b, i) => {
            b.disabled = true;
            if (i === item.correctIndex) b.classList.add("correct");
            if (i === chosen && !isCorrect) b.classList.add("wrong");
          });

          const expBox = document.getElementById(`pe-exp-${item.id}`);
          const statusEl = document.getElementById(`pe-status-${item.id}`);
          statusEl.textContent = isCorrect ? "إجابة صحيحة" : "إجابة غير صحيحة";
          statusEl.className = `exp-badge ${isCorrect ? "ok" : "no"}`;
          expBox.classList.add("show");
        });
      });

      mcqList.appendChild(card);
    });

    const essayContainer = document.getElementById("pe-essay-list");
    let essayHtml = `<h3>الأسئلة المقالية الخاصة بمادة ${exam.subject}</h3>`;

    exam.essaySections.forEach(sec => {
      essayHtml += `
        <div class="essay-card">
          <h4>${sec.title}</h4>
          <ul class="essay-topics">
            ${sec.topics.map(t => `<li>${t}</li>`).join("")}
          </ul>
        </div>
      `;
    });

    if (exam.essayQuestionBank && exam.essayQuestionBank.length > 0) {
      essayHtml += `
        <div class="essay-card">
          <h4>بنك الأسئلة المقالية المجاب — مادة ${exam.subject} (اضغط على السؤال لعرض الإجابة)</h4>
          ${exam.essayQuestionBank.map((qa, i) => `
            <details class="essay-details">
              <summary>${i + 1}. ${qa.q}</summary>
              <div class="essay-answer">${qa.a}</div>
            </details>
          `).join("")}
        </div>
      `;
    }

    essayContainer.innerHTML = essayHtml;
  }

  document.querySelectorAll(".exam-tab-btn").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".exam-tab-btn").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      renderPastExam(tab.dataset.examId);
    });
  });

  document.getElementById("pe-reset-btn").addEventListener("click", () => {
    renderPastExam(currentPastExamId);
  });

  renderHub();
  renderPastExam(currentPastExamId);
});
