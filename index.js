const songs = ["Queen", "Redbone", "Sample", "Dhurandhar"];

let selected = 0;
let currentSong = null;
let isPaused = false;
let progress = 0;
let progressInterval = null;

process.stdin.setEncoding("utf-8");
process.stdin.setRawMode(true);
process.stdin.resume();

showSongs();

process.stdin.on("data", (input) => {
  if (input === "q") {
    stopSong();
    process.stdin.setRawMode(false);
    process.exit(0);
  }

  if (input[2] === "A") {
    if (selected > 0) selected--;
  } else if (input[2] === "B") {
    if (selected < songs.length - 1) selected++;
  } else if (input === "\r") {
    playSong();
  } else if (input === " ") {
    if (currentSong !== null) isPaused = !isPaused;
  }

  showSongs();
});

function showSongs() {
  console.clear();
  console.log("CLI MUSIC PLAYER\n");

  for (let i = 0; i < songs.length; i++) {
    console.log(i === selected ? `-> ${i + 1}: ${songs[i]}` : `   ${i + 1}: ${songs[i]}`);
  }

  if (currentSong !== null) {
    console.log(`\nPlaying: ${songs[currentSong]}`);
    console.log(isPaused ? "Status: PAUSED" : "Status: PLAYING");
    console.log(`Progress: ${progress}%`);
  }

  console.log("\nUp/Down Select | Enter Play | Space Pause/Resume | q Quit");
}

function playSong() {
  clearInterval(progressInterval);
  currentSong = selected;
  progress = 0;
  isPaused = false;

  progressInterval = setInterval(() => {
    if (!isPaused) {
      progress += 10;
      if (progress >= 100) {
        progress = 100;
        clearInterval(progressInterval);
        currentSong = null;
      }
    }
    showSongs();
  }, 1000);
}

function stopSong() {
  clearInterval(progressInterval);
  progressInterval = null;
  currentSong = null;
  progress = 0;
  isPaused = false;
}
