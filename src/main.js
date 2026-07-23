const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

const copyBtn = document.getElementById("copy-ca");
const caInput = document.getElementById("ca");

copyBtn?.addEventListener("click", async () => {
  if (!caInput) return;
  const value = caInput.value.trim();
  if (!value || /coming soon/i.test(value)) {
    copyBtn.textContent = "No CA yet";
    setTimeout(() => {
      copyBtn.textContent = "Copy";
    }, 1400);
    return;
  }
  try {
    await navigator.clipboard.writeText(value);
    copyBtn.textContent = "Copied";
  } catch {
    caInput.select();
    copyBtn.textContent = "Select + copy";
  }
  setTimeout(() => {
    copyBtn.textContent = "Copy";
  }, 1400);
});

// Reveal story beats on scroll
const beats = document.querySelectorAll(".beat");
if (beats.length && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.2 },
  );
  beats.forEach((b) => io.observe(b));
} else {
  beats.forEach((b) => b.classList.add("in"));
}
