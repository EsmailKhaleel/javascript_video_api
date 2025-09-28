let myvideo = document.getElementById("myvideo");
const seekbar = document.querySelector("#seekbar");
const loadingSpinner = document.querySelector(".loading");
const timeDisplayModern = document.querySelector(".time-display-modern");
const errorMessage = document.querySelector(".error-message");
const progressBar = document.querySelector(".progress-bar");
const progressFill = document.querySelector(".progress-fill");
const playPauseBtn = document.querySelector(".play-pause");
const volumeBtn = document.querySelector(".volume-btn");
const volumeSlider = document.querySelector(".volume-slider");
const speedBtn = document.querySelector(".speed-btn");
const captionsBtn = document.querySelector(".captions-btn");
const fullscreenBtn = document.querySelector(".fullscreen-btn");

// to prevent default browser auto-display captions
for (let i = 0; i < myvideo.textTracks.length; i++) {
  myvideo.textTracks[i].mode = "hidden";
}

// Add loading indicator
myvideo.addEventListener("loadstart", () => {
  loadingSpinner.style.display = "block";
});

myvideo.addEventListener("canplay", () => {
  loadingSpinner.style.display = "none";
});

// Error handling
myvideo.addEventListener("error", () => {
  errorMessage.style.display = "block";
  errorMessage.textContent = "Error: Failed to load video";
  loadingSpinner.style.display = "none";
});
// Time update handling
myvideo.addEventListener("timeupdate", function () {
  const progress = (myvideo.currentTime / myvideo.duration) * 100;
  seekbar.value = progress;

  // Update progress bar fill
  progressFill.style.width = `${progress}%`;

  // Update handle position relative to progress-bar
  const progressHandle = progressBar.querySelector(".progress-handle");
  progressHandle.style.left = `calc(${progress}% - 6px)`; // 6px is half the handle's width

  // Update time display
  const currentTime = formatTime(myvideo.currentTime);
  const duration = formatTime(myvideo.duration);
  timeDisplayModern.textContent = `${currentTime} / ${duration}`;
});

// Keyboard controls
document.addEventListener("keydown", function (e) {
  switch (e.key) {
    case " ":
      e.preventDefault();
      playpausefun({ target: document.querySelector("input[type=button]") });
      break;
    case "ArrowRight":
      e.preventDefault();
      myvideo.currentTime += 10;
      break;
    case "ArrowLeft":
      e.preventDefault();
      myvideo.currentTime -= 10;
      break;
    case "ArrowUp":
      e.preventDefault();
      myvideo.volume = Math.min(1, myvideo.volume + 0.1);
      document.querySelector("input[type=range]").value = myvideo.volume;
      break;
    case "ArrowDown":
      e.preventDefault();
      myvideo.volume = Math.max(0, myvideo.volume - 0.1);
      document.querySelector("input[type=range]").value = myvideo.volume;
      break;
    case "f":
      e.preventDefault();
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        myvideo.requestFullscreen();
      }
      break;
  }
});

// controls event listeners
playPauseBtn.addEventListener("click", () => {
  if (myvideo.paused) {
    myvideo.play();
    playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
  } else {
    myvideo.pause();
    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
  }
});

myvideo.addEventListener("play", () => {
  playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
});

myvideo.addEventListener("pause", () => {
  playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
});

// Progress bar functionality
function getProgressFromEvent(e) {
  const rect = progressBar.getBoundingClientRect();
  const pos = (e.clientX - rect.left) / rect.width;
  return Math.max(0, Math.min(pos, 1));
}

progressBar.addEventListener("click", (e) => {
  const pos = getProgressFromEvent(e);
  myvideo.currentTime = pos * myvideo.duration;
});

let isDragging = false;
progressBar.addEventListener("mousedown", () => (isDragging = true));
document.addEventListener("mouseup", () => (isDragging = false));
document.addEventListener("mousemove", (e) => {
  if (isDragging) {
    const pos = getProgressFromEvent(e);
    myvideo.currentTime = pos * myvideo.duration;
  }
});
// Volume control
volumeBtn.addEventListener("click", () => {
  myvideo.muted = !myvideo.muted;
  updateVolumeIcon();
});

volumeSlider.addEventListener("input", (e) => {
  myvideo.volume = e.target.value;
  updateVolumeIcon();
});

function updateVolumeIcon() {
  const icon = volumeBtn.querySelector("i");
  if (myvideo.muted || myvideo.volume === 0) {
    icon.className = "fas fa-volume-mute";
  } else if (myvideo.volume < 0.5) {
    icon.className = "fas fa-volume-down";
  } else {
    icon.className = "fas fa-volume-up";
  }
} // Playback speed control
const speedMenu = document.querySelector('.speed-menu');
const speedOptions = document.querySelectorAll('.speed-option');
const sideSpeedOptions = document.querySelectorAll('.speed-options input[type="button"]');

// Function to update the active state of speed options
function updateSpeedState(selectedSpeed) {
    // Update overlay menu
    speedOptions.forEach(option => {
        const speed = option.dataset.speed;
        option.classList.toggle('active', speed === selectedSpeed.toString());
    });
    
    // Update side drawer buttons
    sideSpeedOptions.forEach(option => {
        const speed = option.dataset.speed;
        option.classList.toggle('active', speed === selectedSpeed.toString());
    });
    
    // Update the button title and icon
    speedBtn.setAttribute('title', `Playback Speed: ${selectedSpeed}×`);
    speedBtn.innerHTML = `<i class="fas fa-tachometer-alt"></i><span style="font-size: 0.8em; margin-left: 2px">${selectedSpeed}×</span>`;
}

// Initialize speed to default (1x)
updateSpeedState(1);
myvideo.playbackRate = 1;

// Handle speed option clicks from overlay menu
speedOptions.forEach(option => {
    option.addEventListener('click', () => {
        const selectedSpeed = parseFloat(option.dataset.speed);
        myvideo.playbackRate = selectedSpeed;
        updateSpeedState(selectedSpeed);
    });
});

// Handle speed option clicks from side drawer
sideSpeedOptions.forEach(option => {
    option.addEventListener('click', () => {
        const selectedSpeed = parseFloat(option.dataset.speed);
        myvideo.playbackRate = selectedSpeed;
        updateSpeedState(selectedSpeed);
    });
}); // Captions control
const captionsMenu = document.querySelector('.captions-menu');
const captionOptions = document.querySelectorAll('.caption-option');
const sideCaptionOptions = document.querySelectorAll('.caption-options input[type="button"]');

// Function to update the active state of caption options
function updateCaptionsState(selectedLang) {
    // Update overlay menu options
    captionOptions.forEach(option => {
        const lang = option.dataset.lang;
        option.classList.toggle('active', lang === selectedLang);
    });

    // Update side drawer buttons
    sideCaptionOptions.forEach(option => {
        const lang = option.dataset.lang;
        option.classList.toggle('active', lang === selectedLang);
    });

    // Update the caption button state
    if (selectedLang !== 'off') {
        captionsBtn.style.color = 'var(--primary-color)';
    } else {
        captionsBtn.style.color = 'white';
    }
}

// Function to handle caption selection
function handleCaptionSelection(selectedLang) {
    // Handle all text tracks
    for (let i = 0; i < myvideo.textTracks.length; i++) {
        const track = myvideo.textTracks[i];
        if (selectedLang === 'off') {
            track.mode = 'hidden';
        } else {
            track.mode = track.language === selectedLang ? 'showing' : 'hidden';
        }
    }
    updateCaptionsState(selectedLang);
}

// Initialize captions
updateCaptionsState('off');

// Handle caption option clicks from overlay menu
captionOptions.forEach(option => {
    option.addEventListener('click', () => {
        handleCaptionSelection(option.dataset.lang);
    });
});

// Handle caption option clicks from side drawer
sideCaptionOptions.forEach(option => {
    option.addEventListener('click', () => {
        handleCaptionSelection(option.dataset.lang);
    });
});


// Fullscreen control
fullscreenBtn.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    myvideo.requestFullscreen();
    fullscreenBtn.innerHTML = '<i class="fas fa-compress"></i>';
  } else {
    document.exitFullscreen();
    fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
  }
});
myvideo.volume = volumeSlider.value;
updateVolumeIcon();
// Function to update volume slider background
function updateVolumeSliderBackground(slider) {
  const value = slider.value;
  slider.style.background = `linear-gradient(to right, #01304f 0%, #01304f ${
    value * 100
  }%, rgba(255, 255, 255, 0.3) ${value * 100}%, rgba(255, 255, 255, 0.3) 100%)`;
}

// update volume slider background based on volume
volumeSlider.addEventListener("input", (e) => {
  myvideo.volume = e.target.value;
  document.querySelector('details input[type="range"]').value = e.target.value;
  updateVolumeSliderBackground(e.target);
  updateVolumeSliderBackground(
    document.querySelector('details input[type="range"]')
  );
  updateVolumeIcon();
});
volumeSlider.style.background = `linear-gradient(to right, #01304f 0%, #01304f ${
  myvideo.volume * 100
}%, rgba(255, 255, 255, 0.3) ${myvideo.volume * 100}%, rgba(255, 255, 255, 0.3) 100%)`;

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  seconds = Math.floor(seconds % 60);
  return `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
}

myvideo.addEventListener("click", () => {
    if (myvideo.paused) {
        myvideo.play();
    } else {
        myvideo.pause();
    }
});

function playpausefun(e) {
    if (myvideo.paused) {
        myvideo.play();
        if (e.target.tagName === 'INPUT') {
            e.target.value = "Pause";
        }
    } else {
        myvideo.pause();
        if (e.target.tagName === 'INPUT') {
            e.target.value = "Play";
        }
    }
}
function changemediasize(e) {
  switch (e.target.value) {
    case "small":
      myvideo.style.width = "300px";
      myvideo.style.height = "200px";
      break;
    case "medium":
      myvideo.style.width = "500px";
      myvideo.style.height = "400px";
      break;
    case "large":
      myvideo.style.width = "800px";
      myvideo.style.height = "600px";
      break;
    case "original":
      myvideo.style.width = "100%";
      myvideo.style.height = "100%";
      break;
    case "fullscreen":
      myvideo.requestFullscreen();
      break;
  }
}
function changevolume(e) {
  myvideo.volume = e.target.value;
  // Sync both volume sliders
  volumeSlider.value = e.target.value;
  document.querySelector('details input[type="range"]').value = e.target.value;
  // Update volume slider background
  updateVolumeSliderBackground(volumeSlider);
  updateVolumeSliderBackground(
    document.querySelector('details input[type="range"]')
  );
  updateVolumeIcon();
}
function mutefun() {
  myvideo.muted ^= true;
}
function loopfun() {
  myvideo.loop ^= true;
}
function changeseekbarfun(e) {
  myvideo.currentTime = (e.target.value * myvideo.duration) / 100;
}


