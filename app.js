const courses = window.quizCourses ?? [];
const state = {
  course: courses[0] ?? null,
  exam: { type: "ktkn", index: 1 },
  questions: [],
  responses: [],
  reviewed: [],
  instantFeedback: [],
  current: 0,
  paged: true,
  submitted: false
};

const $ = (selector) => document.querySelector(selector);
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
})[character]);

function getLessonQuestions(course, lesson) {
  return course?.questionsByLesson?.[lesson] ?? [];
}

function getExamLessons(course, exam) {
  if (exam.type === "lesson") return [exam.index];
  const firstLesson = (exam.index - 1) * 3 + 1;
  return Array.from({ length: Math.min(3, course.unitCount - firstLesson + 1) }, (_, index) => firstLesson + index);
}

function getExamQuestions(course = state.course, exam = state.exam) {
  return getExamLessons(course, exam).flatMap((lesson) => getLessonQuestions(course, lesson));
}

function getExamTitle(exam = state.exam) {
  return exam.type === "lesson" ? `Bài ${exam.index}` : `Bài KTKN ${exam.index}`;
}

function getExamRange(course = state.course, exam = state.exam) {
  const lessons = getExamLessons(course, exam);
  return lessons.length === 1 ? `BÀI ${lessons[0]}` : `BÀI ${lessons[0]} — ${lessons.at(-1)}`;
}

function getKKTNCount(course) {
  return Math.ceil(course.unitCount / 3);
}

function renderCatalog() {
  $("#sidebar-course-count").textContent = String(courses.length).padStart(2, "0");
  $("#course-nav").innerHTML = courses.map((course, courseIndex) => {
    const expanded = course.id === state.course.id;
    const total = Object.values(course.questionsByLesson).reduce((sum, lesson) => sum + lesson.length, 0);
    let modules = "";

    for (let lesson = 1; lesson <= course.unitCount; lesson += 1) {
      const lessonExam = { type: "lesson", index: lesson };
      const activeLesson = expanded && state.exam.type === "lesson" && state.exam.index === lesson;
      modules += `
        <button class="module-link ${activeLesson ? "selected" : ""}" type="button"
          data-course-id="${escapeHTML(course.id)}" data-exam-type="lesson" data-exam-index="${lesson}">
          <span class="module-dot" aria-hidden="true"></span>
          <span class="module-copy"><strong>Bài ${lesson}</strong><small>${getLessonQuestions(course, lesson).length} câu có đáp án</small></span>
          ${activeLesson ? '<span class="module-active" aria-hidden="true"></span>' : ""}
        </button>`;

      if (lesson % 3 === 0 || lesson === course.unitCount) {
        const kktnIndex = Math.ceil(lesson / 3);
        const kktnExam = { type: "ktkn", index: kktnIndex };
        const lessons = getExamLessons(course, kktnExam);
        const isCurrent = expanded && state.exam.type === "ktkn" && state.exam.index === kktnIndex;
        modules += `
          <button class="module-link module-kktn ${isCurrent ? "selected" : ""}" type="button"
            data-course-id="${escapeHTML(course.id)}" data-exam-type="ktkn" data-exam-index="${kktnIndex}">
            <span class="module-dot module-dot-kktn" aria-hidden="true"></span>
            <span class="module-copy"><strong>Bài KTKN ${kktnIndex}</strong><small>Tổng hợp bài ${lessons[0]}–${lessons.at(-1)}</small></span>
            ${isCurrent ? '<span class="module-active" aria-hidden="true"></span>' : ""}
          </button>`;
      }
    }

    return `
      <div class="course-group ${expanded ? "expanded" : ""}">
        <button class="course-toggle ${expanded ? "active" : ""}" type="button"
          data-course-id="${escapeHTML(course.id)}" aria-expanded="${expanded}">
          <span class="course-icon">${String(courseIndex + 1).padStart(2, "0")}</span>
          <span class="course-copy"><strong>${escapeHTML(course.title)}</strong><small>${total} câu hỏi · ${course.unitCount} bài</small></span>
          <span class="course-chevron" aria-hidden="true">${expanded ? "⌄" : "›"}</span>
        </button>
        <div class="course-lessons" ${expanded ? "" : "hidden"}>${modules}</div>
      </div>`;
  }).join("");
}

function renderQuestionCount(available) {
  const select = $("#question-count");
  const choices = [10, 15, 20, 30, 40, 50, 60].filter((count) => count <= available);
  select.innerHTML = choices.map((count) => `<option value="${count}">${count}</option>`).join("");
  select.insertAdjacentHTML("beforeend", `<option value="all">Tất cả (${available})</option>`);
  select.value = choices.includes(30) ? "30" : (choices.at(-1) ? String(choices.at(-1)) : "all");
}

function renderSetup() {
  if (!state.course) return;
  const course = state.course;
  const title = getExamTitle();
  const questions = getExamQuestions();
  $("#topbar-course-name").textContent = course.title;
  $("#course-description").textContent = course.description;
  $("#exam-title").textContent = title;
  $("#exam-range").textContent = getExamRange();
  $("#summary-course").textContent = course.title;
  $("#summary-format").textContent = state.exam.type === "ktkn" ? "Bài kiểm tra kiến thức tổng hợp" : "Ôn tập theo từng bài";
  $("#summary-available").textContent = questions.length.toLocaleString("vi-VN");
  $("#summary-answered").textContent = questions.length.toLocaleString("vi-VN");
  $("#start-button").disabled = questions.length === 0;
  renderQuestionCount(questions.length);
  renderCatalog();
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function startExam() {
  const pool = getExamQuestions();
  if (pool.length === 0) return;

  const requestedCount = $("#question-count").value;
  const shuffledPool = $("#shuffle-questions").checked ? shuffle(pool) : [...pool];
  const selectedQuestions = requestedCount === "all" ? shuffledPool : shuffledPool.slice(0, Number(requestedCount));
  state.questions = selectedQuestions.map((question) => {
    const options = question.options.map((option, index) => ({ ...option, sourceIndex: index }));
    const orderedOptions = $("#shuffle-answers").checked ? shuffle(options) : options;
    return {
      ...question,
      options: orderedOptions.map(({ text }) => text),
      answers: orderedOptions.flatMap((option, index) => option.correct ? [index] : [])
    };
  });
  state.responses = state.questions.map(() => []);
  state.reviewed = state.questions.map(() => false);
  state.instantFeedback = state.questions.map(() => null);
  state.current = 0;
  state.paged = $("#one-question-per-page").checked;
  state.submitted = false;
  $("#setup-view").hidden = true;
  $("#result-view").hidden = true;
  $("#quiz-view").hidden = false;
  $("#quiz-title").textContent = getExamTitle();
  $("#quiz-course-name").textContent = state.course.title;
  document.body.classList.remove("sidebar-open");
  $("#sidebar-toggle").setAttribute("aria-expanded", "false");
  renderQuiz();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestionCard(index) {
  const question = state.questions[index];
  const isMultiple = question.answers.length > 1;
  return `
    <article class="question-card" data-question-card="${index}">
      <div class="question-card-heading">
        <span class="question-number">Câu ${String(index + 1).padStart(2, "0")} <i>·</i> Bài ${question.lesson}</span>
        <span class="type-badge">${isMultiple ? "CHỌN NHIỀU ĐÁP ÁN" : "CHỌN MỘT ĐÁP ÁN"}</span>
      </div>
      <h2>${escapeHTML(question.title)}</h2>
      <p class="question-hint">${isMultiple ? "Chọn tất cả phương án đúng." : "Chọn một phương án bạn cho là đúng."}</p>
      <div class="answer-options">
        ${question.options.map((option, optionIndex) => `
          <button class="answer-choice" type="button" data-question-index="${index}" data-option-index="${optionIndex}" aria-pressed="false">
            <span class="option-marker">${String.fromCharCode(65 + optionIndex)}</span>
            <span>${escapeHTML(option)}</span>
          </button>`).join("")}
      </div>
      <p class="answer-feedback" hidden aria-live="polite"></p>
    </article>`;
}

function renderPager() {
  $("#question-pager").hidden = !state.paged || state.submitted;
  $("#pager-list").innerHTML = state.questions.map((_, index) => {
    const classes = ["pager-number"];
    if (index === state.current) classes.push("current");
    if (state.responses[index].length) classes.push("answered");
    if (state.reviewed[index]) classes.push(isCorrect(index) ? "review-correct" : "review-incorrect");
    return `<button class="${classes.join(" ")}" type="button" data-question-index="${index}" aria-label="Câu ${index + 1}" ${index === state.current ? 'aria-current="step"' : ""}>${index + 1}</button>`;
  }).join("");
  $("#previous-question").disabled = state.current === 0;
  $("#next-question").disabled = state.current === state.questions.length - 1;
}

function renderQuiz() {
  $("#questions-container").classList.toggle("all-questions", !state.paged);
  $("#questions-container").innerHTML = state.paged
    ? renderQuestionCard(state.current)
    : state.questions.map((_, index) => renderQuestionCard(index)).join("");
  $("#submit-button").disabled = state.submitted;
  renderPager();
  state.questions.forEach((_, index) => decorateQuestionCard(index));
  updateProgress();
}

function isCorrect(index) {
  const selected = state.responses[index];
  const answers = state.questions[index].answers;
  return selected.length === answers.length && answers.every((answer) => selected.includes(answer));
}

function decorateQuestionCard(index) {
  const card = document.querySelector(`[data-question-card="${index}"]`);
  if (!card) return;
  const selected = state.responses[index];
  const question = state.questions[index];
  const reveal = state.reviewed[index] || state.submitted;

  card.querySelectorAll(".answer-choice").forEach((button) => {
    const optionIndex = Number(button.dataset.optionIndex);
    const chosen = selected.includes(optionIndex);
    const correct = question.answers.includes(optionIndex);
    const showImmediateResult = $("#show-answer-immediately").checked && question.answers.length > 1;
    button.classList.toggle("selected", chosen);
    button.classList.toggle("correct-answer", correct && (reveal || (showImmediateResult && chosen)));
    button.classList.toggle("wrong-answer", !correct && chosen && (reveal || showImmediateResult));
    button.setAttribute("aria-pressed", String(chosen));
    button.disabled = reveal;
  });

  const feedback = card.querySelector(".answer-feedback");
  if (reveal) {
    feedback.hidden = false;
    feedback.classList.toggle("feedback-success", isCorrect(index));
    feedback.textContent = isCorrect(index)
      ? "Chính xác! Bạn đã chọn đúng đáp án."
      : "Chưa chính xác. Đáp án đúng được đánh dấu màu xanh.";
  } else if ($("#show-answer-immediately").checked && question.answers.length > 1 && state.instantFeedback[index]) {
    const result = state.instantFeedback[index];
    feedback.hidden = false;
    feedback.classList.toggle("feedback-success", result.isCorrect);
    feedback.textContent = result.removed
      ? "Đã bỏ chọn đáp án."
      : result.isCorrect
        ? "Chính xác — đây là một đáp án đúng. Bạn có thể chọn tiếp."
        : "Chưa chính xác — đáp án này không đúng. Bạn có thể bỏ chọn.";
  }
}

function updateProgress() {
  const answered = state.responses.filter((response) => response.length > 0).length;
  const percent = state.questions.length ? Math.round((answered / state.questions.length) * 100) : 0;
  $("#quiz-progress-text").textContent = `${answered} / ${state.questions.length} câu đã chọn`;
  $("#quiz-progress-fill").style.width = `${percent}%`;
}

function updatePagerState(index) {
  const button = $("#pager-list").querySelector(`[data-question-index="${index}"]`);
  if (!button) return;
  button.classList.toggle("answered", state.responses[index].length > 0);
  button.classList.toggle("review-correct", state.reviewed[index] && isCorrect(index));
  button.classList.toggle("review-incorrect", state.reviewed[index] && !isCorrect(index));
}

function chooseAnswer(questionIndex, optionIndex) {
  if (state.submitted || state.reviewed[questionIndex]) return;
  const response = state.responses[questionIndex];
  const question = state.questions[questionIndex];
  const removed = response.includes(optionIndex);
  if (question.answers.length > 1) {
    if (!removed) response.push(optionIndex);
    else response.splice(response.indexOf(optionIndex), 1);
    if ($("#show-answer-immediately").checked) {
      state.instantFeedback[questionIndex] = {
        isCorrect: !removed && question.answers.includes(optionIndex),
        removed
      };
    }
  } else {
    state.responses[questionIndex] = [optionIndex];
  }

  if ($("#show-answer-immediately").checked && question.answers.length === 1 && state.responses[questionIndex].length) {
    state.reviewed[questionIndex] = true;
  }
  decorateQuestionCard(questionIndex);
  updatePagerState(questionIndex);
  updateProgress();
}

function submitExam() {
  if (state.submitted) return;
  state.submitted = true;
  state.reviewed.fill(true);
  const correct = state.questions.filter((_, index) => isCorrect(index)).length;
  const unanswered = state.responses.filter((response) => response.length === 0).length;
  const percent = Math.round((correct / state.questions.length) * 100);
  $("#result-correct").textContent = correct;
  $("#result-total").textContent = state.questions.length;
  $("#result-percent").textContent = `${percent}%`;
  $("#result-message").textContent = percent >= 80
    ? "Tuyệt vời! Bạn đã nắm khá vững phần kiến thức này."
    : percent >= 50
      ? "Bạn đã hoàn thành bài kiểm tra. Hãy xem lại những câu chưa đúng nhé."
      : "Một lượt ôn tập nữa sẽ giúp bạn ghi nhớ kiến thức tốt hơn.";
  $("#result-unanswered").textContent = unanswered ? `Bạn còn ${unanswered} câu chưa chọn đáp án.` : "Bạn đã trả lời tất cả câu hỏi.";
  $("#quiz-view").hidden = true;
  $("#result-view").hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showSetup() {
  $("#setup-view").hidden = false;
  $("#quiz-view").hidden = true;
  $("#result-view").hidden = true;
  renderSetup();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

$("#course-nav").addEventListener("click", (event) => {
  const courseButton = event.target.closest("[data-course-id]");
  if (!courseButton) return;
  const course = courses.find((item) => item.id === courseButton.dataset.courseId);
  if (!course) return;
  state.course = course;

  if (courseButton.dataset.examType) {
    state.exam = { type: courseButton.dataset.examType, index: Number(courseButton.dataset.examIndex) };
  } else {
    state.exam = { type: "ktkn", index: 1 };
  }
  document.body.classList.remove("sidebar-open");
  $("#sidebar-toggle").setAttribute("aria-expanded", "false");
  renderSetup();
});

$("#start-button").addEventListener("click", startExam);
$("#questions-container").addEventListener("click", (event) => {
  const answer = event.target.closest(".answer-choice");
  if (answer) chooseAnswer(Number(answer.dataset.questionIndex), Number(answer.dataset.optionIndex));
});
$("#pager-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-question-index]");
  if (!button) return;
  state.current = Number(button.dataset.questionIndex);
  renderQuiz();
});
$("#previous-question").addEventListener("click", () => {
  if (state.current > 0) {
    state.current -= 1;
    renderQuiz();
  }
});
$("#next-question").addEventListener("click", () => {
  if (state.current < state.questions.length - 1) {
    state.current += 1;
    renderQuiz();
  }
});
$("#submit-button").addEventListener("click", submitExam);
$("#exit-quiz").addEventListener("click", showSetup);
$("#back-to-setup").addEventListener("click", showSetup);
$("#review-button").addEventListener("click", () => {
  state.paged = false;
  $("#one-question-per-page").checked = false;
  $("#result-view").hidden = true;
  $("#quiz-view").hidden = false;
  renderQuiz();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
$("#sidebar-toggle").addEventListener("click", () => {
  const open = document.body.classList.toggle("sidebar-open");
  $("#sidebar-toggle").setAttribute("aria-expanded", String(open));
});
$("#theme-toggle").addEventListener("click", () => {
  const light = document.body.classList.toggle("light-theme");
  $("#theme-toggle").setAttribute("aria-label", light ? "Chuyển giao diện tối" : "Chuyển giao diện sáng");
  $("#theme-toggle").querySelector("span").textContent = light ? "☀" : "☾";
});

renderSetup();
