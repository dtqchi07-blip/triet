const questions = [
  {
    type: "multi",
    label: "CHỌN NHIỀU ĐÁP ÁN",
    title: "Theo chủ nghĩa duy vật biện chứng, mối quan hệ giữa vật chất và ý thức được hiểu như thế nào?",
    hint: "Chọn tất cả phương án đúng.",
    options: [
      "Vật chất quyết định ý thức, ý thức tác động tích cực trở lại vật chất.",
      "Ý thức là cái có trước và sinh ra thế giới vật chất.",
      "Vật chất và ý thức có mối quan hệ biện chứng.",
      "Ý thức hoàn toàn không có tác động đến vật chất."
    ],
    answer: [0, 2],
    explanation: "Vật chất quyết định ý thức; khi ra đời, ý thức có tính độc lập tương đối và tác động trở lại vật chất."
  },
  {
    type: "multi",
    label: "CHỌN NHIỀU ĐÁP ÁN",
    title: "Những khía cạnh nào thể hiện vai trò quyết định của vật chất đối với ý thức?",
    hint: "Có 4 đáp án đúng.",
    options: ["Quyết định nguồn gốc của ý thức.", "Quyết định nội dung của ý thức.", "Quyết định bản chất của ý thức.", "Quyết định sự vận động, phát triển của ý thức."],
    answer: [0, 1, 2, 3],
    explanation: "Vật chất quyết định nguồn gốc, nội dung, bản chất và sự vận động, phát triển của ý thức."
  },
  {
    type: "multi",
    label: "CHỌN NHIỀU ĐÁP ÁN",
    title: "Vì sao có thể khẳng định vật chất quyết định nguồn gốc của ý thức?",
    hint: "Chọn tất cả phương án đúng.",
    options: [
      "Con người là kết quả của quá trình phát triển lâu dài của giới tự nhiên.",
      "Bộ óc người là một dạng vật chất có tổ chức cao, là cơ quan hình thành ý thức.",
      "Ý thức tồn tại độc lập với hoạt động của bộ não.",
      "Thế giới vật chất có trước con người; ý thức có sau."
    ],
    answer: [0, 1, 3],
    explanation: "Ý thức gắn với con người và bộ óc người; con người và bộ óc đều là sản phẩm của thế giới vật chất."
  },
  {
    type: "multi",
    label: "CHỌN NHIỀU ĐÁP ÁN",
    title: "Theo bài học, yếu tố nào quyết định nội dung của ý thức?",
    hint: "Chọn tất cả phương án đúng.",
    options: [
      "Sự phản ánh hiện thực khách quan vào đầu óc con người.",
      "Hoạt động thực tiễn có tính xã hội – lịch sử của loài người.",
      "Ý niệm thuần túy, không liên quan đến thế giới hiện thực.",
      "Thế giới khách quan vận động theo những quy luật của nó."
    ],
    answer: [0, 1, 3],
    explanation: "Ý thức phản ánh hiện thực khách quan; hoạt động thực tiễn xã hội – lịch sử là yếu tố quan trọng quyết định nội dung ý thức."
  },
  {
    type: "multi",
    label: "CHỌN NHIỀU ĐÁP ÁN",
    title: "Đâu là đặc trưng của ý thức theo quan điểm duy vật biện chứng?",
    hint: "Chọn tất cả phương án đúng.",
    options: [
      "Ý thức vừa phản ánh vừa sáng tạo thông qua thực tiễn.",
      "Ý thức chỉ là sự sao chép thụ động như chụp ảnh.",
      "Phản ánh và sáng tạo là hai thuộc tính gắn bó trong bản chất của ý thức.",
      "Ý thức có thể tồn tại mà không cần bộ óc người."
    ],
    answer: [0, 2],
    explanation: "Ý thức phản ánh tích cực, tự giác, sáng tạo thông qua thực tiễn; phản ánh và sáng tạo không tách rời nhau."
  },
  {
    type: "multi",
    label: "CHỌN NHIỀU ĐÁP ÁN",
    title: "Những ví dụ nào cho thấy vật chất và đời sống xã hội biến đổi thì ý thức cũng thay đổi?",
    hint: "Chọn các ví dụ phù hợp với nội dung bài học.",
    options: [
      "Sản xuất phát triển làm tư duy và đời sống tinh thần phong phú hơn.",
      "Đời sống vật chất thay đổi kéo theo đời sống tinh thần thay đổi.",
      "Ý thức xã hội chủ nghĩa ra đời trên cơ sở sản xuất phát triển và tính xã hội hóa.",
      "Ý thức luôn bất biến dù điều kiện vật chất thay đổi."
    ],
    answer: [0, 1, 2],
    explanation: "Sự vận động của thế giới vật chất và thực tiễn là yếu tố quyết định sự vận động, biến đổi của ý thức."
  },
  {
    type: "multi",
    label: "CHỌN NHIỀU ĐÁP ÁN",
    title: "Ý thức có tính độc lập tương đối được thể hiện ở những điểm nào?",
    hint: "Chọn tất cả phương án đúng.",
    options: [
      "Có quy luật vận động, phát triển riêng khi đã ra đời.",
      "Hoàn toàn không phụ thuộc vào vật chất.",
      "Có thể thay đổi nhanh, chậm hoặc đi song hành với hiện thực.",
      "Nhìn chung thường thay đổi chậm hơn thế giới vật chất."
    ],
    answer: [0, 2, 3],
    explanation: "Ý thức có đời sống và quy luật riêng nhưng vẫn do vật chất sinh ra, thường biến đổi chậm hơn vật chất."
  },
  {
    type: "multi",
    label: "CHỌN NHIỀU ĐÁP ÁN",
    title: "Ý thức tác động trở lại vật chất bằng cách nào?",
    hint: "Chọn tất cả phương án đúng.",
    options: [
      "Thông qua hoạt động thực tiễn của con người.",
      "Tự bản thân ý thức trực tiếp làm thay đổi hiện thực, không cần hành động.",
      "Đề ra mục tiêu, phương hướng, biện pháp dựa trên tri thức về quy luật khách quan.",
      "Định hướng hành động đúng hoặc sai, góp phần làm hoạt động thành công hay thất bại."
    ],
    answer: [0, 2, 3],
    explanation: "Ý thức tác động đến hiện thực thông qua hoạt động thực tiễn, bằng cách định hướng mục tiêu và hành động."
  },
  {
    type: "multi",
    label: "CHỌN NHIỀU ĐÁP ÁN",
    title: "Khi phản ánh đúng hiện thực, ý thức có thể tạo ra những tác động tích cực nào?",
    hint: "Chọn tất cả phương án đúng.",
    options: [
      "Dự báo, tiên đoán chính xác hơn về hiện thực.",
      "Định hướng đúng đắn cho hoạt động thực tiễn.",
      "Động viên, khơi dậy tiềm năng sáng tạo của quần chúng.",
      "Thay thế hoàn toàn các điều kiện vật chất khách quan."
    ],
    answer: [0, 1, 2],
    explanation: "Ý thức đúng đắn định hướng và cổ vũ hành động; sức mạnh vật chất được nhân lên thông qua thực tiễn."
  },
  {
    type: "boolean",
    label: "ĐÚNG HAY SAI",
    title: "Ý thức là cái có trước, tồn tại tuyệt đối và sinh ra thế giới vật chất.",
    hint: "Chọn Đúng hoặc Sai.",
    options: ["Đúng", "Sai"],
    answer: [1],
    explanation: "Sai. Đó là quan điểm duy tâm; duy vật biện chứng khẳng định vật chất có trước và quyết định ý thức."
  },
  {
    type: "boolean",
    label: "ĐÚNG HAY SAI",
    title: "Bộ óc người là một dạng vật chất có tổ chức cao, là cơ quan hình thành ý thức.",
    hint: "Chọn Đúng hoặc Sai.",
    options: ["Đúng", "Sai"],
    answer: [0],
    explanation: "Đúng. Ý thức tồn tại gắn với hoạt động thần kinh của bộ não trong quá trình phản ánh hiện thực khách quan."
  },
  {
    type: "boolean",
    label: "ĐÚNG HAY SAI",
    title: "Nội dung của ý thức, suy cho cùng, là kết quả phản ánh hiện thực khách quan.",
    hint: "Chọn Đúng hoặc Sai.",
    options: ["Đúng", "Sai"],
    answer: [0],
    explanation: "Đúng. Thế giới hiện thực và hoạt động thực tiễn được phản ánh vào đầu óc con người tạo nên nội dung ý thức."
  },
  {
    type: "boolean",
    label: "ĐÚNG HAY SAI",
    title: "Theo duy vật biện chứng, ý thức của con người chỉ là sự soi gương, chụp ảnh thụ động.",
    hint: "Chọn Đúng hoặc Sai.",
    options: ["Đúng", "Sai"],
    answer: [1],
    explanation: "Sai. Ý thức phản ánh tích cực, tự giác và sáng tạo thông qua hoạt động thực tiễn."
  },
  {
    type: "boolean",
    label: "ĐÚNG HAY SAI",
    title: "Một khi ra đời, ý thức có đời sống và quy luật vận động riêng, không lệ thuộc máy móc vào vật chất.",
    hint: "Chọn Đúng hoặc Sai.",
    options: ["Đúng", "Sai"],
    answer: [0],
    explanation: "Đúng. Đây là biểu hiện của tính độc lập tương đối của ý thức, nhưng không có nghĩa ý thức tách khỏi vật chất."
  },
  {
    type: "boolean",
    label: "ĐÚNG HAY SAI",
    title: "Bản thân ý thức, không cần hoạt động thực tiễn, có thể trực tiếp làm biến đổi hiện thực vật chất.",
    hint: "Chọn Đúng hoặc Sai.",
    options: ["Đúng", "Sai"],
    answer: [1],
    explanation: "Sai. Ý thức tác động trở lại vật chất phải thông qua hoạt động thực tiễn của con người."
  },
  {
    type: "boolean",
    label: "ĐÚNG HAY SAI",
    title: "Khi phản ánh sai lệch hiện thực, ý thức có thể tác động tiêu cực đến hoạt động của con người.",
    hint: "Chọn Đúng hoặc Sai.",
    options: ["Đúng", "Sai"],
    answer: [0],
    explanation: "Đúng. Ý thức sai lạc có thể dẫn dắt hoạt động sai, khiến con người gặp thất bại trong thực tiễn."
  },
  {
    type: "boolean",
    label: "ĐÚNG HAY SAI",
    title: "Vai trò của tri thức khoa học, tư tưởng chính trị và nhân văn ngày càng quan trọng khi xã hội phát triển.",
    hint: "Chọn Đúng hoặc Sai.",
    options: ["Đúng", "Sai"],
    answer: [0],
    explanation: "Đúng. Trong thời đại thông tin và kinh tế tri thức, tri thức khoa học trở thành lực lượng sản xuất trực tiếp."
  },
  {
    type: "boolean",
    label: "ĐÚNG HAY SAI",
    title: "Ý thức năng động, sáng tạo nên có thể vượt qua mọi tiền đề vật chất và điều kiện khách quan.",
    hint: "Chọn Đúng hoặc Sai.",
    options: ["Đúng", "Sai"],
    answer: [1],
    explanation: "Sai. Ý thức phải dựa vào tiền đề vật chất, điều kiện khách quan và năng lực chủ quan của chủ thể."
  },
  {
    type: "match",
    label: "GHÉP CỘT KÉO THẢ",
    title: "Ghép mỗi luận điểm ở cột A với nội dung phù hợp ở cột B.",
    hint: "Kéo thẻ bên trái vào ô tương ứng bên phải; trên điện thoại, chạm hai thẻ để ghép.",
    left: ["Vật chất quyết định nguồn gốc ý thức", "Vật chất quyết định nội dung ý thức", "Vật chất quyết định bản chất ý thức", "Vật chất quyết định sự phát triển ý thức"],
    right: ["Ý thức phản ánh thế giới khách quan và thực tiễn xã hội – lịch sử.", "Ý thức vừa phản ánh vừa sáng tạo thông qua thực tiễn.", "Con người và bộ óc người là sản phẩm của giới tự nhiên vật chất.", "Thực tiễn và thế giới vật chất biến đổi làm ý thức biến đổi theo."],
    answer: [2, 0, 1, 3],
    explanation: "Bốn luận điểm tương ứng với nguồn gốc, nội dung, bản chất và sự vận động – phát triển của ý thức."
  },
  {
    type: "match",
    label: "GHÉP CỘT KÉO THẢ",
    title: "Nối mỗi quan điểm triết học với cách nhìn nhận tương ứng.",
    hint: "Kéo thẻ bên trái vào ô tương ứng bên phải; trên điện thoại, chạm hai thẻ để ghép.",
    left: ["Chủ nghĩa duy tâm", "Chủ nghĩa duy vật siêu hình", "Chủ nghĩa duy vật biện chứng"],
    right: ["Tuyệt đối hóa vật chất, xem nhẹ tính năng động của ý thức.", "Vật chất quyết định ý thức; ý thức tác động tích cực trở lại vật chất.", "Coi ý thức, tinh thần là cái có trước và sinh ra thế giới vật chất."],
    answer: [2, 0, 1],
    explanation: "Duy tâm tuyệt đối hóa ý thức; duy vật siêu hình tuyệt đối hóa vật chất; duy vật biện chứng xem xét quan hệ hai chiều."
  },
  {
    type: "match",
    label: "GHÉP CỘT KÉO THẢ",
    title: "Ghép mỗi ví dụ với luận điểm mà ví dụ minh họa.",
    hint: "Kéo thẻ bên trái vào ô tương ứng bên phải; trên điện thoại, chạm hai thẻ để ghép.",
    left: ["Bộ óc người hình thành trong quá trình tiến hóa tự nhiên.", "Hoạt động sản xuất của xã hội tác động đến tư duy qua các thời đại.", "Ý thức đúng đắn định hướng mục tiêu và cách hành động.", "Con người cải biến hoàn cảnh nhờ lao động thực tiễn."],
    right: ["Vật chất quyết định nguồn gốc ý thức.", "Vật chất và thực tiễn quyết định nội dung, sự phát triển ý thức.", "Ý thức chỉ đạo hoạt động của con người.", "Ý thức tác động trở lại vật chất thông qua thực tiễn."],
    answer: [0, 1, 2, 3],
    explanation: "Các ví dụ lần lượt cho thấy nguồn gốc vật chất, ảnh hưởng của sản xuất, vai trò chỉ đạo và con đường tác động qua thực tiễn."
  },
  {
    type: "match",
    label: "GHÉP CỘT KÉO THẢ",
    title: "Ghép mỗi khái niệm với nội dung mô tả chính xác.",
    hint: "Kéo thẻ bên trái vào ô tương ứng bên phải; trên điện thoại, chạm hai thẻ để ghép.",
    left: ["Tính độc lập tương đối của ý thức", "Hoạt động thực tiễn", "Hiện thực khách quan", "Ý thức phản ánh sáng tạo"],
    right: ["Thế giới vật chất tồn tại không phụ thuộc vào ý thức.", "Môi trường để con người cải biến hoàn cảnh và tác động lên vật chất.", "Ý thức có quy luật riêng nhưng do vật chất sinh ra.", "Con người phản ánh hiện thực tích cực, tự giác để nhận thức và cải biến."],
    answer: [2, 1, 0, 3],
    explanation: "Ý thức có tính độc lập tương đối; thực tiễn là hoạt động vật chất cải biến thế giới; hiện thực tồn tại khách quan."
  },
  {
    type: "match",
    label: "GHÉP CỘT KÉO THẢ",
    title: "Ghép mỗi biểu hiện với tác động tương ứng của vật chất lên ý thức.",
    hint: "Kéo thẻ bên trái vào ô tương ứng bên phải; trên điện thoại, chạm hai thẻ để ghép.",
    left: ["Con người có ý thức vì có bộ óc phát triển.", "Nội dung suy nghĩ hình thành từ thế giới được phản ánh.", "Ý thức có khả năng phản ánh và sáng tạo.", "Kinh tế, đời sống xã hội thay đổi kéo theo tư tưởng đổi thay."],
    right: ["Quyết định nguồn gốc.", "Quyết định nội dung.", "Quyết định bản chất.", "Quyết định sự vận động, phát triển."],
    answer: [0, 1, 2, 3],
    explanation: "Nguồn gốc, nội dung, bản chất và sự phát triển đều chịu sự quy định của vật chất."
  },
  {
    type: "match",
    label: "GHÉP CỘT KÉO THẢ",
    title: "Nối từng bước trong quá trình tác động của ý thức với biểu hiện phù hợp.",
    hint: "Kéo thẻ bên trái vào ô tương ứng bên phải; trên điện thoại, chạm hai thẻ để ghép.",
    left: ["Nhận thức quy luật khách quan", "Xác định phương hướng và mục tiêu", "Đưa tri thức vào hành động thực tiễn", "Phản ánh sai lệch hiện thực"],
    right: ["Có thể dẫn đến hoạt động thiếu phù hợp, thất bại.", "Làm cơ sở đề ra cách thức hành động.", "Ý thức định hướng hoạt động của con người.", "Tác động lên hoàn cảnh vật chất và cải biến hiện thực."],
    answer: [1, 2, 3, 0],
    explanation: "Ý thức nhận thức hiện thực, đề ra mục tiêu rồi thông qua hành động thực tiễn để cải biến hoàn cảnh."
  },
  {
    type: "match",
    label: "GHÉP CỘT KÉO THẢ",
    title: "Ghép mỗi nhận định với hệ quả hoặc cách hiểu phù hợp.",
    hint: "Kéo thẻ bên trái vào ô tương ứng bên phải; trên điện thoại, chạm hai thẻ để ghép.",
    left: ["Có thực mới vực được đạo", "Ý thức thường biến đổi chậm hơn vật chất", "Tri thức khoa học trở thành lực lượng sản xuất trực tiếp", "Ý thức không thể vượt quá tiền đề vật chất"],
    right: ["Đời sống vật chất là cơ sở có vai trò quyết định.", "Ý thức có tính độc lập tương đối.", "Xã hội phát triển làm vai trò ý thức ngày càng to lớn.", "Hoạt động cần tôn trọng điều kiện khách quan."],
    answer: [0, 1, 2, 3],
    explanation: "Các nhận định nhấn mạnh vai trò quyết định của vật chất, tính độc lập tương đối và giới hạn khách quan của ý thức."
  }
];

const state = {
  current: 0,
  selected: new Set(),
  matches: {},
  answers: Array(questions.length).fill(null),
  responses: Array(questions.length).fill(null),
  checked: false,
  score: 0,
  streak: 0
};

const $ = (selector) => document.querySelector(selector);
const nav = $("#question-nav");

function renderNav() {
  nav.innerHTML = questions.map((_, index) => {
    const classes = ["nav-question"];
    if (index === state.current) classes.push("current");
    if (state.answers[index] !== null) classes.push("answered");
    return `<button type="button" class="${classes.join(" ")}" data-index="${index}" aria-label="Câu ${index + 1}${state.answers[index] !== null ? ", đã trả lời" : ""}">${String(index + 1).padStart(2, "0")}</button>`;
  }).join("");
}

function renderQuestion() {
  if (state.current >= questions.length) {
    renderResults();
    return;
  }

  const question = questions[state.current];
  const savedResponse = state.responses[state.current];
  state.selected = new Set(savedResponse?.selected ?? []);
  state.matches = { ...(savedResponse?.matches ?? {}) };
  state.pendingLeft = undefined;
  state.pendingRight = undefined;
  state.checked = savedResponse !== null;
  $(".result-view")?.remove();
  $("#question-title").hidden = false;
  $("#question-hint").hidden = false;
  $("#answer-area").hidden = false;
  $("#feedback").hidden = true;
  $("#question-number").textContent = `CÂU ${String(state.current + 1).padStart(2, "0")}`;
  $("#type-badge").textContent = question.label;
  $("#question-title").textContent = question.title;
  $("#question-hint").textContent = question.hint;
  $("#keyboard-hint").textContent = question.type === "multi" ? "Chọn tất cả đáp án đúng nhé" : question.type === "boolean" ? "Chọn một phương án bạn cho là đúng" : "Kéo thả để ghép cặp tương ứng";
  $("#feedback").hidden = true;
  $("#check-button").disabled = false;
  $("#check-button").hidden = false;
  $("#check-button").innerHTML = state.checked
    ? (state.current === questions.length - 1 ? 'Xem kết quả <span>→</span>' : 'Câu tiếp theo <span>→</span>')
    : 'Kiểm tra đáp án <span>→</span>';
  $("#skip-button").hidden = state.answers[state.current] !== null;

  if (question.type === "match") {
    renderMatchQuestion(question);
    Object.entries(state.matches).forEach(([leftIndex, rightIndex]) => setMatch(Number(leftIndex), rightIndex));
  } else {
    renderChoiceQuestion(question);
    state.selected.forEach((index) => {
      const option = document.querySelector(`.answer-option[data-index="${index}"]`);
      if (option) {
        option.classList.add("selected");
        option.setAttribute("aria-pressed", "true");
      }
    });
  }

  if (savedResponse) {
    showFeedback(savedResponse.isCorrect, `${savedResponse.isCorrect ? "Chính xác!" : "Chưa chính xác."} ${question.explanation}`);
    $("#answer-area").querySelectorAll(".answer-option").forEach((option) => {
      const index = Number(option.dataset.index);
      option.disabled = true;
      if (question.answer.includes(index)) option.classList.add("correct-answer");
      else if (state.selected.has(index)) option.classList.add("wrong-answer");
    });
    $("#answer-area").querySelectorAll(".match-target").forEach((target) => {
      const left = Number(target.dataset.assignedLeft);
      if (Number.isInteger(left)) target.classList.toggle("correct-answer", question.answer[left] === Number(target.dataset.right));
    });
  }

  updateProgress();
  renderNav();
}

function renderChoiceQuestion(question) {
  $("#answer-area").className = "answer-area";
  $("#answer-area").innerHTML = question.options.map((option, index) => {
    const marker = question.type === "boolean" ? (index === 0 ? "✓" : "×") : String.fromCharCode(65 + index);
    return `<button type="button" class="answer-option ${question.type === "boolean" ? "boolean-option" : ""}" data-index="${index}" aria-pressed="false"><span class="option-marker">${marker}</span><span>${option}</span></button>`;
  }).join("");
}

function renderMatchQuestion(question) {
  const shuffled = question.right.map((text, index) => ({ text, index })).sort(() => Math.random() - 0.5);
  $("#answer-area").className = "match-area";
  $("#answer-area").innerHTML = `
    <div class="match-column"><p class="match-heading">CỘT A · LUẬN ĐIỂM</p>
      ${question.left.map((text, index) => `<div class="match-card match-source" draggable="true" tabindex="0" role="button" aria-pressed="false" aria-label="Chọn: ${text}" data-left="${index}">${text}</div>`).join("")}
    </div>
    <div class="match-column"><p class="match-heading">CỘT B · NỘI DUNG</p>
      ${shuffled.map((item) => `<div class="match-card match-target" tabindex="0" role="button" aria-label="Ô ghép: ${item.text}" data-right="${item.index}"><span class="target-text">${item.text}</span><small>Thả vào đây</small></div>`).join("")}
    </div>`;
}

function showFeedback(isCorrect, message) {
  const feedback = $("#feedback");
  feedback.className = `feedback ${isCorrect ? "success" : "error"}`;
  feedback.textContent = message;
  feedback.hidden = false;
}

function checkAnswer() {
  if (state.checked) {
    moveNext();
    return;
  }
  const question = questions[state.current];
  let isCorrect;
  if (question.type === "match") {
    const complete = Object.keys(state.matches).length === question.left.length;
    if (!complete) {
      showFeedback(false, "Hãy ghép đủ tất cả cặp trước khi kiểm tra nhé.");
      return;
    }
    isCorrect = question.answer.every((rightIndex, leftIndex) => state.matches[leftIndex] === rightIndex);
  } else {
    if (state.selected.size === 0) {
      $("#answer-area").classList.remove("shake");
      void $("#answer-area").offsetWidth;
      $("#answer-area").classList.add("shake");
      return;
    }
    isCorrect = state.selected.size === question.answer.length && question.answer.every((answer) => state.selected.has(answer));
  }
  state.checked = true;
  state.answers[state.current] = isCorrect;
  state.responses[state.current] = {
    isCorrect,
    selected: [...state.selected],
    matches: { ...state.matches }
  };
  if (isCorrect) {
    state.score += 10;
    state.streak += 1;
    showFeedback(true, `Chính xác! ${question.explanation}`);
  } else {
    state.streak = 0;
    showFeedback(false, `Chưa chính xác. ${question.explanation}`);
  }
  updateScoreCard();
  $("#streak-count").textContent = state.streak;
  $("#check-button").innerHTML = state.current === questions.length - 1 ? 'Xem kết quả <span>→</span>' : 'Câu tiếp theo <span>→</span>';
  renderNav();
  updateProgress();
  if (question.type === "match") {
    document.querySelectorAll(".match-target").forEach((target) => {
      const left = Number(target.dataset.assignedLeft);
      if (Number.isInteger(left)) target.classList.toggle("correct-answer", question.answer[left] === Number(target.dataset.right));
    });
  } else {
    document.querySelectorAll(".answer-option").forEach((option) => {
      const index = Number(option.dataset.index);
      option.disabled = true;
      if (question.answer.includes(index)) option.classList.add("correct-answer");
      else if (state.selected.has(index)) option.classList.add("wrong-answer");
    });
  }
}

function moveNext() {
  if (state.current < questions.length - 1) {
    state.current += 1;
    renderQuestion();
    $("#quiz-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
  } else if (state.answers.some((answer) => answer === null)) {
    state.current = state.answers.findIndex((answer) => answer === null);
    renderQuestion();
    showFeedback(false, "Còn câu chưa trả lời. Hãy hoàn thành các câu còn lại để xem kết quả nhé.");
  } else {
    state.current = questions.length;
    renderQuestion();
  }
}

function updateProgress() {
  const answered = state.answers.filter((answer) => answer !== null).length;
  const percent = Math.round((answered / questions.length) * 100);
  $("#progress-count").innerHTML = `${String(Math.min(state.current + 1, questions.length)).padStart(2, "0")} <span>/ ${questions.length}</span>`;
  $("#progress-fill").style.width = `${percent}%`;
  $("#progress-percent").textContent = `${percent}% hoàn thành`;
  $("#answered-count").textContent = `${answered}/${questions.length}`;
}

function updateScoreCard() {
  const maxScore = questions.length * 10;
  const level = Math.min(Math.floor(state.score / 50) + 1, 5);
  const rankNames = ["TÂN BINH", "HỌC GIẢ", "NHÀ THÁM HIỂM", "CAO THỦ", "BẬC THẦY"];
  const levelPoints = state.score >= maxScore ? 50 : state.score % 50;
  const remaining = 50 - levelPoints;
  $("#score-value").innerHTML = `${state.score}<span> XP</span>`;
  $("#rank-badge").textContent = rankNames[level - 1];
  $("#xp-fill").style.width = `${state.score >= maxScore ? 100 : levelPoints * 2}%`;
  $("#xp-caption").textContent = state.score >= maxScore
    ? `Cấp ${level} · Đã đạt cấp tối đa!`
    : `Cấp ${level} · ${remaining} XP để lên cấp`;
  const card = $(".score-card");
  card.classList.remove("score-pop");
  void card.offsetWidth;
  card.classList.add("score-pop");
}

function renderResults() {
  updateProgress();
  renderNav();
  $("#question-number").textContent = "HOÀN THÀNH";
  $("#type-badge").textContent = "THỬ THÁCH KIẾN THỨC";
  $("#skip-button").hidden = true;
  $("#question-title").hidden = true;
  $("#question-hint").hidden = true;
  $("#answer-area").hidden = true;
  $("#question-hint").textContent = "";
  $("#feedback").hidden = true;
  $("#keyboard-hint").textContent = `${state.answers.filter(Boolean).length}/${questions.length} câu trả lời chính xác`;
  $("#check-button").hidden = true;
  const correct = state.answers.filter(Boolean).length;
  let title = "Đã hoàn thành thử thách!";
  if (correct >= 22) title = "Xuất sắc! Bạn nắm bài rất vững.";
  else if (correct >= 16) title = "Làm tốt lắm! Tiếp tục phát huy.";
  else if (correct < 10) title = "Khởi đầu tốt! Cùng ôn lại nhé.";
  const content = $(".question-content");
  const result = document.createElement("div");
  result.className = "result-view";
  result.innerHTML = `<div class="result-medal">✦</div><h2>${title}</h2><p>Bạn đã hoàn thành 25 câu hỏi về mối quan hệ giữa vật chất và ý thức. Mỗi lượt chơi là một bước tiến trong hành trình hiểu sâu tri thức.</p><div class="result-score">${state.score}<span> / ${questions.length * 10} điểm</span></div><button type="button" class="primary-button result-button" id="result-restart">Chơi lại từ đầu <span>↻</span></button>`;
  content.appendChild(result);
  $("#result-restart").addEventListener("click", restart);
}

function restart() {
  state.current = 0;
  state.selected = new Set();
  state.matches = {};
  state.answers = Array(questions.length).fill(null);
  state.responses = Array(questions.length).fill(null);
  state.checked = false;
  state.score = 0;
  state.streak = 0;
  $("#check-button").hidden = false;
  updateScoreCard();
  $("#streak-count").textContent = "0";
  renderQuestion();
}

function setMatch(leftIndex, rightIndex) {
  if (state.checked) return;
  Object.entries(state.matches).forEach(([left, right]) => {
    if (Number(left) === leftIndex || right === rightIndex) delete state.matches[left];
  });
  state.matches[leftIndex] = rightIndex;
  const source = document.querySelector(`[data-left="${leftIndex}"]`);
  document.querySelectorAll(".match-target").forEach((node) => {
    node.classList.remove("has-match");
    node.removeAttribute("data-assigned-left");
    node.querySelector("small").textContent = "Thả vào đây";
  });
  Object.entries(state.matches).forEach(([left, right]) => {
    const node = document.querySelector(`[data-right="${right}"]`);
    node.classList.add("has-match");
    node.dataset.assignedLeft = left;
    node.querySelector("small").textContent = `Ghép ${Number(left) + 1}`;
  });
  source.classList.add("has-match");
  source.classList.remove("selected");
  source.setAttribute("aria-pressed", "false");
}

nav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-index]");
  if (!button) return;
  state.current = Number(button.dataset.index);
  renderQuestion();
});

$("#answer-area").addEventListener("click", (event) => {
  const option = event.target.closest(".answer-option");
  if (option && !state.checked) {
    const index = Number(option.dataset.index);
    if (questions[state.current].type === "boolean") {
      state.selected = new Set([index]);
      document.querySelectorAll(".answer-option").forEach((item) => {
        item.classList.toggle("selected", Number(item.dataset.index) === index);
        item.setAttribute("aria-pressed", String(Number(item.dataset.index) === index));
      });
    } else {
      if (state.selected.has(index)) state.selected.delete(index);
      else state.selected.add(index);
      option.classList.toggle("selected", state.selected.has(index));
      option.setAttribute("aria-pressed", String(state.selected.has(index)));
    }
    return;
  }
  const source = event.target.closest("[data-left]");
  const target = event.target.closest("[data-right]");
  if (target && !state.checked) {
    if (Number.isInteger(state.pendingLeft)) {
      setMatch(state.pendingLeft, Number(target.dataset.right));
      state.pendingLeft = undefined;
      document.querySelectorAll(".match-source").forEach((node) => {
        node.classList.remove("selected");
        node.setAttribute("aria-pressed", "false");
      });
    } else {
      state.pendingRight = Number(target.dataset.right);
    }
    return;
  }
  if (source && !state.checked) {
    if (Number.isInteger(state.pendingRight)) {
      setMatch(Number(source.dataset.left), state.pendingRight);
      state.pendingRight = undefined;
      document.querySelectorAll(".match-source").forEach((node) => {
        node.classList.remove("selected");
        node.setAttribute("aria-pressed", "false");
      });
    } else {
      state.pendingLeft = Number(source.dataset.left);
      document.querySelectorAll(".match-source").forEach((node) => {
        node.classList.toggle("selected", node === source);
        node.setAttribute("aria-pressed", String(node === source));
      });
    }
  }
});

$("#answer-area").addEventListener("dragstart", (event) => {
  const source = event.target.closest("[data-left]");
  if (!source || state.checked) return;
  event.dataTransfer.setData("text/plain", source.dataset.left);
  event.dataTransfer.effectAllowed = "move";
  source.classList.add("dragging");
});
$("#answer-area").addEventListener("dragend", (event) => event.target.closest("[data-left]")?.classList.remove("dragging"));
$("#answer-area").addEventListener("dragover", (event) => {
  const target = event.target.closest("[data-right]");
  if (!target || state.checked) return;
  event.preventDefault();
  target.classList.add("over");
});
$("#answer-area").addEventListener("dragleave", (event) => event.target.closest("[data-right]")?.classList.remove("over"));
$("#answer-area").addEventListener("drop", (event) => {
  const target = event.target.closest("[data-right]");
  if (!target || state.checked) return;
  event.preventDefault();
  target.classList.remove("over");
  setMatch(Number(event.dataTransfer.getData("text/plain")), Number(target.dataset.right));
});

$("#check-button").addEventListener("click", checkAnswer);
$("#skip-button").addEventListener("click", moveNext);
$("#restart-button").addEventListener("click", restart);

renderQuestion();
