import { mocks } from "./data/mocks.js";

const activeMockKey = "tocfl-active-mock";
const languageKey = "tocfl-interface-language";
const progressPrefix = "tocfl-listening-practice";
const allSectionsLabel = "All";
const supportedLanguages = ["en", "vi", "th", "my"];
const initialMockId = localStorage.getItem(activeMockKey) || mocks[0].id;
const initialMock = mocks.find((mock) => mock.id === initialMockId) || mocks[0];
const initialLanguage = supportedLanguages.includes(localStorage.getItem(languageKey))
  ? localStorage.getItem(languageKey)
  : "en";

const state = {
  mode: "test",
  mockId: initialMock.id,
  currentId: initialMock.items[0].id,
  section: allSectionsLabel,
  query: "",
  language: initialLanguage,
  dictation: readStore(dictationStorageKey(initialMock.id)),
  test: readStore(testStorageKey(initialMock.id)),
};

let requestedAudioTime = 0;
let requestedAudioTimeUntil = 0;

const sectionTabs = document.querySelector("#sectionTabs");
const questionList = document.querySelector("#questionList");
const questionSidebar = document.querySelector("#questionSidebar");
const drawerScrim = document.querySelector("#drawerScrim");
const openQuestionDrawer = document.querySelector("#openQuestionDrawer");
const closeQuestionDrawer = document.querySelector("#closeQuestionDrawer");
const languageSelect = document.querySelector("#languageSelect");
const searchInput = document.querySelector("#searchInput");
const mockSelect = document.querySelector("#mockSelect");
const appEyebrow = document.querySelector("#appEyebrow");
const testModeButton = document.querySelector("#testModeButton");
const dictationModeButton = document.querySelector("#dictationModeButton");
const sectionLabel = document.querySelector("#sectionLabel");
const itemTitle = document.querySelector("#itemTitle");
const completedCount = document.querySelector("#completedCount");
const player = document.querySelector("#player");
const audioZone = document.querySelector(".audio-zone");
const playButton = document.querySelector("#playButton");
const backButton = document.querySelector("#backButton");
const forwardButton = document.querySelector("#forwardButton");
const restartButton = document.querySelector("#restartButton");
const speedSelect = document.querySelector("#speedSelect");
const progressTrack = document.querySelector("#progressTrack");
const progressFill = document.querySelector("#progressFill");
const currentTimeText = document.querySelector("#currentTimeText");
const durationText = document.querySelector("#durationText");
const testPanel = document.querySelector("#testPanel");
const dictationPanel = document.querySelector("#dictationPanel");
const bookletHint = document.querySelector("#bookletHint");
const bookletFrame = document.querySelector("#bookletFrame");
const questionPageImage = document.querySelector("#questionPageImage");
const choiceButtons = document.querySelector("#choiceButtons");
const answerInput = document.querySelector("#answerInput");
const prevButton = document.querySelector("#prevButton");
const nextButton = document.querySelector("#nextButton");
const gradeTestButton = document.querySelector("#gradeTestButton");
const batchGradeButton = document.querySelector("#batchGradeButton");
const checkButton = document.querySelector("#checkButton");
const revealButton = document.querySelector("#revealButton");
const resetProgress = document.querySelector("#resetProgress");
const resultPanel = document.querySelector("#resultPanel");
const scriptPanel = document.querySelector("#scriptPanel");
const scriptText = document.querySelector("#scriptText");
const scoreText = document.querySelector("#scoreText");
const detailText = document.querySelector("#detailText");
const expectedDiff = document.querySelector("#expectedDiff");
const answerDiff = document.querySelector("#answerDiff");
const gradeModal = document.querySelector("#gradeModal");
const gradeModalScope = document.querySelector("#gradeModalScope");
const gradeModalScore = document.querySelector("#gradeModalScore");
const gradeModalHint = document.querySelector("#gradeModalHint");
const gradeModalWrongList = document.querySelector("#gradeModalWrongList");
const closeGradeModal = document.querySelector("#closeGradeModal");

const translations = {
  en: {
    appTitle: "Listening Test and Dictation",
    mock: "Mock",
    test: "Test",
    dictation: "Dictation",
    search: "Search",
    searchPlaceholder: "Question or text",
    language: "Language",
    reset: "Reset",
    questions: "Questions",
    close: "Close",
    done: "Done",
    questionImage: "Question Image",
    answer: "Answer",
    transcript: "Transcript",
    yourInput: "Your Input",
    listeningScript: "Listening Script",
    previous: "Previous",
    previousQuestion: "Previous question",
    checkAnswer: "Check Answer",
    checkAllAnswers: "Check {scope} Answers",
    check: "Check",
    checkDictation: "Check dictation",
    showScript: "Show Script",
    next: "Next",
    nextQuestion: "Next question",
    results: "Results",
    all: "All",
    part: "Part {number}",
    question: "Question {id}",
    mockBand: "{mock} · TOCFL Band A",
    showingImage: "Showing the image for Question {id}.",
    textChoicesOnly: "Question {id} has text choices only.",
    percentCorrect: "{percent}% correct",
    wrongOrUnanswered: "Wrong or unanswered questions",
    allCorrect: "All answers are correct.",
    unanswered: "unanswered",
    matchingDetail: "{hits}/{total} matching characters · {misses} missing · {extras} extra",
    noInput: "No input yet",
    audioFailed: "Audio failed to load",
    interfaceLanguage: "Interface language",
    resetPrompt: "Type \"reset\" to clear your progress.",
    resetCancelled: "Reset cancelled.",
  },
  vi: {
    appTitle: "Bài nghe và chính tả",
    mock: "Đề thử",
    test: "Trắc nghiệm",
    dictation: "Chính tả",
    search: "Tìm kiếm",
    searchPlaceholder: "Câu hỏi hoặc nội dung",
    language: "Ngôn ngữ",
    reset: "Đặt lại",
    questions: "Câu hỏi",
    close: "Đóng",
    done: "Hoàn thành",
    questionImage: "Hình câu hỏi",
    answer: "Câu trả lời",
    transcript: "Bản chép lời",
    yourInput: "Bài nhập của bạn",
    listeningScript: "Bài nghe",
    previous: "Câu trước",
    previousQuestion: "Câu hỏi trước",
    checkAnswer: "Kiểm tra đáp án",
    checkAllAnswers: "Kiểm tra {scope}",
    check: "Kiểm tra",
    checkDictation: "Kiểm tra chính tả",
    showScript: "Hiện bài nghe",
    next: "Câu sau",
    nextQuestion: "Câu hỏi sau",
    results: "Kết quả",
    all: "Tất cả",
    part: "Phần {number}",
    question: "Câu {id}",
    mockBand: "{mock} · TOCFL Band A",
    showingImage: "Đang hiển thị hình cho câu {id}.",
    textChoicesOnly: "Câu {id} chỉ có lựa chọn bằng chữ.",
    percentCorrect: "đúng {percent}%",
    wrongOrUnanswered: "Câu sai hoặc chưa trả lời",
    allCorrect: "Tất cả câu trả lời đều đúng.",
    unanswered: "chưa trả lời",
    matchingDetail: "{hits}/{total} ký tự khớp · thiếu {misses} · thừa {extras}",
    noInput: "Chưa nhập",
    audioFailed: "Không tải được âm thanh",
    interfaceLanguage: "Ngôn ngữ giao diện",
    resetPrompt: "Nhập \"reset\" để xóa tiến độ.",
    resetCancelled: "Đã hủy đặt lại.",
  },
  th: {
    appTitle: "แบบฝึกฟังและเขียนตามคำบอก",
    mock: "ชุดทดสอบ",
    test: "แบบทดสอบ",
    dictation: "เขียนตามคำบอก",
    search: "ค้นหา",
    searchPlaceholder: "คำถามหรือข้อความ",
    language: "ภาษา",
    reset: "รีเซ็ต",
    questions: "คำถาม",
    close: "ปิด",
    done: "เสร็จแล้ว",
    questionImage: "ภาพคำถาม",
    answer: "คำตอบ",
    transcript: "บทถอดเสียง",
    yourInput: "คำตอบของคุณ",
    listeningScript: "สคริปต์การฟัง",
    previous: "ก่อนหน้า",
    previousQuestion: "คำถามก่อนหน้า",
    checkAnswer: "ตรวจคำตอบ",
    checkAllAnswers: "ตรวจ {scope}",
    check: "ตรวจ",
    checkDictation: "ตรวจเขียนตามคำบอก",
    showScript: "แสดงสคริปต์",
    next: "ถัดไป",
    nextQuestion: "คำถามถัดไป",
    results: "ผลลัพธ์",
    all: "ทั้งหมด",
    part: "ส่วนที่ {number}",
    question: "คำถาม {id}",
    mockBand: "{mock} · TOCFL Band A",
    showingImage: "กำลังแสดงภาพสำหรับคำถาม {id}",
    textChoicesOnly: "คำถาม {id} มีเฉพาะตัวเลือกข้อความ",
    percentCorrect: "ถูก {percent}%",
    wrongOrUnanswered: "คำถามที่ผิดหรือยังไม่ได้ตอบ",
    allCorrect: "ตอบถูกทั้งหมด",
    unanswered: "ยังไม่ได้ตอบ",
    matchingDetail: "ตรง {hits}/{total} ตัวอักษร · ขาด {misses} · เกิน {extras}",
    noInput: "ยังไม่ได้พิมพ์",
    audioFailed: "โหลดเสียงไม่สำเร็จ",
    interfaceLanguage: "ภาษาของอินเทอร์เฟซ",
    resetPrompt: "พิมพ์ \"reset\" เพื่อล้างความคืบหน้า",
    resetCancelled: "ยกเลิกการรีเซ็ตแล้ว",
  },
  my: {
    appTitle: "နားထောင်ခြင်း စာမေးပွဲနှင့် ရေးချခြင်း",
    mock: "လေ့ကျင့်စာမေးပွဲ",
    test: "စာမေးပွဲ",
    dictation: "ရေးချခြင်း",
    search: "ရှာရန်",
    searchPlaceholder: "မေးခွန်း သို့မဟုတ် စာသား",
    language: "ဘာသာစကား",
    reset: "ပြန်စရန်",
    questions: "မေးခွန်းများ",
    close: "ပိတ်ရန်",
    done: "ပြီးပြီ",
    questionImage: "မေးခွန်းပုံ",
    answer: "အဖြေ",
    transcript: "အသံစာသား",
    yourInput: "သင်ရိုက်ထည့်ထားသည်",
    listeningScript: "နားထောင်စာသား",
    previous: "နောက်သို့",
    previousQuestion: "ယခင်မေးခွန်း",
    checkAnswer: "အဖြေစစ်ရန်",
    checkAllAnswers: "{scope} အဖြေများ စစ်ရန်",
    check: "စစ်ရန်",
    checkDictation: "ရေးချခြင်း စစ်ရန်",
    showScript: "စာသားပြရန်",
    next: "ရှေ့သို့",
    nextQuestion: "နောက်မေးခွန်း",
    results: "ရလဒ်များ",
    all: "အားလုံး",
    part: "အပိုင်း {number}",
    question: "မေးခွန်း {id}",
    mockBand: "{mock} · TOCFL Band A",
    showingImage: "မေးခွန်း {id} အတွက် ပုံကို ပြထားသည်။",
    textChoicesOnly: "မေးခွန်း {id} တွင် စာသားရွေးချယ်စရာများသာ ရှိသည်။",
    percentCorrect: "{percent}% မှန်သည်",
    wrongOrUnanswered: "မှားသော သို့မဟုတ် မဖြေထားသော မေးခွန်းများ",
    allCorrect: "အဖြေအားလုံး မှန်သည်။",
    unanswered: "မဖြေထားပါ",
    matchingDetail: "{hits}/{total} စာလုံး ကိုက်ညီ · {misses} လိုနေ · {extras} ပိုနေ",
    noInput: "မရိုက်ထည့်ရသေးပါ",
    audioFailed: "အသံဖိုင် တင်မရပါ",
    interfaceLanguage: "အင်တာဖေ့စ် ဘာသာစကား",
    resetPrompt: "တိုးတက်မှုကို ဖျက်ရန် \"reset\" ဟု ရိုက်ပါ။",
    resetCancelled: "ပြန်စခြင်းကို ပယ်ဖျက်ပြီးပါပြီ။",
  },
};

function readStore(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    return {};
  }
}

function saveStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function t(key, params = {}) {
  const template = translations[state.language]?.[key] || translations.en[key] || key;
  return Object.entries(params).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, value), template);
}

function translateSectionTitle(title) {
  if (title === allSectionsLabel) return t("all");
  const match = /^Part\s+(\d+)$/i.exec(title);
  if (match) return t("part", { number: match[1] });
  return title;
}

function translateScopeLabel() {
  return state.section === allSectionsLabel ? t("all") : translateSectionTitle(state.section);
}

function renderStaticLanguage() {
  document.documentElement.lang = state.language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  languageSelect.value = state.language;
  languageSelect.setAttribute("aria-label", t("interfaceLanguage"));
  document.title = t("appTitle");
}

function testStorageKey(mockId) {
  return `${progressPrefix}-${mockId}-test`;
}

function dictationStorageKey(mockId) {
  return `${progressPrefix}-${mockId}-dictation`;
}

function activeMock() {
  return mocks.find((mock) => mock.id === state.mockId) || mocks[0];
}

function activeItems() {
  return activeMock().items;
}

function currentItem() {
  return activeItems().find((item) => item.id === state.currentId) || activeItems()[0];
}

function sectionChoices() {
  return [{ title: allSectionsLabel, count: activeItems().length }, ...activeMock().sections];
}

function cleanSpokenText(prompt) {
  return prompt
    .split("\n")
    .map((line) =>
      line
        .replace(/^提問\s*/, "")
        .replace(/^\([A-D]\)\s*/, "")
        .replace(/^[男女]\s*/, "")
        .trim()
    )
    .filter(Boolean)
    .join("\n");
}

function normalizeForCompare(text) {
  return text
    .normalize("NFKC")
    .replace(/[A-Za-z0-9()[\]{}（）【】「」『』《》〈〉,.;:!?，。！？、；："'“”‘’\s…]/g, "")
    .trim();
}

function filteredItems() {
  const query = state.query.trim();
  return activeItems().filter((item) => {
    const sectionMatch = state.section === allSectionsLabel || item.section === state.section;
    const queryMatch =
      !query ||
      String(item.id).includes(query) ||
      item.prompt.includes(query) ||
      cleanSpokenText(item.prompt).includes(query);
    return sectionMatch && queryMatch;
  });
}

function scopedItems() {
  return activeItems().filter((item) => state.section === allSectionsLabel || item.section === state.section);
}

function renderSections() {
  sectionTabs.innerHTML = "";
  for (const section of sectionChoices()) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `section-tab${state.section === section.title ? " active" : ""}`;
    button.textContent = `${translateSectionTitle(section.title)} · ${section.count}`;
    button.addEventListener("click", () => {
      state.section = section.title;
      state.currentId = (filteredItems()[0] || activeItems()[0]).id;
      render();
    });
    sectionTabs.append(button);
  }
}

function summaryFor(item) {
  return cleanSpokenText(item.prompt).replace(/\n/g, " ").slice(0, 34);
}

function progressForList(item) {
  if (state.mode === "test") {
    const record = state.test[item.id] || {};
    const choice = record.choice;
    if (record.checked && choice !== item.answer) return " wrong";
    if (record.checked) return " done";
    if (!choice) return "";
    return " answered";
  }
  return state.dictation[item.id]?.checked ? " done" : "";
}

function renderQuestions() {
  questionList.innerHTML = "";
  let currentSection = "";
  for (const item of filteredItems()) {
    if (item.section !== currentSection) {
      currentSection = item.section;
      const divider = document.createElement("div");
      divider.className = "part-divider";
      divider.innerHTML = `<span>${escapeHtml(translateSectionTitle(currentSection))}</span>`;
      questionList.append(divider);
    }

    const button = document.createElement("button");
    button.type = "button";
    button.className = `question-button${item.id === state.currentId ? " active" : ""}`;
    button.innerHTML = `
      <span class="question-number">${item.id}</span>
      <span class="question-title">${escapeHtml(summaryFor(item))}</span>
      <span class="status-dot${progressForList(item)}" aria-hidden="true"></span>
    `;
    button.addEventListener("click", () => {
      state.currentId = item.id;
      renderPractice();
      renderQuestions();
      closeQuestionsDrawer();
    });
    questionList.append(button);
  }
}

function gradeSummaryForScope() {
  const items = scopedItems();
  const checkedItems = items.filter((item) => state.test[item.id]?.checked);
  const hasCheckedScope = checkedItems.length > 0;
  const correctItems = items.filter((item) => state.test[item.id]?.choice === item.answer);
  const wrongItems = hasCheckedScope
    ? items.filter((item) => state.test[item.id]?.choice !== item.answer)
    : [];
  const percent = items.length ? Math.round((correctItems.length / items.length) * 100) : 0;
  const scopeLabel = translateScopeLabel();
  return { items, correctItems, wrongItems, percent, scopeLabel };
}

function renderGradeModal() {
  const { items, correctItems, wrongItems, percent, scopeLabel } = gradeSummaryForScope();
  gradeModalScope.textContent = `${activeMock().title} · ${scopeLabel}`;
  gradeModalScore.innerHTML = `
    <strong>${correctItems.length}/${items.length}</strong>
    <span>${t("percentCorrect", { percent })}</span>
  `;
  gradeModalHint.textContent = wrongItems.length ? t("wrongOrUnanswered") : t("allCorrect");
  gradeModalWrongList.innerHTML = "";

  if (!wrongItems.length) {
    gradeModal.hidden = false;
    return;
  }

  for (const item of wrongItems) {
    const record = state.test[item.id] || {};
    const wrongButton = document.createElement("button");
    wrongButton.type = "button";
    wrongButton.className = "wrong-jump";
    wrongButton.textContent = record.choice
      ? `${t("question", { id: item.id })}: ${record.choice} → ${item.answer}`
      : `${t("question", { id: item.id })}: ${t("unanswered")}`;
    wrongButton.addEventListener("click", () => {
      if (state.query && !filteredItems().some((visible) => visible.id === item.id)) {
        state.query = "";
        searchInput.value = "";
      }
      state.currentId = item.id;
      closeGradeResults();
      renderPractice();
      renderQuestions();
    });
    gradeModalWrongList.append(wrongButton);
  }
  gradeModal.hidden = false;
}

function renderPractice() {
  const item = currentItem();
  sectionLabel.textContent = translateSectionTitle(item.section);
  itemTitle.textContent = t("question", { id: item.id });
  completedCount.textContent = state.mode === "test" ? answeredTestCount() : checkedDictationCount();
  player.src = item.audio;
  player.playbackRate = Number(speedSelect.value);
  playButton.textContent = "▶";
  audioZone.classList.remove("playing");
  resetAudioProgress();

  testPanel.hidden = state.mode !== "test";
  dictationPanel.hidden = state.mode !== "dictation";
  gradeTestButton.hidden = state.mode !== "test";
  checkButton.hidden = state.mode !== "dictation";
  revealButton.hidden = state.mode !== "dictation";

  renderQuestionImage(item);

  if (state.mode === "test") {
    renderTestPanel(item);
  } else {
    renderDictationPanel(item);
  }

  renderNavigationState();
}

function renderQuestionImage(item) {
  const hasImage = Boolean(item.questionImage);
  bookletFrame.hidden = !hasImage;
  if (hasImage) {
    questionPageImage.src = item.questionImage;
    questionPageImage.alt = t("questionImage");
    bookletHint.textContent = t("showingImage", { id: item.id });
  } else {
    questionPageImage.removeAttribute("src");
    questionPageImage.alt = "";
    bookletHint.textContent = t("textChoicesOnly", { id: item.id });
  }
  bookletFrame.scrollTop = 0;
}

function renderTestPanel(item) {
  renderChoiceButtons(item);
}

function refreshTestProgress(item = currentItem()) {
  renderTestPanel(item);
  renderQuestions();
  completedCount.textContent = answeredTestCount();
}

function renderChoiceButtons(item) {
  const selected = state.test[item.id]?.choice || "";
  choiceButtons.innerHTML = "";
  for (const choice of item.choices) {
    const value = choice.value;
    const button = document.createElement("button");
    button.type = "button";
    button.className = choiceClass(item, value, selected, choice.label);
    button.textContent = choice.label;
    button.setAttribute("aria-pressed", String(selected === value));
    button.addEventListener("click", () => {
      const previous = state.test[item.id] || {};
      if (previous.choice === value) {
        delete state.test[item.id];
      } else {
        state.test[item.id] = { ...previous, choice: value };
      }
      saveStore(testStorageKey(state.mockId), state.test);
      refreshTestProgress(item);
    });
    choiceButtons.append(button);
  }
}

function choiceClass(item, choice, selected, label) {
  const classes = ["choice-button"];
  const checked = Boolean(state.test[item.id]?.checked);
  if (label.length > 4) classes.push("text-choice");
  if (selected === choice) classes.push("selected");
  if (checked && choice === item.answer) classes.push("correct");
  if (checked && selected === choice && selected !== item.answer) classes.push("incorrect");
  return classes.join(" ");
}

function renderDictationPanel(item) {
  const saved = state.dictation[item.id] || {};
  answerInput.value = saved.answer || "";
  resultPanel.hidden = true;
  scriptPanel.hidden = true;
  scriptText.textContent = item.prompt;
}

function renderNavigationState() {
  const visible = filteredItems();
  const index = visible.findIndex((item) => item.id === state.currentId);
  const isLastVisibleItem = index === -1 || index >= visible.length - 1;
  prevButton.disabled = index <= 0;
  nextButton.disabled = isLastVisibleItem;
  nextButton.hidden = isLastVisibleItem;
  const scope = scopedItems();
  const lastScopedItem = scope[scope.length - 1];
  batchGradeButton.hidden = state.mode !== "test" || currentItem().id !== lastScopedItem?.id;
  batchGradeButton.textContent = t("checkAllAnswers", { scope: translateScopeLabel() });
  batchGradeButton.setAttribute("aria-label", batchGradeButton.textContent);
}

function renderModes() {
  testModeButton.classList.toggle("active", state.mode === "test");
  dictationModeButton.classList.toggle("active", state.mode === "dictation");
  testModeButton.setAttribute("aria-selected", String(state.mode === "test"));
  dictationModeButton.setAttribute("aria-selected", String(state.mode === "dictation"));
}

function renderMockSelect() {
  if (mockSelect.options.length !== mocks.length) {
    mockSelect.innerHTML = "";
    for (const mock of mocks) {
      const option = document.createElement("option");
      option.value = mock.id;
      option.textContent = mock.title;
      mockSelect.append(option);
    }
  }
  mockSelect.value = state.mockId;
  appEyebrow.textContent = t("mockBand", { mock: activeMock().title });
}

function render() {
  if (!filteredItems().some((item) => item.id === state.currentId)) {
    state.currentId = (filteredItems()[0] || activeItems()[0]).id;
  }
  renderStaticLanguage();
  renderMockSelect();
  renderModes();
  renderSections();
  renderQuestions();
  renderPractice();
  if (!gradeModal.hidden) renderGradeModal();
}

function answeredTestCount() {
  return activeItems().filter((item) => Boolean(state.test[item.id]?.choice)).length;
}

function checkedDictationCount() {
  return Object.values(state.dictation).filter((entry) => entry.checked).length;
}

function persistDictationAnswer() {
  const item = currentItem();
  state.dictation[item.id] = {
    ...(state.dictation[item.id] || {}),
    answer: answerInput.value,
  };
  saveStore(dictationStorageKey(state.mockId), state.dictation);
}

function checkDictationAnswer() {
  const item = currentItem();
  const expected = normalizeForCompare(cleanSpokenText(item.prompt));
  const answer = normalizeForCompare(answerInput.value);
  const diff = diffCharacters(expected, answer);
  const hits = diff.expected.filter((part) => part.type === "hit").length;
  const misses = diff.expected.filter((part) => part.type === "miss").length;
  const extras = diff.answer.filter((part) => part.type === "extra").length;
  const score = expected.length ? Math.round((hits / expected.length) * 100) : 100;

  scoreText.textContent = `${score}%`;
  detailText.textContent = t("matchingDetail", { hits, total: expected.length, misses, extras });
  expectedDiff.innerHTML = renderDiff(diff.expected);
  answerDiff.innerHTML = answer ? renderDiff(diff.answer) : `<span class="miss">${escapeHtml(t("noInput"))}</span>`;
  resultPanel.hidden = false;

  state.dictation[item.id] = {
    answer: answerInput.value,
    checked: true,
    score,
  };
  saveStore(dictationStorageKey(state.mockId), state.dictation);
  renderQuestions();
  completedCount.textContent = checkedDictationCount();
}

function checkCurrentTestItem() {
  const item = currentItem();
  const record = state.test[item.id] || {};
  state.test[item.id] = {
    ...record,
    checked: true,
  };
  saveStore(testStorageKey(state.mockId), state.test);
  refreshTestProgress(item);
}

function checkScopedTestAnswers() {
  for (const item of scopedItems()) {
    state.test[item.id] = {
      ...(state.test[item.id] || {}),
      checked: true,
    };
  }
  saveStore(testStorageKey(state.mockId), state.test);
  refreshTestProgress(currentItem());
  renderGradeModal();
}

function closeGradeResults() {
  gradeModal.hidden = true;
}

function openQuestionsDrawer() {
  document.body.classList.add("questions-open");
  drawerScrim.hidden = false;
  questionSidebar.classList.add("open");
  openQuestionDrawer.setAttribute("aria-expanded", "true");
}

function closeQuestionsDrawer() {
  document.body.classList.remove("questions-open");
  drawerScrim.hidden = true;
  questionSidebar.classList.remove("open");
  openQuestionDrawer.setAttribute("aria-expanded", "false");
}

function diffCharacters(expected, answer) {
  const n = expected.length;
  const m = answer.length;
  const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));

  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      dp[i][j] = expected[i] === answer[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const expectedParts = [];
  const answerParts = [];
  let i = 0;
  let j = 0;

  while (i < n && j < m) {
    if (expected[i] === answer[j]) {
      expectedParts.push({ type: "hit", value: expected[i] });
      answerParts.push({ type: "hit", value: answer[j] });
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      expectedParts.push({ type: "miss", value: expected[i] });
      i += 1;
    } else {
      answerParts.push({ type: "extra", value: answer[j] });
      j += 1;
    }
  }

  while (i < n) {
    expectedParts.push({ type: "miss", value: expected[i] });
    i += 1;
  }

  while (j < m) {
    answerParts.push({ type: "extra", value: answer[j] });
    j += 1;
  }

  return { expected: expectedParts, answer: answerParts };
}

function renderDiff(parts) {
  return parts.map((part) => `<span class="${part.type}">${escapeHtml(part.value)}</span>`).join("");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function moveBy(delta) {
  const visible = filteredItems();
  const index = visible.findIndex((item) => item.id === state.currentId);
  const next = visible[index + delta];
  if (!next) return;
  state.currentId = next.id;
  renderPractice();
  renderQuestions();
}

function setMode(mode) {
  state.mode = mode;
  render();
}

function switchMock(mockId) {
  const nextMock = mocks.find((mock) => mock.id === mockId);
  if (!nextMock) return;
  state.mockId = nextMock.id;
  state.section = allSectionsLabel;
  state.query = "";
  state.currentId = nextMock.items[0].id;
  state.test = readStore(testStorageKey(nextMock.id));
  state.dictation = readStore(dictationStorageKey(nextMock.id));
  searchInput.value = "";
  localStorage.setItem(activeMockKey, nextMock.id);
  render();
}

function switchLanguage(language) {
  if (!supportedLanguages.includes(language)) return;
  state.language = language;
  localStorage.setItem(languageKey, language);
  render();
}

function confirmReset() {
  const typed = window.prompt(t("resetPrompt"));
  if (typed !== "reset") {
    if (typed !== null) window.alert(t("resetCancelled"));
    return false;
  }
  return true;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const wholeSeconds = Math.floor(seconds % 60);
  return `${minutes}:${String(wholeSeconds).padStart(2, "0")}`;
}

function updateAudioProgress() {
  const duration = player.duration || 0;
  const useRequestedTime = player.paused && Date.now() < requestedAudioTimeUntil;
  const current = useRequestedTime ? requestedAudioTime : player.currentTime || 0;
  const percent = duration ? (current / duration) * 100 : 0;
  paintProgressBar(percent);
  currentTimeText.textContent = formatTime(current);
  durationText.textContent = formatTime(duration);
  if (!useRequestedTime) requestedAudioTime = current;
}

function paintProgressBar(percent) {
  const clamped = Math.max(0, Math.min(100, percent));
  progressFill.style.width = `${clamped}%`;
  progressTrack.setAttribute("aria-valuenow", String(Math.round(clamped)));
}

function resetAudioProgress() {
  requestedAudioTime = 0;
  requestedAudioTimeUntil = 0;
  paintProgressBar(0);
  currentTimeText.textContent = "0:00";
  durationText.textContent = "0:00";
}

function seekToTime(seconds) {
  const duration = player.duration || 0;
  if (!duration) return;
  const target = Math.max(0, Math.min(duration, seconds));
  requestedAudioTime = target;
  requestedAudioTimeUntil = Date.now() + 1200;
  player.currentTime = target;
  const percent = duration ? (target / duration) * 100 : 0;
  paintProgressBar(percent);
  currentTimeText.textContent = formatTime(target);
}

function seekBy(seconds) {
  const baseTime = Date.now() < requestedAudioTimeUntil ? requestedAudioTime : player.currentTime || 0;
  seekToTime(baseTime + seconds);
}

function seekFromPointer(event) {
  const duration = player.duration || 0;
  if (!duration) return;
  const rect = progressTrack.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  seekToTime(ratio * duration);
}

function shouldPreserveDictationFocus() {
  return state.mode === "dictation" && document.activeElement === answerInput;
}

function preserveDictationFocus(event) {
  if (!shouldPreserveDictationFocus() || !event.cancelable) return;
  event.preventDefault();
}

function refocusDictationInput() {
  if (state.mode !== "dictation" || document.activeElement === answerInput) return;
  requestAnimationFrame(() => {
    answerInput.focus({ preventScroll: true });
  });
}

[backButton, playButton, forwardButton, restartButton, progressTrack].forEach((control) => {
  control.addEventListener("pointerdown", preserveDictationFocus);
  control.addEventListener("mousedown", preserveDictationFocus);
});

playButton.addEventListener("click", async () => {
  try {
    if (player.paused) {
      await player.play();
    } else {
      player.pause();
    }
  } finally {
    refocusDictationInput();
  }
});

player.addEventListener("play", () => {
  playButton.textContent = "Ⅱ";
  audioZone.classList.add("playing");
});

player.addEventListener("pause", () => {
  playButton.textContent = "▶";
  audioZone.classList.remove("playing");
});

player.addEventListener("ended", () => {
  playButton.textContent = "▶";
  audioZone.classList.remove("playing");
  updateAudioProgress();
});

player.addEventListener("loadedmetadata", updateAudioProgress);
player.addEventListener("durationchange", updateAudioProgress);
player.addEventListener("timeupdate", updateAudioProgress);

player.addEventListener("error", () => {
  if (state.mode !== "test") {
    scoreText.textContent = t("audioFailed");
    detailText.textContent = player.currentSrc;
    resultPanel.hidden = false;
  }
});

backButton.addEventListener("click", () => {
  seekBy(-5);
  refocusDictationInput();
});

forwardButton.addEventListener("click", () => {
  seekBy(5);
  refocusDictationInput();
});

restartButton.addEventListener("click", () => {
  seekToTime(0);
  refocusDictationInput();
});

speedSelect.addEventListener("change", () => {
  player.playbackRate = Number(speedSelect.value);
});

progressTrack.addEventListener("pointerdown", (event) => {
  progressTrack.setPointerCapture(event.pointerId);
  seekFromPointer(event);
  refocusDictationInput();
});

progressTrack.addEventListener("pointermove", (event) => {
  if (event.buttons !== 1) return;
  seekFromPointer(event);
  refocusDictationInput();
});

progressTrack.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    seekBy(-5);
  }
  if (event.key === "ArrowRight") {
    event.preventDefault();
    seekBy(5);
  }
  if (event.key === "Home") {
    event.preventDefault();
    seekToTime(0);
  }
  if (event.key === "End") {
    event.preventDefault();
    seekToTime(player.duration || 0);
  }
});

testModeButton.addEventListener("click", () => setMode("test"));
dictationModeButton.addEventListener("click", () => setMode("dictation"));
languageSelect.addEventListener("change", () => switchLanguage(languageSelect.value));
mockSelect.addEventListener("change", () => switchMock(mockSelect.value));
answerInput.addEventListener("input", persistDictationAnswer);
checkButton.addEventListener("click", checkDictationAnswer);
revealButton.addEventListener("click", () => {
  scriptPanel.hidden = !scriptPanel.hidden;
});
gradeTestButton.addEventListener("click", checkCurrentTestItem);
batchGradeButton.addEventListener("click", checkScopedTestAnswers);
openQuestionDrawer.addEventListener("click", openQuestionsDrawer);
closeQuestionDrawer.addEventListener("click", closeQuestionsDrawer);
drawerScrim.addEventListener("click", closeQuestionsDrawer);
closeGradeModal.addEventListener("click", closeGradeResults);
gradeModal.addEventListener("click", (event) => {
  if (event.target === gradeModal) closeGradeResults();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !gradeModal.hidden) closeGradeResults();
  if (event.key === "Escape" && questionSidebar.classList.contains("open")) closeQuestionsDrawer();
});
prevButton.addEventListener("click", () => moveBy(-1));
nextButton.addEventListener("click", () => moveBy(1));

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  const first = filteredItems()[0];
  if (first) state.currentId = first.id;
  renderQuestions();
  renderPractice();
});

resetProgress.addEventListener("click", () => {
  if (!confirmReset()) return;
  if (state.mode === "test") {
    state.test = {};
    saveStore(testStorageKey(state.mockId), state.test);
  } else {
    state.dictation = {};
    saveStore(dictationStorageKey(state.mockId), state.dictation);
  }
  render();
});

render();
