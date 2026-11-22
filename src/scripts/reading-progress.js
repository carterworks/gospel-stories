const storageKey = "gospel-stories:last-read";

/** @typedef {{ story: string, title: string, href: string, slideNumber: number, totalSlides: number }} ReadingProgress */

/** @param {ReadingProgress} progress */
export function saveReadingProgress(progress) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {}
}

/** @returns {ReadingProgress | null} */
export function loadReadingProgress() {
  try {
    const progress = JSON.parse(localStorage.getItem(storageKey) ?? "null");
    return progress?.story && progress?.href ? progress : null;
  } catch {
    return null;
  }
}

export function recordCurrentSlide() {
  const page = /** @type {HTMLElement | null} */ (
    document.querySelector("[data-slide-navigation]")
  );
  const { story, storyTitle, slideNumber, totalSlides } = page?.dataset ?? {};
  if (!story || !storyTitle) {
    return;
  }

  saveReadingProgress({
    story,
    title: storyTitle,
    href: location.pathname,
    slideNumber: Number(slideNumber),
    totalSlides: Number(totalSlides),
  });
}

export function showLastRead() {
  const progress = loadReadingProgress();
  const banner = document.querySelector("[data-continue-reading]");
  if (!progress || !(banner instanceof HTMLElement)) {
    return;
  }

  const link = /** @type {HTMLAnchorElement | null} */ (banner.querySelector("a"));
  const detail = banner.querySelector("[data-continue-reading-detail]");
  if (!link || !detail) {
    return;
  }

  link.href = progress.href;
  link.textContent = progress.title;
  detail.textContent =
    progress.slideNumber >= progress.totalSlides
      ? "Finished"
      : `Slide ${progress.slideNumber} of ${progress.totalSlides}`;
  banner.hidden = false;

  document
    .querySelector(`[data-story="${CSS.escape(progress.story)}"]`)
    ?.classList.add("is-last-read");
}
