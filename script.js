const adScreen = document.getElementById("adScreen");
const app = document.getElementById("app");
const skipBtn = document.getElementById("skipBtn");
const player = document.getElementById("videoPlayer");

// Auto skip after 5 seconds
setTimeout(showApp, 5000);

skipBtn.onclick = showApp;

function showApp() {
  adScreen.style.display = "none";
  app.classList.remove("hidden");
}

function playVideo(videoId) {
  player.src = `https://drive.google.com/file/d/${videoId}/preview`;
}