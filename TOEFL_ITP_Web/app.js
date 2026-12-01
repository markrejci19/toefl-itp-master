/* TOEFL ITP Master — Offline Interactive Study & Exam Web App */

// Official ETS TOEFL ITP Scaled Score Conversion Tables (Raw Correct -> Scaled Score)
const ETS_S1 = [
  31,32,32,33,33,34,35,35,36,37,37,38,39,39,40,41,41,42,42,43,
  44,44,45,45,46,47,47,48,48,49,50,50,51,52,52,53,54,54,55,56,
  57,57,58,59,60,61,62,63,65,66,68
];
const ETS_S2 = [
  31,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,
  50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,67,68,68
];
const ETS_S3 = [
  31,31,32,32,33,34,34,35,36,37,37,38,39,40,40,41,42,43,43,44,
  45,46,46,47,48,48,49,50,51,51,52,53,54,54,55,56,57,57,58,59,
  60,61,61,62,63,64,65,65,66,67,67
];

function calcScaled(table, correct, gradedTotal, standardTotal) {
  if (!gradedTotal) return null;
  const normalized = Math.round((correct / gradedTotal) * standardTotal);
  const idx = Math.max(0, Math.min(table.length - 1, normalized));
  return table[idx];
}

// App State
const state = {
  view: "knowledge", // 'knowledge' | 'exams' | 'exam_room'
  knowledgeTab: "overview",
  grammarQuery: "",
  grammarGroup: "Tất cả",
  vocabQuery: "",
  vocabCat: "Tất cả",
  vocabHideMeaning: false,
  vocabRevealed: {},
  idiomHideMeaning: false,
  idiomRevealed: {},
  miniQuizFilter: "all",
  miniQuizAnswers: {},
  examFilter: "all",

  // Active exam room state
  exam: null,
  mode: "full", // 'full' | 's1' | 's2' | 's3'
  activeSection: "s1",
  activePassageId: 1,
  showListeningQuestions: true,
  readingSize: 15.5,
  answers: {}, // key: `${sec}_${num}` -> 'A'|'B'|'C'|'D'
  flags: {},
  submitted: false,
  onlyWrong: false,
  timerSec: 0,
  timerPaused: false,
  unlimitedTime: false,
  timerInterval: null,
};

// Official ETS TOEFL ITP Level 1 -> CEFR & Certificate helper
function getCefrInfo(totalScore) {
  if (!totalScore) return null;
  if (totalScore >= 627) return { level: "C1", cert: "🥇 Gold Certificate (Vàng)", color: "#eab308" };
  if (totalScore >= 543) return { level: "B2", cert: "🥈 Silver Certificate (Bạc)", color: "#38bdf8" };
  if (totalScore >= 460) return { level: "B1", cert: "🥉 Bronze Certificate (Đồng)", color: "#f59e0b" };
  if (totalScore >= 337) return { level: "A2", cert: "Chứng nhận trình độ A2", color: "#94a3b8" };
  return { level: "Dưới A2", cert: "Cần củng cố nền tảng cơ bản", color: "#94a3b8" };
}

// LocalStorage persistence for history, mastery & theme
function loadHistory() {
  try { return JSON.parse(localStorage.getItem("toefl_itp_history") || "{}"); }
  catch { return {}; }
}
function loadMasteredGrammar() {
  try { return JSON.parse(localStorage.getItem("toefl_mastered_grammar") || "{}"); }
  catch { return {}; }
}
function toggleMasteredGrammar(id) {
  const m = loadMasteredGrammar();
  if (m[id]) delete m[id];
  else m[id] = true;
  localStorage.setItem("toefl_mastered_grammar", JSON.stringify(m));
  updateGrammarGridOnly();
}
function saveHistory(examId, record) {
  const h = loadHistory();
  if (!h[examId]) h[examId] = [];
  h[examId].unshift(record);
  h[examId] = h[examId].slice(0, 10);
  localStorage.setItem("toefl_itp_history", JSON.stringify(h));
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  localStorage.setItem("toefl_theme", dark ? "dark" : "light");
  document.getElementById("themeToggle").textContent = dark ? "☀️" : "🌙";
}
if (localStorage.getItem("toefl_theme") === "dark") {
  document.body.classList.add("dark");
  document.getElementById("themeToggle").textContent = "☀️";
}

function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function showHome(tab) {
  if (state.view === "exam_room" && !state.submitted && Object.keys(state.answers).length > 0) {
    if (!confirm("Bạn đang làm bài thi dở dang. Bạn có chắc muốn thoát ra ngoài?")) return;
  }
  stopTimer();
  state.view = tab;
  document.getElementById("navKnowledge").classList.toggle("active", tab === "knowledge");
  document.getElementById("navExams").classList.toggle("active", tab === "exams");
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}

// Dynamic offline-safe exam loader (<script> tag avoids file:// CORS!)
function loadExamScript(examMeta, callback) {
  window.TOEFL_EXAMS = window.TOEFL_EXAMS || {};
  if (window.TOEFL_EXAMS[examMeta.id]) {
    callback(window.TOEFL_EXAMS[examMeta.id]);
    return;
  }
  const s = document.createElement("script");
  s.src = examMeta.file;
  s.onload = () => callback(window.TOEFL_EXAMS[examMeta.id]);
  s.onerror = () => alert("Không thể tải tệp đề thi: " + examMeta.file);
  document.body.appendChild(s);
}

function startExam(examId, mode) {
  const meta = (window.TOEFL_INDEX || []).find(x => x.id === examId);
  if (!meta) return;
  loadExamScript(meta, (examData) => {
    stopTimer();
    state.view = "exam_room";
    state.exam = examData;
    state.mode = mode;
    state.activeSection = mode === "full" ? "s1" : mode;
    state.activePassageId = (examData.section3.passages[0] && examData.section3.passages[0].id) || 1;
    state.answers = {};
    state.flags = {};
    state.submitted = false;
    state.onlyWrong = false;
    state.timerPaused = false;
    state.unlimitedTime = false;

    const mins = mode === "full" ? 115 : (mode === "s1" ? 35 : (mode === "s2" ? 25 : 55));
    state.timerSec = mins * 60;
    startTimerLoop();

    document.getElementById("navKnowledge").classList.remove("active");
    document.getElementById("navExams").classList.add("active");
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  });
}

function startTimerLoop() {
  stopTimer();
  state.timerInterval = setInterval(() => {
    if (state.submitted || state.timerPaused || state.unlimitedTime) return;
    if (state.timerSec > 0) {
      state.timerSec--;
      const el = document.getElementById("timerDisplay");
      if (el) {
        el.textContent = formatTime(state.timerSec);
        el.parentElement.classList.toggle("urgent", state.timerSec <= 300);
      }
      if (state.timerSec === 0) {
        alert("Hết thời gian làm bài! Hệ thống sẽ tự động nộp bài và chấm điểm.");
        submitExam(true);
      }
    }
  }, 1000);
}

function formatTime(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function togglePauseTimer() {
  state.timerPaused = !state.timerPaused;
  renderExamTopbarOnly();
}
function toggleUnlimited() {
  state.unlimitedTime = !state.unlimitedTime;
  renderExamTopbarOnly();
}

function renderExamTopbarOnly() {
  const el = document.getElementById("timerControls");
  if (!el) return;
  const label = state.unlimitedTime ? "∞ Tự luyện" : formatTime(state.timerSec);
  el.innerHTML = `
    <div class="timer-box ${!state.unlimitedTime && state.timerSec <= 300 ? "urgent" : ""}">
      ⏱ <span id="timerDisplay">${label}</span>
    </div>
    ${!state.submitted ? `
      <button class="btn btn-sm" onclick="togglePauseTimer()">${state.timerPaused ? "▶ Tiếp tục" : "⏸ Tạm dừng"}</button>
      <button class="btn btn-sm" onclick="toggleUnlimited()">${state.unlimitedTime ? "Bật đồng hồ" : "∞ Không giới hạn"}</button>
    ` : ""}
  `;
}

// ===================== RENDER DISPATCH =====================
function render() {
  const root = document.getElementById("appRoot");
  if (state.view === "knowledge") root.innerHTML = renderKnowledgeView();
  else if (state.view === "exams") root.innerHTML = renderExamsDirectory();
  else root.innerHTML = renderExamRoom();
}

// ===================== 1. KNOWLEDGE HUB =====================
function setKnowledgeTab(t) {
  state.knowledgeTab = t;
  render();
}

function getFilteredGrammarRules() {
  const kb = window.TOEFL_KNOWLEDGE;
  const mastered = loadMasteredGrammar();
  const q = state.grammarQuery.trim().toLowerCase();
  return kb.grammar_rules.filter(r => {
    if (state.grammarGroup === "Chưa thuộc" && mastered[r.id]) return false;
    if (state.grammarGroup !== "Tất cả" && state.grammarGroup !== "Chưa thuộc" && r.group !== state.grammarGroup) return false;
    if (!q) return true;
    return (r.title + " " + r.formula + " " + r.explain + " " + r.trap + " " + (r.group || "")).toLowerCase().includes(q);
  });
}

function buildGrammarCardsHtml() {
  const mastered = loadMasteredGrammar();
  const filtered = getFilteredGrammarRules();
  if (!filtered.length) {
    return `<div class="card" style="grid-column:1/-1; text-align:center; color:var(--muted)">Không tìm thấy công thức nào khớp bộ lọc.</div>`;
  }
  return filtered.map(r => {
    const isMastered = !!mastered[r.id];
    return `
      <div class="card ${isMastered ? "mastered" : ""}">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
          <div>
            <div style="font-size:11.5px; color:var(--muted); font-weight:600; margin-bottom:2px">${esc(r.group || "")}</div>
            <h3 style="margin:0">${r.id}. ${r.title}</h3>
          </div>
          <div style="display:flex; gap:6px; align-items:center; flex-shrink:0;">
            <span class="badge badge-blue">${r.tag}</span>
            <button class="master-btn ${isMastered ? "on" : ""}" onclick="toggleMasteredGrammar(${r.id})" title="Đánh dấu đã nắm chắc công thức này">
              ${isMastered ? "✓ Đã thuộc" : "○ Chưa thuộc"}
            </button>
          </div>
        </div>
        <div class="formula-box">${r.formula}</div>
        <p style="font-size:14px; margin:6px 0 8px">${r.explain}</p>
        ${r.examples.map(ex => `<div class="ex-item ${ex.ok ? "ok" : "bad"}">${ex.ok ? "✅" : "❌"} ${ex.text}</div>`).join("")}
        <div class="trap-box">⚠️ <b>Bẫy TOEFL:</b> ${r.trap}</div>
      </div>
    `;
  }).join("");
}

function updateGrammarGridOnly() {
  const kb = window.TOEFL_KNOWLEDGE;
  const grid = document.getElementById("grammarGrid");
  if (!grid) return render();
  const filtered = getFilteredGrammarRules();
  const masteredCount = kb.grammar_rules.filter(r => loadMasteredGrammar()[r.id]).length;
  grid.innerHTML = buildGrammarCardsHtml();
  const cntEl = document.getElementById("grammarCount");
  if (cntEl) cntEl.textContent = `Hiển thị ${filtered.length}/${kb.grammar_rules.length} chủ điểm`;
  const progTxt = document.getElementById("grammarMasterText");
  if (progTxt) progTxt.textContent = `${masteredCount}/${kb.grammar_rules.length} đã thuộc (${Math.round((masteredCount / kb.grammar_rules.length) * 100)}%)`;
  const progFill = document.getElementById("grammarMasterFill");
  if (progFill) progFill.style.width = `${Math.round((masteredCount / kb.grammar_rules.length) * 100)}%`;
}

function getFilteredVocabList() {
  const kb = window.TOEFL_KNOWLEDGE;
  const q = state.vocabQuery.trim().toLowerCase();
  return kb.vocab.filter(v =>
    (state.vocabCat === "Tất cả" || v.cat === state.vocabCat) &&
    (!q || (v.word + " " + v.vn + " " + v.cat).toLowerCase().includes(q))
  );
}

function buildVocabCardsHtml() {
  const list = getFilteredVocabList();
  if (!list.length) {
    return `<div class="card" style="grid-column:1/-1; text-align:center; color:var(--muted)">Không tìm thấy từ vựng nào phù hợp.</div>`;
  }
  return list.map((v, i) => {
    const key = v.word;
    const masked = state.vocabHideMeaning && !state.vocabRevealed[key];
    return `
      <div class="vocab-card ${state.vocabHideMeaning ? "flash-mode" : ""}" onclick="if(state.vocabHideMeaning) toggleVocabReveal('${esc(key).replace(/'/g, "\\'")}')">
        <span class="badge ${v.cat === "Đồng nghĩa tủ S3" ? "badge-green" : "badge-blue"}" style="margin-bottom:5px">${esc(v.cat)}</span>
        <div class="vocab-word">${esc(v.word)}</div>
        <div class="vocab-vn ${masked ? "masked" : ""}">${esc(v.vn)}</div>
      </div>
    `;
  }).join("");
}

function updateVocabGridOnly() {
  const grid = document.getElementById("vocabGrid");
  if (!grid) return render();
  const list = getFilteredVocabList();
  grid.innerHTML = buildVocabCardsHtml();
  const cntEl = document.getElementById("vocabCount");
  if (cntEl) cntEl.textContent = `Hiển thị ${list.length}/${window.TOEFL_KNOWLEDGE.vocab.length} từ`;
}

function toggleVocabReveal(key) {
  state.vocabRevealed[key] = !state.vocabRevealed[key];
  updateVocabGridOnly();
}

function toggleIdiomReveal(expr) {
  state.idiomRevealed[expr] = !state.idiomRevealed[expr];
  render();
}

function renderKnowledgeView() {
  const kb = window.TOEFL_KNOWLEDGE;
  const tabs = [
    ["overview", "🎯 Tổng quan & CEFR"],
    ["listening", "🎧 Mẹo Nghe & Idioms (S1)"],
    ["grammar", `📐 ${kb.grammar_rules.length} Công thức Ngữ pháp (S2)`],
    ["reading", `📖 ${kb.reading_tips.length} Dạng Đọc hiểu (S3)`],
    ["vocab", `🔤 Từ vựng Tủ (${kb.vocab.length})`],
    ["quiz", `⚡ Luyện nhanh (${kb.mini_quiz.length} câu)`]
  ];

  let bodyHtml = "";
  if (state.knowledgeTab === "overview") {
    bodyHtml = `
      <div class="grid-3">
        ${kb.overview.sections.map(s => `
          <div class="card" style="border-top: 4px solid ${s.color}">
            <h3>${s.name}</h3>
            <div class="exam-meta">
              <span class="badge badge-blue">${s.qs} câu hỏi</span>
              <span class="badge badge-warn">${s.mins} phút</span>
            </div>
            <p style="font-size:13.8px; color:var(--muted); margin:8px 0;">${s.parts}</p>
            <div class="trap-box">💡 <b>Mẹo làm bài:</b> ${s.tip}</div>
          </div>
        `).join("")}
      </div>
      <div class="card" style="margin-top:16px">
        <h3>📊 Công thức tính điểm &amp; Bảng quy đổi chuẩn ETS (IIG Việt Nam) sang CEFR</h3>
        <div class="formula-box">${kb.overview.formula}</div>
        <div class="trap-box" style="margin:10px 0 14px">🛡️ <b>Nguyên tắc sống còn:</b> ${kb.overview.golden_rule}</div>
        <div style="overflow-x:auto;">
          <table class="cefr-table">
            <thead>
              <tr>
                <th>Cấp độ CEFR</th>
                <th>Tổng điểm TOEFL ITP</th>
                <th>Chứng chỉ ETS</th>
                <th>Mức tối thiểu từng phần</th>
                <th>Ý nghĩa thực tế</th>
              </tr>
            </thead>
            <tbody>
              ${(kb.overview.cefr || []).map(c => `
                <tr>
                  <td><strong style="color:${c.color}; font-size:15px">${c.level}</strong></td>
                  <td><strong>${c.range}</strong></td>
                  <td>${c.cert}</td>
                  <td style="font-size:12.8px; color:var(--muted)">${c.mins}</td>
                  <td>${c.desc}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        <div style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="setKnowledgeTab('grammar')">📐 Học ngay ${kb.grammar_rules.length} Công thức Ngữ pháp →</button>
          <button class="btn" onclick="setKnowledgeTab('listening')">🎧 Xem mẹo Nghe &amp; 20 Idioms →</button>
          <button class="btn btn-success" onclick="showHome('exams')">📝 Vào Phòng thi 15 Đề ngay →</button>
        </div>
      </div>
    `;
  } else if (state.knowledgeTab === "listening") {
    const idioms = kb.listening_idioms || [];
    bodyHtml = `
      <div class="grid-2">
        ${kb.listening_tips.map(t => `
          <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
              <h3 style="margin:0">${t.title}</h3>
              <span class="badge badge-blue">${t.badge}</span>
            </div>
            <p style="margin:6px 0 10px; font-size:14.2px">${t.summary}</p>
            ${t.examples.map(e => `<div class="ex-item ok">🎧 ${e}</div>`).join("")}
          </div>
        `).join("")}
      </div>
      <div class="card" style="margin-top:18px">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <div>
            <h3 style="margin:0">💬 ${idioms.length} Thành ngữ (Idioms) &amp; Cụm động từ "Tủ" Part A (Skills 16–17)</h3>
            <div style="font-size:13.2px; color:var(--muted)">Nguyên tắc vàng: TUYỆT ĐỐI không chọn đáp án dịch nghĩa đen! Luôn chọn diễn đạt đồng nghĩa (Paraphrase).</div>
          </div>
          <button class="btn btn-sm ${state.idiomHideMeaning ? "btn-primary" : ""}" onclick="state.idiomHideMeaning=!state.idiomHideMeaning; state.idiomRevealed={}; render();">
            ${state.idiomHideMeaning ? "👁 Hiện tất cả nghĩa" : "🃏 Chế độ Tự kiểm tra (Ẩn nghĩa)"}
          </button>
        </div>
        <div class="vocab-grid">
          ${idioms.map(item => {
            const masked = state.idiomHideMeaning && !state.idiomRevealed[item.expr];
            return `
              <div class="idiom-card ${state.idiomHideMeaning ? "vocab-card flash-mode" : ""}" onclick="if(state.idiomHideMeaning) toggleIdiomReveal('${esc(item.expr).replace(/'/g, "\\'")}')">
                <div class="idiom-expr">${esc(item.expr)}</div>
                <div class="idiom-meaning ${masked ? "vocab-vn masked" : ""}">${esc(item.meaning)}</div>
                <div class="idiom-ex">"${esc(item.ex)}"</div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  } else if (state.knowledgeTab === "grammar") {
    const groups = ["Tất cả", ...new Set(kb.grammar_rules.map(r => r.group)), "Chưa thuộc"];
    const masteredCount = kb.grammar_rules.filter(r => loadMasteredGrammar()[r.id]).length;
    const pct = Math.round((masteredCount / kb.grammar_rules.length) * 100);
    const filtered = getFilteredGrammarRules();
    bodyHtml = `
      <div class="card" style="margin-bottom:14px">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <b>🚀 Quy trình quét 3 bước vàng (35 giây/câu):</b>
            <span style="font-size:13.8px; color:var(--muted)">(1) Khung câu đủ 1 S + 1 V chính → (2) Từ loại, Mạo từ &amp; V-ing/V3 → (3) Hòa hợp, Song song, So sánh &amp; Giới từ.</span>
          </div>
          <div style="display:flex; align-items:center; gap:10px; min-width:260px;">
            <div class="progress-wrap"><div class="progress-fill" id="grammarMasterFill" style="width:${pct}%"></div></div>
            <span id="grammarMasterText" style="font-size:13px; font-weight:700; color:var(--success); white-space:nowrap">${masteredCount}/${kb.grammar_rules.length} đã thuộc (${pct}%)</span>
          </div>
        </div>
      </div>
      <div class="vocab-toolbar">
        <input class="search-input" placeholder="🔍 Tìm công thức (đảo ngữ, mạo từ, rút gọn, V2, so sánh...)"
          value="${esc(state.grammarQuery)}" oninput="state.grammarQuery=this.value; updateGrammarGridOnly();" />
        <div class="subtabs" style="margin:0">
          ${groups.map(g => {
            const shortLbl = g.replace(/^Nhóm [I]+ — /, "");
            return `<button class="subtab ${state.grammarGroup === g ? "active" : ""}" onclick="state.grammarGroup='${esc(g)}'; render();">${shortLbl}</button>`;
          }).join("")}
        </div>
        <span id="grammarCount" style="align-self:center; font-size:13px; color:var(--muted)">Hiển thị ${filtered.length}/${kb.grammar_rules.length} chủ điểm</span>
      </div>
      <div class="grid-2" id="grammarGrid">
        ${buildGrammarCardsHtml()}
      </div>
    `;
  } else if (state.knowledgeTab === "reading") {
    bodyHtml = `
      <div class="card" style="margin-bottom:16px">
        <h3>⏱ Quy trình vàng chinh phục 1 bài đọc trong 10–11 phút</h3>
        <p style="margin:6px 0 8px; font-size:14.2px">
          <b>Bước 1 (45 giây):</b> Đọc câu đầu của từng đoạn để nắm khung bài →
          <b>Bước 2 (6–7 phút):</b> Làm các câu có số dòng (Từ vựng, Từ thay thế, Mục đích nhắc đến, Chi tiết) trước →
          <b>Bước 3 (2 phút):</b> Làm câu Ngoại lệ (EXCEPT) &amp; Suy luận →
          <b>Bước 4 (30 giây):</b> Chốt câu Ý chính (Main Idea) &amp; Bố cục cuối cùng!
        </p>
        <div class="trap-box">⚠️ <b>2 Nguyên tắc ETS bắt buộc nhớ:</b> (1) <b>Chỉ tin bài đọc, KHÔNG dùng kiến thức ngoài đời!</b> (2) Cảnh giác đáp án chứa từ cực đoan (<code>always, never, only, all, completely, impossible</code>) — đa số là bẫy!</div>
      </div>
      <div class="grid-2">
        ${kb.reading_tips.map(rt => `
          <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <h3 style="margin:0">${rt.type}</h3>
              ${rt.freq ? `<span class="badge badge-green">${esc(rt.freq)}</span>` : ""}
            </div>
            <div class="formula-box" style="font-size:13px">Dấu hiệu nhận biết: ${esc(rt.clues)}</div>
            <p style="margin:6px 0 0; font-size:14px">${rt.strategy}</p>
          </div>
        `).join("")}
      </div>
    `;
  } else if (state.knowledgeTab === "vocab") {
    const cats = ["Tất cả", ...new Set(kb.vocab.map(v => v.cat))];
    const list = getFilteredVocabList();
    bodyHtml = `
      <div class="vocab-toolbar">
        <input class="search-input" placeholder="🔍 Tìm từ tiếng Anh, đồng nghĩa hoặc nghĩa tiếng Việt..."
          value="${esc(state.vocabQuery)}" oninput="state.vocabQuery=this.value; updateVocabGridOnly();" />
        <button class="btn btn-sm ${state.vocabHideMeaning ? "btn-primary" : ""}" onclick="state.vocabHideMeaning=!state.vocabHideMeaning; state.vocabRevealed={}; render();">
          ${state.vocabHideMeaning ? "👁 Hiện tất cả nghĩa" : "🃏 Chế độ Tự kiểm tra (Ẩn nghĩa)"}
        </button>
        <span id="vocabCount" style="align-self:center; font-size:13px; color:var(--muted)">Hiển thị ${list.length}/${kb.vocab.length} từ</span>
      </div>
      <div class="subtabs" style="margin-bottom:14px">
        ${cats.map(c => `<button class="subtab ${state.vocabCat === c ? "active" : ""}" onclick="state.vocabCat='${esc(c)}'; render();">${esc(c)}</button>`).join("")}
      </div>
      <div class="vocab-grid" id="vocabGrid">
        ${buildVocabCardsHtml()}
      </div>
    `;
  } else if (state.knowledgeTab === "quiz") {
    const allQs = kb.mini_quiz;
    const filteredEntries = allQs
      .map((item, origIdx) => ({ item, origIdx }))
      .filter(({ item }) => state.miniQuizFilter === "all" || item.sec === state.miniQuizFilter);
    const answered = filteredEntries.filter(({ origIdx }) => Boolean(state.miniQuizAnswers[origIdx])).length;
    const correct = filteredEntries.reduce((acc, { item, origIdx }) => acc + (state.miniQuizAnswers[origIdx] === item.ans ? 1 : 0), 0);
    const s1Cnt = allQs.filter(q => q.sec === "s1").length;
    const s2Cnt = allQs.filter(q => q.sec === "s2").length;
    const s3Cnt = allQs.filter(q => q.sec === "s3").length;
    bodyHtml = `
      <div class="card" style="margin-bottom:14px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <h3 style="margin:0">⚡ Kiểm tra nhanh ${allQs.length} câu thực chiến (S1 Nghe · S2 Ngữ pháp · S3 Đọc)</h3>
          <div style="font-size:13.5px; color:var(--muted)">Bám sát 15 đề thi thật — chọn đáp án để xem giải thích chi tiết từng bẫy ngay lập tức!</div>
        </div>
        <div style="display:flex; gap:10px; align-items:center;">
          <span class="badge badge-green" style="font-size:14px; padding:6px 12px">Đúng: ${correct} / ${answered} (Đang xem ${filteredEntries.length} câu)</span>
          <button class="btn btn-sm" onclick="state.miniQuizAnswers={}; render();">↺ Làm lại</button>
        </div>
      </div>
      <div class="subtabs" style="margin-bottom:14px">
        <button class="subtab ${state.miniQuizFilter === "all" ? "active" : ""}" onclick="state.miniQuizFilter='all'; render();">Tất cả (${allQs.length})</button>
        <button class="subtab ${state.miniQuizFilter === "s1" ? "active" : ""}" onclick="state.miniQuizFilter='s1'; render();">🎧 S1 Nghe &amp; Idioms (${s1Cnt})</button>
        <button class="subtab ${state.miniQuizFilter === "s2" ? "active" : ""}" onclick="state.miniQuizFilter='s2'; render();">📐 S2 Ngữ pháp (${s2Cnt})</button>
        <button class="subtab ${state.miniQuizFilter === "s3" ? "active" : ""}" onclick="state.miniQuizFilter='s3'; render();">📖 S3 Đọc hiểu (${s3Cnt})</button>
      </div>
      ${filteredEntries.map(({ item, origIdx }, dispIdx) => {
        const picked = state.miniQuizAnswers[origIdx];
        const isDone = Boolean(picked);
        return `
          <div class="q-card ${isDone ? (picked === item.ans ? "correct" : "wrong") : ""}">
            <div class="q-head">
              <span class="q-num">Câu ${dispIdx + 1}</span>
              <div class="q-stem">${item.q}</div>
            </div>
            <div class="opt-list ${item.sec === "s2" ? "inline-4" : ""}">
              ${["A","B","C","D"].map(ltr => {
                let cls = "opt-btn";
                if (isDone) {
                  if (ltr === item.ans) cls += " ans-correct";
                  else if (ltr === picked) cls += " ans-wrong";
                }
                return `<button class="${cls}" onclick="state.miniQuizAnswers[${origIdx}]='${ltr}'; render();">
                  <span class="opt-letter">${ltr}</span><span>${esc(item.opts[ltr])}</span>
                </button>`;
              }).join("")}
            </div>
            ${isDone ? `<div class="trap-box" style="margin-top:10px; background:var(--surface-2); border-color:${picked===item.ans?'var(--success)':'var(--danger)'}">
              ${picked === item.ans ? "✅ <b>Chính xác!</b>" : `❌ <b>Chưa đúng — Đáp án là (${item.ans}).</b>`} ${item.exp}
            </div>` : ""}
          </div>
        `;
      }).join("")}
    `;
  }

  return `
    <div class="container">
      <div class="hero">
        <div>
          <h1>Cẩm nang Kiến thức TOEFL ITP Level 1</h1>
          <p>Bao phủ trọn bộ chuẩn <b>ETS &amp; 60 kỹ năng Longman</b>, đối chiếu trực tiếp <b>15 bộ đề thi thật</b>: chiến thuật Nghe &amp; 20 Idioms — 20 Công thức Ngữ pháp — 8 Dạng Đọc hiểu &amp; Từ vựng tủ.</p>
        </div>
        <div class="hero-stats">
          <div class="stat-pill"><strong>${kb.grammar_rules.length}</strong><span>Công thức Ngữ pháp</span></div>
          <div class="stat-pill"><strong>${kb.vocab.length + (kb.listening_idioms ? kb.listening_idioms.length : 0)}</strong><span>Từ tủ &amp; Idioms</span></div>
          <div class="stat-pill"><strong>15 Đề</strong><span>Online + MP3</span></div>
          <div class="stat-pill"><strong>310–677</strong><span>Quy đổi ETS</span></div>
        </div>
      </div>
      <div class="subtabs">
        ${tabs.map(([id, lbl]) => `<button class="subtab ${state.knowledgeTab === id ? "active" : ""}" onclick="setKnowledgeTab('${id}')">${lbl}</button>`).join("")}
      </div>
      ${bodyHtml}
    </div>
  `;
}

// ===================== 2. EXAMS DIRECTORY =====================
function renderExamsDirectory() {
  const exams = window.TOEFL_INDEX || [];
  const hist = loadHistory();

  const filtered = exams.filter(ex => {
    if (state.examFilter === "full_keys") return ex.key_counts.total >= 115;
    if (state.examFilter === "script") return ex.has_script;
    return true;
  });

  const fullKeyCount = exams.filter(x => x.key_counts.total >= 115).length;
  const scriptCount = exams.filter(x => x.has_script).length;

  return `
    <div class="container">
      <div class="hero">
        <div>
          <h1>Phòng Thi Trực Tuyến TOEFL ITP (15 Bộ Đề Thật)</h1>
          <p>Làm bài trực tiếp ngay trên trình duyệt với đầy đủ <b>Audio MP3 bài nghe</b>, <b>gạch chân chuẩn câu tìm lỗi sai</b>, <b>chia đôi màn hình Đọc hiểu</b> và <b>chấm điểm quy đổi 310–677 tức thì</b>.</p>
        </div>
        <div class="hero-stats">
          <div class="stat-pill"><strong>${exams.length}</strong><span>Bộ đề hoàn chỉnh</span></div>
          <div class="stat-pill"><strong>${fullKeyCount}</strong><span>Đề full đáp án</span></div>
          <div class="stat-pill"><strong>15 MP3</strong><span>Nghe trực tiếp</span></div>
        </div>
      </div>

      <div class="subtabs">
        <button class="subtab ${state.examFilter === "all" ? "active" : ""}" onclick="state.examFilter='all'; render();">Tất cả (${exams.length} đề)</button>
        <button class="subtab ${state.examFilter === "full_keys" ? "active" : ""}" onclick="state.examFilter='full_keys'; render();">✅ Đầy đủ đáp án chấm tự động (${fullKeyCount} đề)</button>
        <button class="subtab ${state.examFilter === "script" ? "active" : ""}" onclick="state.examFilter='script'; render();">📄 Có Script bài nghe (${scriptCount} đề)</button>
      </div>

      <div class="grid-3">
        ${filtered.map(ex => {
          const kc = ex.key_counts.total;
          const totalQ = ex.counts.s1 + ex.counts.s2 + ex.counts.s3;
          let keyBadge = `<span class="badge badge-warn">Chế độ tự luyện (chưa có đáp án PDF)</span>`;
          if (kc >= 115) keyBadge = `<span class="badge badge-green">✅ Tự chấm chuẩn (${kc}/${totalQ} câu)</span>`;
          else if (kc > 0) keyBadge = `<span class="badge badge-blue">✔ Có đáp án một phần (${kc}/${totalQ} câu)</span>`;

          const rec = hist[ex.id] && hist[ex.id][0];
          const histHtml = rec
            ? `<div class="best-score-bar">🏆 Lần gần nhất (${rec.modeLabel}): ${rec.summary} · ${rec.date}</div>`
            : "";

          return `
            <div class="card exam-card">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <h3 style="margin:0; font-size:18px">${esc(ex.title)}</h3>
                  <span style="font-size:12px; color:var(--muted); font-weight:600">${totalQ} câu</span>
                </div>
                <div class="exam-meta">
                  ${keyBadge}
                  <span class="badge badge-blue">🎧 Audio MP3</span>
                  ${ex.has_script ? `<span class="badge badge-green">📄 Có Script</span>` : ""}
                  ${ex.s1_stems ? `<span class="badge badge-blue">💬 ${ex.s1_stems}/50 câu hỏi Nghe</span>` : ""}
                </div>
                <div style="font-size:12.8px; color:var(--muted); margin-top:4px">
                  S1 Nghe: <b>${ex.counts.s1}</b> · S2 Ngữ pháp: <b>${ex.counts.s2}</b> · S3 Đọc: <b>${ex.counts.s3}</b> (${ex.counts.passages} bài đọc)
                </div>
                ${histHtml}
              </div>
              <div class="exam-actions">
                <button class="btn btn-primary btn-full" onclick="startExam('${ex.id}', 'full')">🚀 Thi Full Test (115 phút)</button>
                <button class="btn btn-sm" onclick="startExam('${ex.id}', 's1')">🎧 S1 Nghe (35p)</button>
                <button class="btn btn-sm" onclick="startExam('${ex.id}', 's2')">📐 S2 Ngữ pháp (25p)</button>
                <button class="btn btn-sm btn-full" onclick="startExam('${ex.id}', 's3')">📖 S3 Đọc hiểu (55p)</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

// ===================== 3. EXAM ROOM =====================
function getSectionQuestions(sec) {
  if (!state.exam) return [];
  if (sec === "s1") return state.exam.section1;
  if (sec === "s2") return state.exam.section2;
  return state.exam.section3.questions;
}

function getActiveSections() {
  return state.mode === "full" ? ["s1", "s2", "s3"] : [state.mode];
}

function switchSection(sec) {
  state.activeSection = sec;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function selectOption(sec, num, letter) {
  if (state.submitted) return;
  const key = `${sec}_${num}`;
  state.answers[key] = letter;

  // Fast DOM update without full re-render (preserves Audio playback position!)
  const card = document.getElementById(`qcard_${sec}_${num}`);
  if (card) {
    card.querySelectorAll(".opt-btn").forEach(btn => {
      btn.classList.toggle("selected", btn.dataset.opt === letter);
    });
    card.querySelectorAll(".u-phrase").forEach(sp => {
      sp.classList.toggle("picked", sp.dataset.opt === letter);
    });
  }
  const dot = document.getElementById(`qdot_${sec}_${num}`);
  if (dot) dot.classList.add("done");
  updateProgressCounter();
}

function toggleFlag(sec, num) {
  const key = `${sec}_${num}`;
  state.flags[key] = !state.flags[key];
  const btn = document.getElementById(`flag_${sec}_${num}`);
  if (btn) btn.classList.toggle("flagged", !!state.flags[key]);
  const dot = document.getElementById(`qdot_${sec}_${num}`);
  if (dot) dot.classList.toggle("flagged", !!state.flags[key]);
}

function updateProgressCounter() {
  const secs = getActiveSections();
  let total = 0, done = 0;
  secs.forEach(s => {
    getSectionQuestions(s).forEach(q => {
      total++;
      if (state.answers[`${s}_${q.num}`]) done++;
    });
  });
  const el = document.getElementById("progressText");
  if (el) el.textContent = `${done}/${total} đã chọn`;
}

function scrollToQuestion(sec, num, passageId) {
  if (sec === "s3" && passageId && state.activePassageId !== passageId) {
    state.activePassageId = passageId;
    render();
    setTimeout(() => {
      const el = document.getElementById(`qcard_${sec}_${num}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 40);
    return;
  }
  const el = document.getElementById(`qcard_${sec}_${num}`);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
}

function seekAudio(delta) {
  const a = document.getElementById("listeningAudio");
  if (a) a.currentTime = Math.max(0, a.currentTime + delta);
}
function setAudioRate(rate) {
  const a = document.getElementById("listeningAudio");
  if (a) a.playbackRate = rate;
}
function toggleListeningQuestions() {
  state.showListeningQuestions = !state.showListeningQuestions;
  const btn = document.getElementById("toggleListeningQBtn");
  if (btn) {
    btn.classList.toggle("btn-primary", state.showListeningQuestions);
    btn.textContent = state.showListeningQuestions ? "👁 Đang hiện câu hỏi" : "🎧 Ẩn câu hỏi (Thi thật)";
  }
  getSectionQuestions("s1").forEach(q => {
    const card = document.getElementById(`qcard_s1_${q.num}`);
    if (!card) return;
    const stemEl = card.querySelector(".q-stem");
    if (!stemEl) return;
    if (q.stem && state.showListeningQuestions) {
      stemEl.textContent = q.stem;
    } else if (q.stem && !state.showListeningQuestions) {
      stemEl.innerHTML = `<span style="color:var(--muted); font-size:13.5px">🎧 Chế độ thi thật — Nghe băng đọc câu hỏi và chọn A, B, C hoặc D</span>`;
    }
  });
}
function openScriptModal() {
  if (!state.exam || !state.exam.has_script) return;
  document.getElementById("scriptModalTitle").textContent = `Script Bài Nghe — ${state.exam.title}`;
  document.getElementById("scriptModalBody").textContent = state.exam.script;
  document.getElementById("scriptModal").classList.remove("hidden");
}
function closeScriptModal() {
  document.getElementById("scriptModal").classList.add("hidden");
}

function computeScores() {
  const secs = getActiveSections();
  const res = {};
  secs.forEach(s => {
    const qs = getSectionQuestions(s);
    let graded = 0, correct = 0, answered = 0;
    qs.forEach(q => {
      const pick = state.answers[`${s}_${q.num}`];
      if (pick) answered++;
      if (q.answer) {
        graded++;
        if (pick === q.answer) correct++;
      }
    });
    const table = s === "s1" ? ETS_S1 : (s === "s2" ? ETS_S2 : ETS_S3);
    const stdTotal = s === "s2" ? 40 : 50;
    res[s] = { total: qs.length, answered, graded, correct, scaled: calcScaled(table, correct, graded, stdTotal) };
  });

  let overall = null;
  if (state.mode === "full" && res.s1.scaled && res.s2.scaled && res.s3.scaled) {
    overall = Math.round(((res.s1.scaled + res.s2.scaled + res.s3.scaled) * 10) / 3);
  }
  return { perSec: res, overall };
}

function submitExam(auto = false) {
  if (!auto) {
    const secs = getActiveSections();
    let total = 0, done = 0;
    secs.forEach(s => getSectionQuestions(s).forEach(q => { total++; if (state.answers[`${s}_${q.num}`]) done++; }));
    const msg = done < total
      ? `Bạn mới làm ${done}/${total} câu. Bạn có chắc chắn muốn nộp bài và xem đáp án?`
      : `Bạn đã hoàn thành ${done}/${total} câu. Nộp bài và chấm điểm ngay?`;
    if (!confirm(msg)) return;
  }
  state.submitted = true;
  stopTimer();

  const sc = computeScores();
  const now = new Date();
  const dateStr = `${now.getDate()}/${now.getMonth() + 1} ${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
  const modeLabel = state.mode === "full" ? "Full Test" : state.mode.toUpperCase();
  let summary = "";
  if (sc.overall) summary = `${sc.overall}/677 điểm`;
  else {
    const parts = Object.entries(sc.perSec).map(([k, v]) => v.graded ? `${k.toUpperCase()}: ${v.correct}/${v.graded}` : `${k.toUpperCase()}: ${v.answered}/${v.total} đã làm`);
    summary = parts.join(" · ");
  }
  saveHistory(state.exam.id, { modeLabel, summary, date: dateStr });

  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestionCard(sec, q) {
  const key = `${sec}_${q.num}`;
  const picked = state.answers[key] || "";
  const flagged = !!state.flags[key];
  const hasKey = Boolean(q.answer);
  let cardCls = "q-card";
  if (state.submitted && hasKey) {
    cardCls += (picked === q.answer) ? " correct" : " wrong";
  }

  if (state.submitted && state.onlyWrong && hasKey && picked === q.answer) {
    return "";
  }

  // Stem HTML (supports clickable underlined spans in S2 Part B & toggleable Listening stems!)
  let stemHtml = "";
  if (sec === "s2" && q.part === "written_expression" && q.stem_html) {
    // Inject picked class & onclick handlers directly on .u-phrase spans
    stemHtml = q.stem_html.replace(/<span class="u-phrase" data-opt="([A-D])">/g, (_, ltr) => {
      const pk = picked === ltr ? " picked" : "";
      return `<span class="u-phrase${pk}" data-opt="${ltr}" onclick="selectOption('${sec}', ${q.num}, '${ltr}')">`;
    });
  } else if (sec === "s1") {
    if (q.stem && state.showListeningQuestions) {
      stemHtml = esc(q.stem);
    } else if (q.stem && !state.showListeningQuestions) {
      stemHtml = `<span style="color:var(--muted); font-size:13.5px">🎧 Chế độ thi thật — Nghe băng đọc câu hỏi và chọn A, B, C hoặc D</span>`;
    } else {
      stemHtml = `<span style="color:var(--muted); font-size:13.5px">🎧 Nghe băng MP3 đọc câu hỏi và chọn đáp án đúng nhất <span style="opacity:.78">(đề gốc chỉ đọc câu hỏi trên Audio)</span></span>`;
    }
  } else if (q.stem) {
    stemHtml = esc(q.stem);
  } else {
    stemHtml = `<span style="color:var(--muted); font-size:13.5px">Nghe băng và chọn đáp án đúng nhất</span>`;
  }

  const inline4 = (sec === "s2" && q.part === "written_expression");
  const optsHtml = ["A", "B", "C", "D"].map(ltr => {
    const txt = q.options[ltr] || `(${ltr})`;
    let cls = "opt-btn";
    if (!state.submitted && picked === ltr) cls += " selected";
    if (state.submitted && hasKey) {
      if (ltr === q.answer) cls += " ans-correct";
      else if (ltr === picked) cls += " ans-wrong";
    } else if (state.submitted && picked === ltr) {
      cls += " selected";
    }
    return `
      <button class="${cls}" data-opt="${ltr}" onclick="selectOption('${sec}', ${q.num}, '${ltr}')">
        <span class="opt-letter">${ltr}</span>
        <span>${esc(txt)}</span>
      </button>
    `;
  }).join("");

  let feedback = "";
  if (state.submitted) {
    if (hasKey) {
      feedback = picked === q.answer
        ? `<div style="margin-top:8px; font-size:13px; color:var(--success); font-weight:700">✅ Chính xác! Đáp án (${q.answer})</div>`
        : `<div style="margin-top:8px; font-size:13px; color:var(--danger); font-weight:700">❌ ${picked ? `Bạn chọn (${picked})` : "Bỏ trống"} · Đáp án đúng: (${q.answer})</div>`;
    } else {
      feedback = `<div style="margin-top:8px; font-size:12.5px; color:var(--muted)">ℹ️ Câu này chưa có đáp án tự động trong tệp gốc.</div>`;
    }
  }

  return `
    <div class="${cardCls}" id="qcard_${sec}_${q.num}">
      <div class="q-head">
        <span class="q-num">${q.num}</span>
        <div class="q-stem">${stemHtml}</div>
        <button class="flag-btn ${flagged ? "flagged" : ""}" id="flag_${sec}_${q.num}" onclick="toggleFlag('${sec}', ${q.num})" title="Đánh dấu xem lại">🚩</button>
      </div>
      <div class="opt-list ${inline4 ? "inline-4" : ""}">${optsHtml}</div>
      ${feedback}
    </div>
  `;
}

function renderExamRoom() {
  const ex = state.exam;
  const secs = getActiveSections();
  const sec = state.activeSection;
  const qs = getSectionQuestions(sec);

  // Progress counts
  let totalAll = 0, doneAll = 0;
  secs.forEach(s => getSectionQuestions(s).forEach(q => { totalAll++; if (state.answers[`${s}_${q.num}`]) doneAll++; }));

  // Result Banner if submitted
  let resultHtml = "";
  if (state.submitted) {
    const sc = computeScores();
    const cefr = getCefrInfo(sc.overall);
    const secBadges = Object.entries(sc.perSec).map(([k, v]) => {
      const name = k === "s1" ? "S1 Nghe" : (k === "s2" ? "S2 Ngữ pháp" : "S3 Đọc hiểu");
      const scoreTxt = v.graded
        ? `${v.correct}/${v.graded} đúng` + (v.scaled ? ` (Quy đổi: ${v.scaled})` : "")
        : `${v.answered}/${v.total} đã làm (chưa có đáp án)`;
      return `<div class="stat-pill"><strong>${v.scaled || `${v.correct}/${v.graded || v.total}`}</strong><span>${name}: ${scoreTxt}</span></div>`;
    }).join("");

    resultHtml = `
      <div class="result-banner">
        <div>
          <div style="font-size:13px; text-transform:uppercase; letter-spacing:1px; opacity:.85">KẾT QUẢ BÀI THI · ${esc(ex.title)}</div>
          <div class="score-big">${sc.overall ? `${sc.overall} / 677` : "Đã hoàn thành!"}</div>
          <div class="score-sub">
            ${cefr
              ? `Cấp độ CEFR: <strong style="color:${cefr.color}">${cefr.level}</strong> · ${cefr.cert}`
              : "Xem chi tiết câu đúng/sai bên dưới"}
          </div>
        </div>
        <div class="hero-stats">${secBadges}</div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-sm" onclick="state.onlyWrong=!state.onlyWrong; render();">
            ${state.onlyWrong ? "👁 Hiện tất cả câu" : "🔍 Chỉ xem câu làm sai"}
          </button>
          <button class="btn btn-primary btn-sm" onclick="startExam('${ex.id}', '${state.mode}')">↺ Thi lại đề này</button>
          <button class="btn btn-sm" onclick="showHome('exams')">← Chọn đề khác</button>
        </div>
      </div>
    `;
  }

  // Main Section Content
  let mainPane = "";
  if (sec === "s1") {
    const stemCount = qs.filter(q => q.stem && q.stem.trim()).length;
    const partA = qs.filter(q => q.num <= 30);
    const partB = qs.filter(q => q.num >= 31 && q.num <= 38);
    const partC = qs.filter(q => q.num >= 39);
    mainPane = `
      <div class="audio-bar">
        <div style="font-weight:700; font-size:14px">🎧 Audio Nghe hiểu</div>
        <audio id="listeningAudio" controls preload="metadata" src="${encodeURI(ex.audio)}"></audio>
        <div style="display:flex; gap:5px; flex-wrap:wrap;">
          <button class="btn btn-sm" onclick="seekAudio(-5)">⏪ -5s</button>
          <button class="btn btn-sm" onclick="seekAudio(5)">⏩ +5s</button>
          <button class="btn btn-sm" onclick="setAudioRate(0.85)">0.85x</button>
          <button class="btn btn-sm" onclick="setAudioRate(1.0)">1.0x</button>
          <button class="btn btn-sm" onclick="setAudioRate(1.15)">1.15x</button>
          ${stemCount > 0 ? `<button id="toggleListeningQBtn" class="btn btn-sm ${state.showListeningQuestions ? "btn-primary" : ""}" onclick="toggleListeningQuestions()" title="Chuyển giữa chế độ hiện câu hỏi để luyện tập và ẩn câu hỏi như thi thật">${state.showListeningQuestions ? "👁 Đang hiện câu hỏi" : "🎧 Ẩn câu hỏi (Thi thật)"}</button>` : ""}
          ${ex.has_script ? `<button class="btn btn-sm btn-primary" onclick="openScriptModal()">📄 Xem Script</button>` : ""}
        </div>
      </div>
      <div class="card" style="margin-bottom:14px; background:var(--primary-soft); border-color:var(--primary); font-size:13.8px">
        <b>Part A — Hội thoại ngắn (Câu 1–30):</b>
        ${stemCount > 0
          ? `Đã tích hợp <b>${stemCount}/${qs.length} câu hỏi văn bản</b> từ Script bài nghe (có thể bấm nút <b>"👁 Đang hiện câu hỏi"</b> ở trên để ẩn đi khi muốn mô phỏng thi thật).`
          : `Trong đề thi TOEFL ITP chuẩn, câu hỏi Phần Nghe chỉ được đọc trực tiếp trong băng <b>Audio MP3</b> (bộ đề gốc này không kèm file Script văn bản). Hãy bật Audio phía trên để nghe câu hỏi và chọn A/B/C/D!`}
      </div>
      ${partA.map(q => renderQuestionCard("s1", q)).join("")}
      ${partB.length ? `
        <div class="card" style="margin:20px 0 14px; background:var(--warn-soft); border-color:var(--warn); font-size:13.8px">
          <b>Part B — Hội thoại dài (Câu 31–38):</b> Nghe 2 đoạn hội thoại dài giữa sinh viên/giảng viên và trả lời lần lượt theo thứ tự băng đọc.
        </div>
        ${partB.map(q => renderQuestionCard("s1", q)).join("")}
      ` : ""}
      ${partC.length ? `
        <div class="card" style="margin:20px 0 14px; background:var(--success-soft); border-color:var(--success); font-size:13.8px">
          <b>Part C — Bài giảng học thuật ngắn (Câu 39–50):</b> Nghe 3 bài nói/giảng ngắn trong trường đại học Mỹ và chọn đáp án đúng nhất.
        </div>
        ${partC.map(q => renderQuestionCard("s1", q)).join("")}
      ` : ""}
    `;
  } else if (sec === "s2") {
    const partA = qs.filter(q => q.part !== "written_expression");
    const partB = qs.filter(q => q.part === "written_expression");
    mainPane = `
      <div class="card" style="margin-bottom:14px; background:var(--primary-soft); border-color:var(--primary)">
        <b>Part A — Structure (Câu 1–15):</b> Chọn đáp án A, B, C hoặc D điền vào chỗ trống sao cho câu đúng ngữ pháp nhất.
      </div>
      ${partA.map(q => renderQuestionCard("s2", q)).join("")}
      <div class="card" style="margin:20px 0 14px; background:var(--warn-soft); border-color:var(--warn)">
        <b>Part B — Written Expression (Câu 16–40):</b> Mỗi câu có 4 từ/cụm từ gạch chân <u>(A) (B) (C) (D)</u>. Hãy bấm trực tiếp vào từ sai hoặc chọn nút A/B/C/D bên dưới!
      </div>
      ${partB.map(q => renderQuestionCard("s2", q)).join("")}
    `;
  } else {
    const passages = ex.section3.passages;
    const curP = passages.find(p => p.id === state.activePassageId) || passages[0];
    const pQs = qs.filter(q => q.passage_id === curP.id);
    mainPane = `
      <div class="passage-tabs">
        ${passages.map(p => `
          <button class="sec-tab ${p.id === curP.id ? "active" : ""}" onclick="state.activePassageId=${p.id}; render();">
            ${esc(p.title)}
          </button>
        `).join("")}
        <div style="margin-left:auto; display:flex; gap:5px">
          <button class="btn btn-sm" onclick="state.readingSize=Math.max(13, state.readingSize-1); render();">A-</button>
          <button class="btn btn-sm" onclick="state.readingSize=Math.min(21, state.readingSize+1); render();">A+</button>
        </div>
      </div>
      <div class="reading-split" style="--reading-size:${state.readingSize}px">
        <div class="passage-pane">
          <h3 style="margin:0 0 12px; color:var(--primary)">${esc(curP.title)}</h3>
          <div class="passage-text">${esc(curP.text)}</div>
        </div>
        <div class="reading-qs-pane">
          ${pQs.length ? pQs.map(q => renderQuestionCard("s3", q)).join("") : `<div class="card">Không có câu hỏi nào khớp bộ lọc.</div>`}
        </div>
      </div>
    `;
  }

  // Question Navigator Dots
  const dotsHtml = qs.map(q => {
    const k = `${sec}_${q.num}`;
    const picked = state.answers[k];
    const flagged = state.flags[k];
    let cls = "q-dot";
    if (state.submitted && q.answer) {
      cls += (picked === q.answer) ? " ok" : " bad";
    } else if (picked) {
      cls += " done";
    }
    if (flagged) cls += " flagged";
    return `<button class="${cls}" id="qdot_${sec}_${q.num}" onclick="scrollToQuestion('${sec}', ${q.num}, ${q.passage_id || 0})">${q.num}</button>`;
  }).join("");

  const secNames = { s1: "🎧 S1 Listening", s2: "📐 S2 Structure", s3: "📖 S3 Reading" };

  return `
    <div class="exam-topbar">
      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
        <button class="btn btn-sm" onclick="showHome('exams')">← Thoát</button>
        <strong style="font-size:15.5px">${esc(ex.title)}</strong>
        <div class="sec-tabs">
          ${secs.map(s => `<button class="sec-tab ${s === sec ? "active" : ""}" onclick="switchSection('${s}')">${secNames[s]}</button>`).join("")}
        </div>
      </div>
      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
        <span id="progressText" style="font-size:13px; font-weight:700; color:var(--muted)">${doneAll}/${totalAll} đã chọn</span>
        <div id="timerControls" style="display:flex; align-items:center; gap:6px;">
          <div class="timer-box ${!state.unlimitedTime && state.timerSec <= 300 ? "urgent" : ""}">
            ⏱ <span id="timerDisplay">${state.unlimitedTime ? "∞ Tự luyện" : formatTime(state.timerSec)}</span>
          </div>
          ${!state.submitted ? `
            <button class="btn btn-sm" onclick="togglePauseTimer()">${state.timerPaused ? "▶ Tiếp tục" : "⏸ Tạm dừng"}</button>
            <button class="btn btn-sm" onclick="toggleUnlimited()">${state.unlimitedTime ? "Bật đồng hồ" : "∞ Không giới hạn"}</button>
          ` : ""}
        </div>
        ${!state.submitted ? `<button class="btn btn-success" onclick="submitExam(false)">✔ Nộp bài &amp; Chấm điểm</button>` : ""}
      </div>
    </div>

    <div class="exam-layout">
      <div>
        ${resultHtml}
        ${mainPane}
      </div>
      <aside class="nav-sidebar">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="font-size:14px">Bảng câu hỏi (${qs.length})</strong>
          <span style="font-size:11.5px; color:var(--muted)">Bấm số để nhảy</span>
        </div>
        <div class="q-grid">${dotsHtml}</div>
        <div style="margin-top:14px; font-size:12px; color:var(--muted); display:grid; gap:4px;">
          <div>🟦 Đã chọn · 🟨 Đặt cờ xem lại (🚩)</div>
          ${state.submitted ? `<div>🟩 Đúng · 🟥 Sai / Bỏ trống</div>` : ""}
        </div>
      </aside>
    </div>
  `;
}

// Initial boot
render();
