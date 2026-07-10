const scrollButtons = document.querySelectorAll("[data-scroll]");

scrollButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.querySelector(button.dataset.scroll);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const moodButtons = document.querySelectorAll("[data-mood]");
const moodMessage = document.getElementById("moodMessage");

const moodResponses = {
  "괜찮아요": "좋아요. 괜찮은 마음도 기록해두면 힘든 날에 도움이 될 수 있어요.",
  "조금 지쳐요": "조금 지쳤다는 신호도 충분히 중요해요. 가볍게 이야기해봐도 괜찮아요.",
  "많이 힘들어요": "혼자 견디지 않아도 돼요. 아래에서 가장 편한 상담 방식을 골라보세요.",
  "잘 모르겠어요": "마음을 정확히 설명하지 못해도 괜찮아요. 상담사가 함께 정리해줄 수 있어요."
};

moodButtons.forEach((button) => {
  button.addEventListener("click", () => {
    moodButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    moodMessage.textContent = moodResponses[button.dataset.mood];
  });
});

const textarea = document.querySelector('textarea[name="story"]');
const charCount = document.getElementById("charCount");

textarea.addEventListener("input", () => {
  charCount.textContent = textarea.value.length;
});

const form = document.getElementById("consultForm");
const formResult = document.getElementById("formResult");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const route = data.get("route");

  formResult.textContent =
    route === "Wee클래스"
      ? "학교 Wee클래스 연결 요청이 임시 저장되었습니다. 실제 서비스에서는 학교 검색과 일정 선택 단계로 이어집니다."
      : "상담 연결 요청이 임시 저장되었습니다. 실제 서비스에서는 담당 상담사 확인 단계로 이어집니다.";

  form.reset();
  charCount.textContent = "0";
  document.querySelectorAll(".choice-card").forEach((card) => {
    card.classList.remove("selected");
  });
});
