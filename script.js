const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const playMusicBtn = document.getElementById("playMusicBtn");
const messageBox = document.getElementById("messageBox");
let noClickCount = 0;

// Store original sizes
let originalNoFontSize = parseFloat(window.getComputedStyle(noBtn).fontSize);
let originalNoPadding = parseFloat(window.getComputedStyle(noBtn).padding);

// Background music setup
const bgMusic = new Audio("assets/kind.mp3");
bgMusic.loop = false;
bgMusic.volume = 0; // Keep at 0 initially
let musicStarted = false;

// Function to start music on first user interaction
function startMusic() {
  if (!musicStarted) {
    bgMusic.volume = 0; // Start with muted volume
    bgMusic.currentTime = 12; // Start at 12 seconds
    bgMusic.play().catch((err) => console.log("Audio play failed:", err));

    // Fade in music over 2 seconds
    const fadeInDuration = 2000; // 2 seconds
    const targetVolume = 0.5;
    const startTime = Date.now();

    const fadeInInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / fadeInDuration, 1);
      bgMusic.volume = targetVolume * progress;

      if (progress >= 1) {
        clearInterval(fadeInInterval);
      }
    }, 10);

    // Stop music at 45 seconds
    setTimeout(
      () => {
        bgMusic.pause();
      },
      (45 - 12) * 1000,
    );

    musicStarted = true;
    playMusicBtn.textContent = "u know u a one no kind babyyyy";
    playMusicBtn.disabled = true;

    // Show the image and content
    document.querySelector(".valentine-image").classList.add("show");
    document.querySelector(".content").classList.add("show");
  }
}

// Add play music button listener
playMusicBtn.addEventListener("click", startMusic);

const messages = ["Woah woah", "Wait really 😢", "ILL GET YOU TOROTEA"];

yesBtn.addEventListener("click", () => {
  // Stop background music
  bgMusic.pause();

  // Play woo sound
  const wooSound = new Audio("assets/woo.mp3");
  wooSound.play();

  document.body.style.background = "white";
  document.body.style.overflow = "hidden";
  document.body.style.margin = "0";
  document.body.style.padding = "0";
  document.body.style.height = "100vh";
  document.body.style.display = "flex";
  document.body.style.alignItems = "center";
  document.body.style.justifyContent = "center";
  document.querySelector(".container").innerHTML = `
        <div style="text-align: center; display: flex; align-items: center; justify-content: center; gap: 40px;">
            <div style="display: flex; flex-direction: column; gap: 20px; flex: 0 0 auto;">
                <img src="assets/bed.jpg" style="width: 180px; height: 180px; object-fit: cover; border-radius: 10px; opacity: 0.9;">
                <img src="assets/hike.jpeg" style="width: 180px; height: 180px; object-fit: cover; border-radius: 10px; opacity: 0.9;">
                <img src="assets/kbbq.webp" style="width: 180px; height: 180px; object-fit: cover; border-radius: 10px; opacity: 0.9;">
            </div>
            <div style="text-align: center;">
                <h1 style="font-size: 3em; color: #ff1744; margin-bottom: 20px;">Yesss I love you! 💕</h1>
                <p style="font-size: 1.5em; color: #333; margin-top: 40px; font-weight: bold;">See you soon my love!</p>
                <button id="reactionBtn" class="btn btn-play" style="margin-top: 30px;">my reaction to u saying yes</button>
            </div>
            <div style="display: flex; flex-direction: column; gap: 20px; flex: 0 0 auto;">
                <img src="assets/matcha.webp" style="width: 180px; height: 180px; object-fit: cover; border-radius: 10px; opacity: 0.9;">
                <img src="assets/shop.webp" style="width: 180px; height: 180px; object-fit: cover; border-radius: 10px; opacity: 0.9;">
                <img src="assets/tacobell.jpg" style="width: 180px; height: 180px; object-fit: cover; border-radius: 10px; opacity: 0.9;">
            </div>
        </div>
    `;

  // Trigger confetti
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
  });

  // More confetti bursts
  setTimeout(() => {
    confetti({
      particleCount: 50,
      spread: 120,
      origin: { y: 0.5 },
    });
  }, 200);

  // Add reaction video button listener
  setTimeout(() => {
    const reactionBtn = document.getElementById("reactionBtn");
    if (reactionBtn) {
      reactionBtn.addEventListener("click", () => {
        // Create video overlay
        const overlay = document.createElement("div");
        overlay.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.9);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                    cursor: pointer;
                `;

        const video = document.createElement("video");
        video.src = "assets/last.MOV";
        video.style.cssText = `
                    max-width: 90vw;
                    max-height: 90vh;
                    border-radius: 10px;
                `;
        video.controls = true;
        video.autoplay = true;

        overlay.appendChild(video);
        document.body.appendChild(overlay);

        // Close on click outside video
        overlay.addEventListener("click", (e) => {
          if (e.target === overlay) {
            overlay.remove();
          }
        });
      });
    }
  }, 100);
});

noBtn.addEventListener("click", () => {
  if (noClickCount >= 3) return;

  // Play sound only on first click
  if (noClickCount === 0) {
    const audio = new Audio("assets/ooh.mp3");
    audio.play();
  }

  // Show message
  messageBox.textContent = messages[noClickCount];

  noClickCount++;

  // Shrink the No button proportionally
  const scale = Math.pow(0.6, noClickCount);
  noBtn.style.fontSize = originalNoFontSize * scale + "px";
  noBtn.style.padding =
    originalNoPadding * scale + "px " + originalNoPadding * scale * 2 + "px";
  noBtn.style.minWidth = 120 * scale + "px";

  // Grow the Yes button more
  const yesScale = Math.pow(1.6, noClickCount);
  yesBtn.style.fontSize =
    (parseFloat(window.getComputedStyle(yesBtn).fontSize) /
      Math.pow(1.6, noClickCount - 1)) *
      yesScale +
    "px";
  const yesPadding = parseFloat(window.getComputedStyle(yesBtn).padding);
  yesBtn.style.padding = yesPadding * 1.3 + "px " + yesPadding * 1.3 * 2 + "px";

  // Disappear on 3rd click
  if (noClickCount >= 3) {
    noBtn.style.opacity = "0";
    noBtn.style.pointerEvents = "none";
    messageBox.textContent = "Well now you have no choice i fear";
  }
});
