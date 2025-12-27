const initHowItWorks = () => {
  const root = document.querySelector("[data-howitworks]");
  if (!root) return;

  const stepsContainer = root.querySelector("[data-howitworks-steps]");
  const steps = Array.from(root.querySelectorAll(".step"));
  const previewImage = root.querySelector(".howitworks-preview");
  const DURATION_MS = 5000;

  if (!stepsContainer || steps.length === 0 || !previewImage) return;

  let currentIndex = 0;
  let isPaused = false;
  let timer = null;
  let remainingTime = DURATION_MS;
  let stepStartedAt = 0;

  stepsContainer.style.setProperty("--howitworks-duration", `${DURATION_MS}ms`);

  const updatePreview = (index) => {
    const step = steps[index];
    const image = step.dataset.image;
    const title = step.dataset.title || "";

    if (image) previewImage.src = image;
    previewImage.alt = title;
  };

  const setActive = (index) => {
    steps.forEach((step, i) => {
      const isActive = i === index;
      step.classList.toggle("active", isActive);
      step.classList.toggle("paused", isActive && isPaused);
    });
    currentIndex = index;
    updatePreview(index);
  };

  const clearTimer = () => {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  };

  const startTimer = (delay = DURATION_MS) => {
    clearTimer();
    remainingTime = delay;
    stepStartedAt = Date.now();
    timer = setTimeout(() => {
      setActive((currentIndex + 1) % steps.length);
      startTimer(DURATION_MS);
    }, delay);
  };

  const pauseTimer = () => {
    if (!timer) return;
    const elapsed = Date.now() - stepStartedAt;
    remainingTime = Math.max(remainingTime - elapsed, 0);
    clearTimer();
  };

  const handleHover = (index) => {
    const previousIndex = currentIndex;

    pauseTimer();
    isPaused = true;
    setActive(index);

    if (previousIndex !== index) {
      remainingTime = DURATION_MS;
    }
  };

  const handleLeave = () => {
    if (!isPaused) return;
    isPaused = false;
    setActive(currentIndex);
    startTimer(Math.max(remainingTime, 0));
  };

  steps.forEach((step, index) => {
    step.addEventListener("mouseenter", () => handleHover(index));
    step.addEventListener("mouseleave", handleLeave);
    step.addEventListener("focusin", () => handleHover(index));
    step.addEventListener("focusout", handleLeave);
  });

  setActive(0);
  startTimer(DURATION_MS);
};

document.addEventListener("DOMContentLoaded", () => {
  initHowItWorks();
});
