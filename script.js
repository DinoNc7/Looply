const videos = document.querySelectorAll(".video");
const soundBtn = document.getElementById("sound-toggle");
const soundIcon = soundBtn.querySelector("i");

let soundOn = false; // starts muted, since browsers block autoplay with sound

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting) {
        video.muted = !soundOn; // respect the user's current sound choice
        video.play().catch((err) => console.log("play() blocked:", err));
      } else {
        video.pause();
      }
    });
  },
  { threshold: 0.6 } // video counts as "active" once 60% visible
);

videos.forEach((video) => {
  observer.observe(video);
  // tap the video itself to play/pause
  video.addEventListener("click", () => {
    video.paused ? video.play() : video.pause();
  });
});

// Sound toggle button — this click is the "user gesture" browsers
// require before they'll let audio play, so it must live on a real click.
soundBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // don't also trigger the video's own click handler
  soundOn = !soundOn;

  videos.forEach((video) => {
    video.muted = !soundOn;
  });

  soundIcon.className = soundOn
    ? "fa-solid fa-volume-high"
    : "fa-solid fa-volume-xmark";
});

// Like button toggle
document.querySelectorAll(".likebutton").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
    const countEl = btn.querySelector(".jumlah");
    const liked = btn.classList.contains("liked");
    // purely visual bump, replace with real counts if you wire up a backend
    countEl.dataset.base = countEl.dataset.base || countEl.textContent;
    countEl.textContent = liked ? "❤ " + countEl.dataset.base : countEl.dataset.base;
  });
});