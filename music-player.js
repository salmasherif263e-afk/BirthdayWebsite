(() => {
  const player = document.getElementById("music-player");
  const audio = document.getElementById("site-audio");
  if (!player || !audio) return;

  const source = document.body.dataset.track;
  const trackName = document.body.dataset.trackName || "Our song ♡";
  const shouldAutoplay = document.body.dataset.autoplay === "true";

  const playButton = document.getElementById("music-toggle");
  const muteButton = document.getElementById("music-mute");
  const progress = document.getElementById("music-progress");
  const volume = document.getElementById("music-volume");
  const title = document.getElementById("track-title");
  const status = document.getElementById("track-status");
  const currentLabel = document.getElementById("music-current");
  const durationLabel = document.getElementById("music-duration");

  title.textContent = trackName;
  audio.volume = Number(volume.value || 0.7);

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  const updatePlayState = (playing) => {
    playButton.textContent = playing ? "Ⅱ" : "▶";
    playButton.setAttribute("aria-label", playing ? "إيقاف مؤقت" : "تشغيل الموسيقى");
    player.classList.toggle("is-playing", playing);
  };

  const play = async () => {
    try {
      await audio.play();
    } catch (error) {
      updatePlayState(false);
      status.textContent = "اضغط تشغيل علشان تسمع الأغنية ♡";
    }
  };

  if (!source) {
    status.textContent = "مفيش أغنية مضافة للصفحة دي لسه";
    playButton.disabled = true;
  } else {
    audio.src = source;
    if (shouldAutoplay) {
      status.textContent = "جاري تشغيل أغنيتك ♡";
      play();
    } else {
      status.textContent = "اختاري تشغيل الموسيقى ♡";
    }
  }

  playButton.addEventListener("click", () => {
    if (audio.paused) play();
    else audio.pause();
  });

  muteButton.addEventListener("click", () => {
    audio.muted = !audio.muted;
    muteButton.textContent = audio.muted ? "🔇" : "🔊";
    muteButton.setAttribute("aria-label", audio.muted ? "إلغاء كتم الصوت" : "كتم الصوت");
  });

  volume.addEventListener("input", () => {
    audio.volume = Number(volume.value);
    if (audio.volume > 0 && audio.muted) {
      audio.muted = false;
      muteButton.textContent = "🔊";
    }
  });

  audio.addEventListener("play", () => {
    updatePlayState(true);
    status.textContent = "الأغنية شغالة مخصوص ليك ♡";
  });
  audio.addEventListener("pause", () => {
    updatePlayState(false);
    if (!audio.ended) status.textContent = "الأغنية وقفت مؤقتًا ♡";
  });
  audio.addEventListener("ended", () => {
    updatePlayState(false);
    status.textContent = "خلصت الأغنية… شغّلها تاني ♡";
    progress.value = 0;
  });
  audio.addEventListener("loadedmetadata", () => {
    durationLabel.textContent = formatTime(audio.duration);
  });
  audio.addEventListener("timeupdate", () => {
    currentLabel.textContent = formatTime(audio.currentTime);
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      progress.value = (audio.currentTime / audio.duration) * 100;
    }
  });
  audio.addEventListener("error", () => {
    updatePlayState(false);
    status.textContent = `ضيفي ملف ${source} علشان الأغنية تشتغل`;
  });

  progress.addEventListener("input", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (Number(progress.value) / 100) * audio.duration;
    }
  });

  // Stop this page's soundtrack when navigating away, preventing overlap.
  window.addEventListener("pagehide", () => {
    audio.pause();
    audio.currentTime = 0;
  });
})();
