const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const page = document.body;

window.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse" || motionPreference.matches) {
    page.classList.remove("pointer-active");
    return;
  }

  page.style.setProperty("--pointer-x", `${event.clientX}px`);
  page.style.setProperty("--pointer-y", `${event.clientY}px`);
  page.classList.add("pointer-active");
}, { passive: true });

document.documentElement.addEventListener("pointerleave", () => {
  page.classList.remove("pointer-active");
});

window.addEventListener("blur", () => {
  page.classList.remove("pointer-active");
});
