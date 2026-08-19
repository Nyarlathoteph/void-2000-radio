// Put your live audio stream URL between the quotes below.
// Example: https://your-stream.example.com/live.mp3
const STREAM_URL = "";

const radio = document.getElementById("radio");
const play = document.getElementById("play");
const trackName = document.getElementById("trackName");
const clock = document.getElementById("clock");

let seconds = 0;
let timer;

play.addEventListener("click", async () => {
  if (!STREAM_URL) {
    trackName.textContent = "ADD YOUR STREAM URL IN script.js";
    return;
  }
  if (radio.paused) {
    radio.src = STREAM_URL;
    try {
      await radio.play();
      play.textContent = "Ⅱ";
      trackName.textContent = "VOID/2000 — LIVE";
      timer = setInterval(() => {
        seconds++;
        clock.textContent =
          String(Math.floor(seconds / 60)).padStart(2,"0") + ":" +
          String(seconds % 60).padStart(2,"0");
      },1000);
    } catch(e) {
      trackName.textContent = "STREAM ERROR";
    }
  } else {
    radio.pause();
    play.textContent = "▶";
    clearInterval(timer);
  }
});
