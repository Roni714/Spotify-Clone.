console.log("Welcome to Clone Spotify");

// Initial values
let songIndex = 0;
let audioElement = new Audio("songs/1.mp3");

let masterPlay = document.getElementById("masterPlay");
let gif = document.getElementById("gif");
let nowPlayingImg = document.getElementById("nowPlayingImg");
let masterSongName = document.getElementById("masterSongName");
let progressBar = document.getElementById("ProgressBar");

// CARD ELEMENTS
let card = document.getElementById("musicCard");
let cardImg = document.getElementById("cardImg");
let cardTitle = document.getElementById("cardTitle");
let cardSubtitle = document.getElementById("cardSubtitle");
let cardGlow = document.getElementById("cardGlow");

// SONG ITEMS
let songItems = Array.from(document.getElementsByClassName("songItem"));
let songItemPlay = Array.from(document.getElementsByClassName("songItemPlay"));

// VIBRATION INTENSITY
let vibeStrength = 0;

// BACKGROUND CHANGE INTERVAL
let bgInterval = null;

function randomColor() {
  return `hsl(${Math.floor(Math.random() * 360)}, 70%, 55%)`;
}

function changeBackgroundRandomly() {
  const c1 = randomColor();
  const c2 = randomColor();

  document.body.style.background = `
    radial-gradient(circle at top,
      ${c1},
      ${c2}
    )
  `;
}

// SONGS
let songs = [
    { songName: "NO BATIDÃO - ZXKAI,slxughter", filePath: "songs/1.mp3", coverPath: "covers/1.jpg" },
    { songName: "FUNK SIGILO - h6itam", filePath: "songs/2.mp3", coverPath: "covers/2.jpg" },
    { songName: "Glory - Ogryzek", filePath: "songs/3.mp3", coverPath: "covers/3.jpg" },
    { songName: "envy - slxughter", filePath: "songs/4.mp3", coverPath: "covers/4.jpg" },
    { songName: "SHOWTIME - SHADXWRXGE", filePath: "songs/5.mp3", coverPath: "covers/5.webp" },
    { songName: "BALANÇA - ARXF,Sayfalse", filePath: "songs/6.mp3", coverPath: "covers/6.jpg" },
    { songName: "Dia De Fiesta (Slowed)", filePath: "songs/7.mp3", coverPath: "covers/7.jpg" },
    { songName: "EL CONTROL - M4GN", filePath: "songs/8.mp3", coverPath: "covers/8.jpg" },
    { songName: "FESTA ANUAL", filePath: "songs/9.mp3", coverPath: "covers/9.jpg" },
    { songName: "MONTAGEM XONADA", filePath: "songs/10.mp3", coverPath: "covers/10.jpg" }
];

// Update Song List UI
songItems.forEach((element, i) => {
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});

// Reset play icons
function makeAllPlays() {
    songItemPlay.forEach(el => {
        el.classList.remove("fa-pause");
        el.classList.add("fa-play");
    });
}

// CARD UPDATE FUNCTION
function updateCard() {
    cardImg.src = songs[songIndex].coverPath;
    cardTitle.innerText = songs[songIndex].songName;
    cardSubtitle.innerText = "Now Playing";

    // 3D tilt pulse
    card.style.transform = "rotateY(12deg)";
    setTimeout(() => {
        card.style.transform = "rotateY(0deg)";
    }, 400);
}

// CARD VIBRATION LOOP
function animateCardVibe() {
    if (audioElement.paused) {
        card.style.transform = "translateX(0) translateY(0)";
        cardGlow.style.opacity = 0;
        return;
    }

    let shakeX = (Math.random() - 0.5) * vibeStrength;
    let shakeY = (Math.random() - 0.5) * vibeStrength;

    card.style.transform = `translateX(${shakeX}px) translateY(${shakeY}px)`;

    // neon glow pulse
    cardGlow.style.opacity = Math.random();

    requestAnimationFrame(animateCardVibe);
}

function boostGlow() {
    cardGlow.style.animationDuration = "3s"; // faster glow
    setTimeout(() => {
        cardGlow.style.animationDuration = "6s"; // normal speed
    }, 1500);
}


// Update bottom player + card
function updateNowPlaying() {
    nowPlayingImg.src = songs[songIndex].coverPath;
    masterSongName.innerText = songs[songIndex].songName;

    updateCard();
    vibeStrength = 5;          // 🟢 Vibrate when playing
    animateCardVibe();         // Start vibration
    boostGlow();
}

// Master Play Button
masterPlay.addEventListener("click", () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();

        masterPlay.classList.remove("fa-play-circle");
        masterPlay.classList.add("fa-pause-circle");
        gif.style.opacity = 1;

        updateNowPlaying();
    } else {
        audioElement.pause();

        masterPlay.classList.remove("fa-pause-circle");
        masterPlay.classList.add("fa-play-circle");
        gif.style.opacity = 0;

        vibeStrength = 0; // STOP VIBRATION
    }
});

// Song Item Play Buttons
songItemPlay.forEach((element) => {
    element.addEventListener("click", (e) => {
        makeAllPlays();
        songIndex = parseInt(e.target.id);

        e.target.classList.remove("fa-play");
        e.target.classList.add("fa-pause");

        audioElement.src = songs[songIndex].filePath;
        audioElement.currentTime = 0;
        audioElement.play();

        masterPlay.classList.remove("fa-play-circle");
        masterPlay.classList.add("fa-pause-circle");
        gif.style.opacity = 1;

        updateNowPlaying();
    });
});

// Progress bar updates
audioElement.addEventListener("timeupdate", () => {
    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    progressBar.value = progress;
});

progressBar.addEventListener("change", () => {
    audioElement.currentTime = progressBar.value * audioElement.duration / 100;
});

// Next song
document.getElementById("next").addEventListener("click", () => {
    songIndex = (songIndex + 1) % songs.length;
    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove("fa-play-circle");
    masterPlay.classList.add("fa-pause-circle");

    updateNowPlaying();
});

// Previous song
document.getElementById("previous").addEventListener("click", () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove("fa-play-circle");
    masterPlay.classList.add("fa-pause-circle");

    updateNowPlaying();
});

// Auto Next
audioElement.addEventListener("ended", () => {
    songIndex = (songIndex + 1) % songs.length;
    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove("fa-play-circle");
    masterPlay.classList.add("fa-pause-circle");

    updateNowPlaying();
});

// Shuffle Button
document.getElementById("shuffle").addEventListener("click", () => {
    songIndex = Math.floor(Math.random() * songs.length);
    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove("fa-play-circle");
    masterPlay.classList.add("fa-pause-circle");

    updateNowPlaying();
});

document.querySelectorAll('.songItem').forEach(x => x.classList.remove('active'));
songItems[songIndex].classList.add('active');
audioElement.addEventListener("ended", () => {
    document.querySelectorAll('.songItem').forEach(x => x.classList.remove('active'));
    songItems[songIndex].classList.add('active');
});

audioElement.addEventListener("play", () => {
    document.querySelectorAll('.songItem').forEach(x => x.classList.remove('active'));
    songItems[songIndex].classList.add('active');
});

audioElement.addEventListener("play", () => {
  if (bgInterval) clearInterval(bgInterval);

  bgInterval = setInterval(() => {
    changeBackgroundRandomly();
  }, 3000); // every 3 seconds (smooth)
});

audioElement.addEventListener("pause", () => {
  clearInterval(bgInterval);
});

audioElement.addEventListener("ended", () => {
  clearInterval(bgInterval);
});

audioElement.addEventListener("timeupdate", () => {
  if (Math.floor(audioElement.currentTime) % 10 === 0) {
    changeBackgroundRandomly();
  }
});

