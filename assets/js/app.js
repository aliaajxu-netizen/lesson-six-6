(function () {
  "use strict";

  const STORAGE_KEY = "madrasati-unit-one-lesson-six-v1";
  const activities = window.SOURCE_ACTIVITIES || [];
  const sourceMeta = window.SOURCE_METADATA || {};
  const root = document.getElementById("app");
  let clockInterval = null;

  const freshState = () => ({
    version: 1,
    started: false,
    submitted: false,
    current: 0,
    student: { name: "", school: "", branch: "علمي" },
    timer: { minutes: 0, endAt: null, expired: false },
    answers: {},
    ui: { openHints: {} },
    theme: "light",
    submittedAt: ""
  });

  let state = loadState();

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && saved.version === 1) {
        return {
          ...freshState(),
          ...saved,
          student: { ...freshState().student, ...(saved.student || {}) },
          timer: { ...freshState().timer, ...(saved.timer || {}) },
          ui: { ...freshState().ui, ...(saved.ui || {}) },
          answers: saved.answers || {}
        };
      }
    } catch (error) {
      console.warn("Unable to restore saved attempt.", error);
    }
    return freshState();
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function normalized(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[‘’]/g, "'")
      .replace(/[‐‑–—]/g, "-")
      .replace(/[.,!?;:]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function western(value, digits = 0) {
    return Number(value).toFixed(digits);
  }

  function currentActivity() {
    return activities[state.current] || activities[0];
  }

  function getComponent(componentId) {
    for (const activity of activities) {
      const component = activity.components.find((item) => item.id === componentId);
      if (component) return { activity, component };
    }
    return null;
  }

  function correct(activity, component) {
    return normalized(state.answers[component.id]) === normalized(component.answer);
  }

  function activityComplete(activity) {
    return activity.components.every((component) => normalized(state.answers[component.id]));
  }

  function totalAnswered() {
    return activities.reduce((sum, activity) => sum + activity.components.filter((component) => normalized(state.answers[component.id])).length, 0);
  }

  function progress() {
    const total = sourceMeta.totalComponents || 0;
    return total ? Math.round((totalAnswered() / total) * 100) : 0;
  }

  function allComplete() {
    return activities.every(activityComplete);
  }

  function computeResults() {
    let score = 0;
    let maximum = 0;
    const activityResults = activities.map((activity) => {
      const components = activity.components.map((component) => {
        const isCorrect = correct(activity, component);
        const earned = isCorrect ? component.maxMarks : 0;
        score += earned;
        maximum += component.maxMarks;
        return { component, isCorrect, earned };
      });
      return { activity, components };
    });
    score = Number(score.toFixed(2));
    maximum = Number(maximum.toFixed(2));
    return {
      score,
      maximum,
      percentage: maximum ? Number(((score / maximum) * 100).toFixed(2)) : 0,
      activityResults
    };
  }

  function gradeFor(score) {
    if (score < 50) return "Fail";
    if (score < 60) return "Acceptable";
    if (score < 70) return "Average";
    if (score < 80) return "Good";
    if (score < 90) return "Very Good";
    return "Excellent";
  }

  function remainingSeconds() {
    if (!state.timer.endAt || state.submitted) return 0;
    return Math.max(0, Math.ceil((state.timer.endAt - Date.now()) / 1000));
  }

  function timeLabel(seconds) {
    const minutes = Math.floor(seconds / 60);
    const rest = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
  }

  function renderTopBar() {
    return `
      <header class="topbar">
        <button type="button" class="brand-button" data-action="home" aria-label="العودة إلى الرئيسية">
          <span class="brand-mark" aria-hidden="true">م</span>
          <span class="brand-copy">
            <b class="brand-name">منصة مدرسي</b>
            <small class="brand-subtitle" dir="ltr">Unit One · Lesson 6</small>
          </span>
        </button>
        <div class="top-actions">
          <button type="button" class="home-button" data-action="home">الرئيسية</button>
          <button type="button" class="theme-toggle" data-action="theme" aria-label="تبديل المظهر">
            <span aria-hidden="true">${state.theme === "dark" ? "☀" : "◐"}</span>
            <span>${state.theme === "dark" ? "Light" : "Dark"}</span>
          </button>
        </div>
      </header>
    `;
  }

  function renderHome() {
    const hasProgress = state.started && !state.submitted;
    const hasResults = state.submitted;
    root.innerHTML = `
      ${renderTopBar()}
      <main class="home-view">
        <section class="hero-card">
          <div class="hero-content">
            <span class="hero-kicker">Unit One · Lesson 6</span>
            <h1>الدرس السادس</h1>
            <p class="hero-copy">اختبار تفاعلي مبني على الأنشطة والأسئلة الظاهرة في الملف فقط.</p>
            <div class="lesson-pills" dir="ltr">
              <span>Comparisons</span>
              <span>used to</span>
            </div>
          </div>
          <div class="hero-orbit" aria-hidden="true">
            <span class="orbit-number numeric-ltr" dir="ltr">${western(sourceMeta.totalActivities || activities.length)}</span>
            <small>Activities</small>
          </div>
          <div class="source-stats">
            <div><span>Activities</span><bdi class="numeric-ltr" dir="ltr">${western(sourceMeta.totalActivities || activities.length)}</bdi></div>
            <div><span>Answer Components</span><bdi class="numeric-ltr" dir="ltr">${western(sourceMeta.totalComponents || 0)}</bdi></div>
            <div><span>Total Marks</span><bdi class="numeric-ltr" dir="ltr">${western(sourceMeta.totalMarks || 100, 2)}</bdi></div>
          </div>
        </section>

        <section class="setup-card">
          <div class="setup-heading">
            <div>
              <span class="eyebrow">Student Setup</span>
              <h2>تهيئة الاختبار</h2>
            </div>
            <span class="source-lock">Source-locked</span>
          </div>
          <div class="form-grid">
            <label class="field">
              <span>اسم الطالب</span>
              <input id="student-name" type="text" value="${esc(state.student.name)}" placeholder="اكتب الاسم" autocomplete="name">
            </label>
            <label class="field">
              <span>اسم المدرسة</span>
              <input id="school-name" type="text" value="${esc(state.student.school)}" placeholder="اكتب اسم المدرسة">
            </label>
          </div>
          <div class="choice-section">
            <span class="choice-label">الفرع</span>
            <div class="segmented-control" role="group" aria-label="الفرع">
              <button type="button" data-branch="علمي" class="${state.student.branch === "علمي" ? "is-selected" : ""}">علمي</button>
              <button type="button" data-branch="أدبي" class="${state.student.branch === "أدبي" ? "is-selected" : ""}">أدبي</button>
            </div>
          </div>
          <div class="choice-section">
            <span class="choice-label">المؤقت</span>
            <div class="timer-options" role="group" aria-label="المؤقت">
              ${[[0,"بدون مؤقت"],[20,"20 دقيقة"],[30,"30 دقيقة"],[45,"45 دقيقة"],[60,"60 دقيقة"]].map(([value,label]) => `
                <button type="button" data-timer="${value}" class="${Number(state.timer.minutes) === value ? "is-selected" : ""}">${label}</button>
              `).join("")}
            </div>
          </div>
          <div id="home-error" class="form-error" hidden></div>
          <div class="home-actions">
            ${hasResults
              ? `<button type="button" class="secondary-button" data-action="new-attempt">بدء محاولة جديدة</button><button type="button" class="primary-button" data-action="results">عرض النتيجة</button>`
              : hasProgress
                ? `<button type="button" class="secondary-button" data-action="new-attempt">محاولة جديدة</button><button type="button" class="primary-button" data-action="resume">استئناف الاختبار</button>`
                : `<button type="button" class="primary-button" data-action="start">ابدأ الاختبار</button>`}
          </div>
        </section>
      </main>
    `;
  }

  function metaMarkup(activity) {
    return `
      <div class="activity-meta">
        <div class="meta-stack">
          <span class="meta-label">النشاط</span>
          <bdi class="meta-value" dir="rtl">${esc(activity.sourceExerciseLabel)}</bdi>
        </div>
        <div class="meta-stack">
          <span class="meta-label">Source PDF Page</span>
          <bdi class="numeric-ltr" dir="ltr">${western(activity.sourcePage)}</bdi>
        </div>
      </div>
    `;
  }

  function hintMarkup(activity) {
    if (!activity.sourceHintAr) return "";
    const open = Boolean(state.ui.openHints[activity.id]);
    return `
      <div class="hint-area">
        <button type="button" class="hint-button" data-action="hint" data-activity-id="${activity.id}" aria-expanded="${open}">تلميح</button>
        ${open ? `<div class="source-hint">${esc(activity.sourceHintAr)}</div>` : ""}
      </div>
    `;
  }

  function inputMarkup(id, size, value = "") {
    return `<input class="inline-answer" data-answer-id="${esc(id)}" value="${esc(value || state.answers[id] || "")}" maxlength="100" size="${Math.max(3, Number(size) || 8)}" aria-label="Answer" ${state.submitted ? "disabled" : ""}>`;
  }

  function wideAnswerMarkup(id, value = "") {
    return `<textarea class="wide-answer" data-answer-id="${esc(id)}" rows="2" aria-label="Answer" ${state.submitted ? "disabled" : ""}>${esc(value || state.answers[id] || "")}</textarea>`;
  }

  function lineWithBlanks(parts, blanks) {
    let html = esc(parts[0]);
    blanks.forEach((blank, index) => {
      html += inputMarkup(blank.id, blank.size);
      html += esc(parts[index + 1] || "");
    });
    return html;
  }

  function numberBadge(number) {
    return `<span class="question-number numeric-ltr" dir="ltr">${western(number)}</span>`;
  }

  function renderPairedWriting(activity) {
    return `<div class="writing-grid" dir="ltr" lang="en">
      ${activity.items.map((item) => `
        <article class="writing-card">
          <div class="card-cue">${numberBadge(item.number)}<strong>${esc(item.cue)}</strong></div>
          <div class="pair-answer-row">
            <span class="source-use">${esc(item.prompts[0])}</span>
            ${wideAnswerMarkup(`c15-${item.number}-1`)}
          </div>
          <div class="pair-answer-row">
            <span class="source-use">${esc(item.prompts[1])}</span>
            ${wideAnswerMarkup(`c15-${item.number}-2`)}
          </div>
        </article>
      `).join("")}
    </div>`;
  }

  function renderRewrite(activity) {
    return `<div class="rewrite-list" dir="ltr" lang="en">
      ${activity.items.map((item) => `
        <article class="rewrite-card">
          ${numberBadge(item.number)}
          <div class="source-prompt">${esc(item.prompt)}</div>
          ${wideAnswerMarkup(`b22-${item.number}`)}
        </article>
      `).join("")}
    </div>`;
  }

  function renderInlineLines(lines) {
    return `<div class="inline-list" dir="ltr" lang="en">
      ${lines.map((line) => `
        <article class="inline-card">
          ${numberBadge(line.number)}
          <div class="inline-sentence">${lineWithBlanks(line.parts, line.blanks)}</div>
        </article>
      `).join("")}
    </div>`;
  }

  function renderMinisterialUsedTo(activity) {
    return `<div class="ministerial-list" dir="ltr" lang="en">
      ${activity.items.map((item) => {
        if (item.kind === "rewrite") {
          return `<article class="inline-card ministerial-card">
            ${numberBadge(item.number)}
            <div class="source-prompt">${esc(item.prompt)}</div>
            ${wideAnswerMarkup(`mused-full-${item.number}`)}
          </article>`;
        }
        return `<article class="inline-card ministerial-card">
          ${numberBadge(item.number)}
          <div class="inline-sentence">${lineWithBlanks(item.parts, item.blanks)}</div>
        </article>`;
      }).join("")}
    </div>`;
  }

  function renderChoiceTask(task) {
    const selected = state.answers[task.id] || "";
    return `
      <article class="choice-card" dir="ltr" lang="en">
        ${numberBadge(task.number)}
        <div class="choice-sentence">${esc(task.before)}
          <span class="source-options">${task.options.map((option) => `
            <button type="button" class="choice-option ${selected === option ? "is-selected" : ""}" data-action="choice" data-answer-id="${task.id}" data-value="${esc(option)}" ${state.submitted ? "disabled" : ""}>${esc(option)}</button>
          `).join(`<span class="slash">/</span>`)}</span>${esc(task.after)}
        </div>
      </article>
    `;
  }

  function renderMinisterialComparatives(activity) {
    return `
      <section class="mixed-task-list" dir="ltr" lang="en">
        ${activity.tasks.map((task) => {
          if (task.kind === "choice") return renderChoiceTask(task);
          if (task.kind === "rewrite") {
            return `<article class="inline-card ministerial-card">
              ${numberBadge(task.number)}
              <div class="source-prompt">${esc(task.prompt)}</div>
              ${wideAnswerMarkup(`comp-full-${task.number}`)}
            </article>`;
          }
          return `<article class="inline-card ministerial-card">
            ${numberBadge(task.number)}
            <div class="inline-sentence">${lineWithBlanks(task.parts, task.blanks)}</div>
          </article>`;
        }).join("")}
      </section>
    `;
  }

  function activityBody(activity) {
    if (activity.type === "paired-writing") return renderPairedWriting(activity);
    if (activity.type === "rewrite") return renderRewrite(activity);
    if (activity.type === "inline-forms") return renderInlineLines(activity.lines);
    if (activity.type === "ministerial-used-to") return renderMinisterialUsedTo(activity);
    if (activity.type === "ministerial-comparatives") return renderMinisterialComparatives(activity);
    return "";
  }

  function renderSidebar() {
    const p = progress();
    return `
      <aside class="exam-sidebar">
        <section class="progress-panel">
          <div class="panel-title"><span>Progress</span><bdi class="numeric-ltr" dir="ltr">${western(p)}%</bdi></div>
          <div class="progress-track"><span style="width:${p}%"></span></div>
          <div class="progress-stats"><span>Answered</span><bdi class="numeric-ltr" dir="ltr">${western(totalAnswered())} / ${western(sourceMeta.totalComponents || 0)}</bdi></div>
          ${state.timer.endAt ? `<div class="time-box"><span>Time</span><bdi class="timer-value numeric-ltr" dir="ltr">${timeLabel(remainingSeconds())}</bdi></div>` : ""}
        </section>
        <section class="navigator-panel">
          <div class="panel-title"><span>Activities</span><bdi class="numeric-ltr" dir="ltr">${western(activities.length)}</bdi></div>
          <div class="navigator-grid">
            ${activities.map((activity, index) => `<button type="button" class="nav-dot ${index === state.current ? "is-active" : ""} ${activityComplete(activity) ? "is-complete" : ""}" data-action="go" data-index="${index}" aria-label="Activity ${index + 1}">${western(index + 1)}</button>`).join("")}
          </div>
        </section>
        <button type="button" class="outline-button" data-action="review">مراجعة الإجابات</button>
      </aside>
    `;
  }

  function renderExam() {
    const activity = currentActivity();
    if (!activity) return renderHome();
    root.innerHTML = `
      ${renderTopBar()}
      <main class="exam-view">
        <section class="activity-card">
          <div class="activity-topline">
            ${metaMarkup(activity)}
            <div class="activity-position"><span>Activity</span><bdi class="numeric-ltr" dir="ltr">${western(state.current + 1)} / ${western(activities.length)}</bdi></div>
          </div>
          ${activity.sourceInstruction ? `<div class="instruction-box english-content" dir="ltr" lang="en">${esc(activity.sourceInstruction)}</div>` : ""}
          ${hintMarkup(activity)}
          <div class="task-area">${activityBody(activity)}</div>
          <div class="exam-controls">
            <button type="button" class="secondary-button" data-action="previous" ${state.current === 0 ? "disabled" : ""}>السابق</button>
            <button type="button" class="primary-button" data-action="next" ${state.current === activities.length - 1 ? "disabled" : ""}>التالي</button>
          </div>
        </section>
        ${renderSidebar()}
      </main>
    `;
    startClock();
  }

  function renderReview() {
    root.innerHTML = `
      ${renderTopBar()}
      <main class="review-view">
        <section class="review-card">
          <div class="setup-heading">
            <div><span class="eyebrow">Review</span><h1>مراجعة الإجابات</h1></div>
            <div class="review-count"><span>Completed</span><bdi class="numeric-ltr" dir="ltr">${western(totalAnswered())} / ${western(sourceMeta.totalComponents || 0)}</bdi></div>
          </div>
          <div class="review-list">
            ${activities.map((activity, index) => `
              <article class="review-row">
                <div class="review-row-title"><span class="review-index numeric-ltr" dir="ltr">${western(index + 1)}</span><strong>${esc(activity.sourceExerciseLabel)}</strong></div>
                <div class="review-row-actions"><span class="state-chip ${activityComplete(activity) ? "is-complete" : "is-pending"}">${activityComplete(activity) ? "Completed" : "Incomplete"}</span><button type="button" class="mini-button" data-action="go" data-index="${index}">فتح</button></div>
              </article>
            `).join("")}
          </div>
          <div class="review-footer">
            <p class="review-warning ${allComplete() ? "is-ready" : ""}">${allComplete() ? "All required answers are complete." : "أكمل جميع الإجابات المطلوبة قبل تسليم الاختبار."}</p>
            <div class="review-actions"><button type="button" class="secondary-button" data-action="back">السابق</button><button type="button" class="primary-button" data-action="submit" ${allComplete() ? "" : "disabled"}>تسليم الاختبار</button></div>
          </div>
        </section>
      </main>
    `;
    startClock();
  }

  function activityResultBlock(entry, index) {
    const earned = Number(entry.components.reduce((total, item) => total + item.earned, 0).toFixed(2));
    const max = Number(entry.components.reduce((total, item) => total + item.component.maxMarks, 0).toFixed(2));
    return `
      <article class="result-activity">
        <header><div><bdi class="result-index numeric-ltr" dir="ltr">${western(index + 1)}</bdi><strong>${esc(entry.activity.sourceExerciseLabel)}</strong></div><div class="marks"><span>Correct Marks</span><bdi class="numeric-ltr" dir="ltr">${western(earned, 2)} / ${western(max, 2)}</bdi></div></header>
        <div class="result-components" dir="ltr" lang="en">
          ${entry.components.map(({ component, isCorrect, earned: value }) => `
            <div class="result-component ${isCorrect ? "is-correct" : "is-incorrect"}">
              <span class="component-state">${isCorrect ? "Correct" : "Incorrect"}</span>
              <div><small>Your answer</small><bdi>${esc(state.answers[component.id] || "—")}</bdi></div>
              <div><small>Correct answer</small><bdi>${esc(component.answer)}</bdi></div>
              <bdi class="component-score numeric-ltr" dir="ltr">${western(value, 2)} / ${western(component.maxMarks, 2)}</bdi>
            </div>
          `).join("")}
        </div>
      </article>
    `;
  }

  function renderResults(timeoutMessage = "") {
    const results = computeResults();
    const grade = gradeFor(results.score);
    const status = results.score >= 50 ? "Pass" : "Fail";
    root.innerHTML = `
      ${renderTopBar()}
      <main class="results-view">
        ${timeoutMessage ? `<div class="timeout-notice">${esc(timeoutMessage)}</div>` : ""}
        <section class="results-hero">
          <div><span class="eyebrow">Results</span><h1>نتيجة الاختبار</h1><p>تم التصحيح اعتماداً على الإجابات المعلّمة صراحةً داخل الملف.</p></div>
          <div class="score-orb"><span>Score</span><strong class="numeric-ltr" dir="ltr">${western(results.score, 2)}</strong><small class="numeric-ltr" dir="ltr">/ 100.00</small></div>
        </section>
        <section class="metric-grid">
          <div><span>Score</span><bdi class="numeric-ltr" dir="ltr">${western(results.score, 2)} / 100.00</bdi></div>
          <div><span>Percentage</span><bdi class="numeric-ltr" dir="ltr">${western(results.percentage, 2)}%</bdi></div>
          <div><span>Grade</span><bdi dir="ltr">${grade}</bdi></div>
          <div><span>Status</span><bdi dir="ltr">${status}</bdi></div>
        </section>
        <section class="results-detail">
          <div class="setup-heading"><div><span class="eyebrow">Source Activity Analysis</span><h2>تفصيل الإجابات</h2></div><bdi class="numeric-ltr" dir="ltr">${western(activities.length)} Activities</bdi></div>
          ${results.activityResults.map(activityResultBlock).join("")}
        </section>
        <div class="results-footer"><button type="button" class="secondary-button" data-action="new-attempt">محاولة جديدة</button><button type="button" class="primary-button" data-action="home">العودة إلى الرئيسية</button></div>
      </main>
    `;
  }

  function setAnswer(id, value) {
    if (state.submitted) return;
    state.answers[id] = value;
    saveState();
    updateLiveState();
  }

  function updateLiveState() {
    const p = progress();
    document.querySelectorAll(".progress-track > span").forEach((node) => { node.style.width = `${p}%`; });
    document.querySelectorAll(".progress-panel .panel-title bdi").forEach((node) => { node.textContent = `${western(p)}%`; });
    document.querySelectorAll(".progress-stats bdi").forEach((node) => { node.textContent = `${western(totalAnswered())} / ${western(sourceMeta.totalComponents || 0)}`; });
    document.querySelectorAll(".nav-dot").forEach((node, index) => node.classList.toggle("is-complete", activityComplete(activities[index])));
  }

  function updateTimer() {
    const seconds = remainingSeconds();
    document.querySelectorAll(".timer-value").forEach((node) => { node.textContent = timeLabel(seconds); });
    if (state.timer.endAt && seconds <= 0 && !state.submitted && !state.timer.expired) {
      state.timer.expired = true;
      saveState();
      submitAttempt(true);
    }
  }

  function startClock() {
    if (clockInterval) window.clearInterval(clockInterval);
    updateTimer();
    if (!state.timer.endAt || state.submitted) return;
    clockInterval = window.setInterval(updateTimer, 1000);
  }

  function validateHome() {
    const name = document.getElementById("student-name")?.value.trim() || "";
    const school = document.getElementById("school-name")?.value.trim() || "";
    const error = document.getElementById("home-error");
    if (!name || !school) {
      if (error) {
        error.hidden = false;
        error.textContent = "يرجى كتابة اسم الطالب واسم المدرسة.";
      }
      return false;
    }
    state.student.name = name;
    state.student.school = school;
    return true;
  }

  function beginAttempt() {
    if (!validateHome()) return;
    state.started = true;
    state.submitted = false;
    state.timer.expired = false;
    if (!state.timer.endAt && state.timer.minutes > 0) state.timer.endAt = Date.now() + state.timer.minutes * 60 * 1000;
    saveState();
    renderExam();
  }

  function resetAttempt() {
    if (clockInterval) window.clearInterval(clockInterval);
    const student = { ...state.student };
    const theme = state.theme;
    const minutes = state.timer.minutes;
    state = freshState();
    state.student = student;
    state.theme = theme;
    state.timer.minutes = minutes;
    saveState();
    renderHome();
  }

  function submitAttempt(forced) {
    if (!forced && !allComplete()) {
      renderReview();
      return;
    }
    state.submitted = true;
    state.submittedAt = new Date().toISOString();
    if (clockInterval) window.clearInterval(clockInterval);
    saveState();
    renderResults(forced ? "تم تسليم الاختبار تلقائياً لانتهاء الوقت." : "");
  }

  function handleClick(event) {
    const target = event.target.closest("[data-action], [data-branch], [data-timer]");
    if (!target) return;

    if (target.dataset.branch) {
      state.student.branch = target.dataset.branch;
      saveState();
      renderHome();
      return;
    }
    if (target.dataset.timer !== undefined) {
      state.timer.minutes = Number(target.dataset.timer);
      state.timer.endAt = null;
      state.timer.expired = false;
      saveState();
      renderHome();
      return;
    }

    const action = target.dataset.action;
    if (!action) return;

    if (action === "theme") {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = state.theme;
      saveState();
      if (state.submitted) renderResults();
      else if (state.started) renderExam();
      else renderHome();
      return;
    }
    if (action === "home") {
      if (clockInterval) window.clearInterval(clockInterval);
      renderHome();
      return;
    }
    if (action === "start" || action === "resume") {
      beginAttempt();
      return;
    }
    if (action === "new-attempt") {
      resetAttempt();
      return;
    }
    if (action === "results") {
      renderResults();
      return;
    }
    if (action === "previous") {
      state.current = Math.max(0, state.current - 1);
      saveState();
      renderExam();
      return;
    }
    if (action === "next") {
      state.current = Math.min(activities.length - 1, state.current + 1);
      saveState();
      renderExam();
      return;
    }
    if (action === "go") {
      state.current = Number(target.dataset.index);
      saveState();
      renderExam();
      return;
    }
    if (action === "review") {
      renderReview();
      return;
    }
    if (action === "back") {
      renderExam();
      return;
    }
    if (action === "submit") {
      submitAttempt(false);
      return;
    }
    if (action === "hint") {
      const id = target.dataset.activityId;
      state.ui.openHints[id] = !state.ui.openHints[id];
      saveState();
      renderExam();
      return;
    }
    if (action === "choice") {
      setAnswer(target.dataset.answerId, target.dataset.value);
      renderExam();
    }
  }

  function handleInput(event) {
    const field = event.target.closest("[data-answer-id]");
    if (!field) return;
    setAnswer(field.dataset.answerId, field.value);
  }

  function init() {
    document.documentElement.dataset.theme = state.theme;
    document.addEventListener("click", handleClick);
    document.addEventListener("input", handleInput);
    /* Always open on the homepage; the student can intentionally resume a saved unfinished attempt. */
    renderHome();
  }

  init();
}());
