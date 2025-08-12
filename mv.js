/* script.js
   Handles car drive, letter drops, sounds, fade out, and replay-on-click.
*/
document.addEventListener("DOMContentLoaded", () => {
  const text = "zafilms.com";
  const lettersContainer = document.getElementById("letters");
  const car = document.getElementById("car");
  const engineSound = document.getElementById("engineSound");
  const popSound = document.getElementById("popSound");
  const logoAnimation = document.getElementById("logoAnimation");
  const yearSpan = document.getElementById("year");

  // Set copyright year
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  let isAnimating = false;
  const driveDuration = 4000;   // ms car drive time
  const letterDelay = 300;      // ms between letters
  const fadeOutDuration = 1000; // ms car fade out

  function resetCarAnimationState() {
    // Clear previous letters
    lettersContainer.innerHTML = "";
    // Reset car visuals
    car.style.animation = "none";
    car.style.opacity = "1";
    car.style.left = "-80px";
    // Stop sounds if playing
    try { engineSound.pause(); engineSound.currentTime = 0; } catch(e){}
    try { popSound.pause(); popSound.currentTime = 0; } catch(e){}
  }

  function playEngine() {
    // Browsers may block autoplay; starting on user gesture helps.
    try {
      engineSound.currentTime = 0;
      engineSound.play().catch(()=>{/* ignore autoplay block until user interacts */});
    } catch(e){}
  }

  function playPop() {
    try {
      popSound.currentTime = 0;
      popSound.play().catch(()=>{});
    } catch(e){}
  }

  function dropLetters() {
    [...text].forEach((ch, i) => {
      setTimeout(() => {
        const span = document.createElement("span");
        span.className = "letter";
        span.textContent = ch;
        lettersContainer.appendChild(span);
        playPop();
      }, i * letterDelay);
    });
  }

  function fadeCarAfterLetters() {
    // fade out after all letters dropped
    const totalLettersTime = text.length * letterDelay;
    setTimeout(() => {
      // apply fadeOut animation
      car.style.animation = `fadeOut ${fadeOutDuration}ms forwards`;
      // stop engine sound smoothly
      try {
        engineSound.pause();
      } catch(e){}
      // mark animation end after the fade
      setTimeout(() => { isAnimating = false; }, fadeOutDuration + 50);
    }, totalLettersTime + 120); // small extra delay
  }

  function startAnimation() {
    if (isAnimating) return; // prevent overlapping runs
    isAnimating = true;
    resetCarAnimationState();

    // Small timeout to ensure 'none' resets are applied before starting new animation
    requestAnimationFrame(() => {
      // start engine
      playEngine();

      // start car drive animation by setting inline animation
      // we animate 'left' from -80px to 92% of container width (roughly)
      car.style.animation = `drive ${driveDuration}ms linear forwards`;
      // Because a CSS @keyframes drive is defined, we can use it directly.
      // After car finishes driving, drop letters and fade car.
      setTimeout(() => {
        dropLetters();
        fadeCarAfterLetters();
      }, driveDuration);
    });
  }

  // Replay on click/tap anywhere in the animation container
  logoAnimation.addEventListener("click", () => {
    // to comply with autoplay policies, ensure first click triggers play if engine was blocked
    startAnimation();
  });

  // Run animation once on first page load (will play audio only if allowed; else user-click will replay)
  // We delay a tiny bit to let layout settle.
  setTimeout(() => startAnimation(), 350);
});
function showAboutSection() {
  const lines = document.querySelectorAll('.fade-line');
  lines.forEach((line, i) => {
    line.style.animationDelay = `${0.5 * i}s`;
    line.classList.add('visible');
  });
}

// Trigger after the car animation finishes (adjust delay if needed)
setTimeout(showAboutSection, 5000);

/*vid3*/
 
document.addEventListener("DOMContentLoaded", function () {
  const video = document.getElementById("flameKidVideo");

  // Play muted when video is visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        video.play();
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.5 }); // 50% of the video must be visible

  observer.observe(video);

  // Toggle sound & fullscreen on click
  video.addEventListener("click", () => {
    if (video.muted) {
      video.muted = false;
      video.requestFullscreen().catch(err => console.log(err));
    } else {
      video.muted = true;
      document.exitFullscreen().catch(err => console.log(err));
    }
  });
});

