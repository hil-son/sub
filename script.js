const overlay = document.getElementById("nsOverlay");
const modal = document.getElementById("nsModal");
const closeBtn = document.getElementById("nsClose");
const form = document.getElementById("nsForm");
const email = document.getElementById("nsEmail");
const inputWrap = document.getElementById("nsInputWrap");
const emailError = document.getElementById("nsEmailError");
const ctaButton = document.getElementById("nsCta");
const ctaText = document.getElementById("nsCtaText");
const message = document.getElementById("nsMessage");
const terms = document.getElementById("nsTerms");

const MESSAGE_INITIAL_HTML = "完全免費！<br />第一手SoSIM尊享優惠及禮遇。";
const MESSAGE_SUCCESS = "你已成功訂閱，感謝。";

let isSubscribed = false;

function isValidEmail(value) {
  const v = (value || "").trim();
  if (!v) return false;
  const lower = v.toLowerCase();
  const hasAt = lower.includes("@");
  const hasAllowedTld =
    lower.endsWith(".com") || lower.endsWith(".co.jp") || lower.endsWith(".co.uk");
  return hasAt && hasAllowedTld;
}

function setEmailError(text) {
  if (!emailError) return;
  emailError.textContent = text || "";
}

function updateCtaState() {
  if (!ctaButton || isSubscribed) return;
  const v = email?.value || "";
  const trimmed = v.trim();

  // Disable CTA until a valid email is provided.
  if (!trimmed) {
    setEmailError("");
    ctaButton.disabled = true;
    return;
  }

  const ok = isValidEmail(trimmed);
  if (!ok) {
    setEmailError("請輸入有效的電子郵件地址（需包含 @ 並以 .com / .co.jp / .co.uk 結尾）。");
    ctaButton.disabled = true;
    return;
  }

  setEmailError("");
  ctaButton.disabled = false;
}

function hideModal() {
  overlay.style.display = "none";
}

function showModal() {
  overlay.style.display = "flex";
}

closeBtn?.addEventListener("click", hideModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") hideModal();
});

overlay?.addEventListener("click", (e) => {
  // Close only when clicking the backdrop, not the modal itself.
  if (e.target === overlay) hideModal();
});

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (isSubscribed) {
    // "返回主頁" behavior.
    window.location.href = "/";
    return;
  }

  const ok = isValidEmail(email?.value || "");
  if (!ok) {
    setEmailError(
      "請輸入有效的電子郵件地址（需包含 @ 並以 .com / .co.jp / .co.uk 結尾）。"
    );
    if (ctaButton) ctaButton.disabled = true;
    return;
  }

  // Replace this with your API call.
  isSubscribed = true;

  if (inputWrap) inputWrap.style.display = "none";
  if (message) message.innerHTML = MESSAGE_SUCCESS;
  if (terms) terms.style.display = "none";

  if (ctaText) ctaText.textContent = "返回主頁";
  if (ctaButton) ctaButton.disabled = false;
});

// If you later want to control showing via a cookie/localStorage, you can extend here.
// For now, modal is visible by default.

// Initialize UI state.
if (message) message.innerHTML = MESSAGE_INITIAL_HTML;

// Initialize CTA state + live validation.
updateCtaState();
email?.addEventListener("input", () => updateCtaState());
email?.addEventListener("blur", () => updateCtaState());

