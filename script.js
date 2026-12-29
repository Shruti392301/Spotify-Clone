// =====================================================
// Spotify Clone - script.js
// Works with the existing index.html and css files
// =====================================================

// [title, artist, mp3 file name, poster file name]
const songs = [
    ["Dil Lagana Mana Tha", "Krish, Kishore Mondal", "01 Dil Lagana Mana Tha", "01 Dil Lagana Mana Tha.png"],
    ["Bulleya", "Amit Mishra, Shilpa Rao", "02 Bulleya", "02 Bulleya.png"],
    ["Aankhon Se Batana", "Dikshant", "03 Aankhon Se Batana", "03 Aankhon Se Batana.png"],
    ["Chaar Kadam", "Shaan, Shreya Ghoshal", "04 Chaar Kadam", "04 Chaar Kadam.png"],
    ["Khat", "Navjot Ahuja", "05 Khat", "05 Khat.png"],
    ["Love Is A Waste Of Time", "Sonu Nigam, Shreya Ghoshal", "06 Love Is A Waste", "06 Love Is A Waste.png"],
    ["Vaaroon Forever", "Romy, Shreya Ghoshal", "07 Vaaroon Forever", "07 Vaaroon Forever.png"],
    ["Kaise Hua", "Vishal Mishra", "08 Kaise Hua", "08 Kaise Hua.png"],
    ["Bairan", "Banjaare", "09 Bairan", "09 Bairan.png"],
    ["Barsaat", "Armaan Malik", "10 Barsaat", "10 Barsaat.png"],
    ["Zaroor", "Aparshakti Khurana, Savi Kahlon", "11 Zaroor", "11 Zaroor.png"],
    ["Alfaz", "Hamza Malik", "12 Alfaz", "12 Alfaz.jpeg"],
    ["Gerua", "Arijit Singh, Antara Mitra", "13 Dilwale", "13 Dilwale.png"],
    ["Ilahi", "Arijit Singh", "14 Ilahi", "14 llahi.png"],
    ["Tera Hone Laga Hoon", "Atif Aslam, Alisha Chinai", "15 Tera Hone Laga Hoon", "15 Tera Hone Laga Hoon.png"],
    ["Bulleya", "Amit Mishra, Shilpa Rao", "16 Bulleya", "16 Bulleya.png"],
    ["Saiyyan", "Kailash Kher", "17 Saiyyan", "17 Saiyyan.jpeg"]
].map(([songName, artist, file, poster]) => ({
    songName,
    artist,
    songPath: `songs/${file}.mp3`,
    coverPath: `songs poster/${poster}`
}));

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const songList = $(".songList ul");
const playButton = $("#play");
const previousButton = $("#previous");
const nextButton = $("#next");
const songInfo = $(".songinfo");
const songTime = $(".songtime");
const songDuration = $(".songduration");
const seekbar = $(".seekbar");
const circle = $(".circle");
const volumeSlider = $(".range input");
const volumeIcon = $(".player-right img");

const currentSong = new Audio();
currentSong.preload = "metadata";
let currentIndex = 0;

const style = document.createElement("style");
style.textContent = `
    .songList ul li.playing { background: #282828; border-color: #1db954; }
    .songList ul li.playing .info div:first-child,
    .card.playing h3,
    .quick-card.playing span { color: #1db954; }
    .seekbar { touch-action: none; }
    .seekbar::before { content: ""; position: absolute; inset: -8px 0; }
    .search-box { flex: 1; min-width: 0; max-width: 320px; margin: 0 12px; padding: 10px 16px;
        border: none; border-radius: 20px; background: #2a2a2a; color: #fff; }
    .close-menu { display: none; }
    @media (max-width: 700px) {
        .left.open { display: flex; position: fixed; top: 0; bottom: 125px; left: 0;
            width: 85%; max-width: 320px; min-width: 0; background: #000; padding: 8px; z-index: 30; }
        .left.open .close-menu { display: block; position: absolute; top: 20px; right: 20px;
            width: 24px; cursor: pointer; filter: invert(1); }
    }
`;
document.head.appendChild(style);

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const secs = String(Math.floor(seconds % 60)).padStart(2, "0");
    return `${minutes}:${secs}`;
}

function setProgress(fraction) {
    const percent = fraction * 100;
    circle.style.left = `${percent}%`;
    seekbar.style.background = `linear-gradient(to right, #1db954 ${percent}%, #555 ${percent}%)`;
}

// Show a song in the player without necessarily playing it
function loadSong(index) {
    currentIndex = (index + songs.length) % songs.length; // wraps around at both ends
    const song = songs[currentIndex];

    currentSong.src = song.songPath;
    songInfo.textContent = `${song.songName} - ${song.artist}`;
    songTime.textContent = "0:00";
    songDuration.textContent = "0:00";
    setProgress(0);
    highlightCurrent();
}

function resumeSong() {
    currentSong.play().catch((error) => {
        // AbortError only means another song was clicked quickly
        if (error.name !== "AbortError") console.log("Playback error:", error);
    });
}

function playMusic(index) {
    loadSong(index);
    resumeSong();
}

function togglePlay() {
    currentSong.paused ? resumeSong() : currentSong.pause();
}

function highlightCurrent() {
    const cover = songs[currentIndex].coverPath;

    $$(".songList li").forEach((li, i) => li.classList.toggle("playing", i === currentIndex));
    $$(".card, .quick-card").forEach((card) => {
        card.classList.toggle("playing", card.querySelector("img").getAttribute("src") === cover);
    });
}

playButton.addEventListener("click", togglePlay);
previousButton.addEventListener("click", () => playMusic(currentIndex - 1));
nextButton.addEventListener("click", () => playMusic(currentIndex + 1));

currentSong.addEventListener("play", () => {
    playButton.src = "img/pause.svg";
    playButton.alt = "Pause";
});

currentSong.addEventListener("pause", () => {
    playButton.src = "img/play.svg";
    playButton.alt = "Play";
});

currentSong.addEventListener("loadedmetadata", () => {
    songDuration.textContent = formatTime(currentSong.duration);
});

currentSong.addEventListener("timeupdate", () => {
    songTime.textContent = formatTime(currentSong.currentTime);
    setProgress(currentSong.duration ? currentSong.currentTime / currentSong.duration : 0);
});

// Autoplay the next song
currentSong.addEventListener("ended", () => playMusic(currentIndex + 1));

currentSong.addEventListener("error", () => {
    songInfo.textContent = `Could not load "${songs[currentIndex].songName}"`;
});

function seek(event) {
    if (!currentSong.duration) return;
    const box = seekbar.getBoundingClientRect();
    const fraction = Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1);
    currentSong.currentTime = fraction * currentSong.duration;
    setProgress(fraction);
}

seekbar.addEventListener("pointerdown", (event) => {
    seekbar.setPointerCapture(event.pointerId);
    seek(event);
});

seekbar.addEventListener("pointermove", (event) => {
    if (seekbar.hasPointerCapture(event.pointerId)) seek(event);
});

function updateVolumeIcon() {
    const silent = currentSong.muted || currentSong.volume === 0;
    volumeIcon.src = silent ? "img/mute.svg" : "img/volume.svg";
}

volumeSlider.value = 1;
volumeSlider.addEventListener("input", () => {
    currentSong.volume = Number(volumeSlider.value);
    currentSong.muted = false;
});

volumeIcon.style.cursor = "pointer";
volumeIcon.addEventListener("click", () => {
    if (currentSong.volume === 0) {
        currentSong.volume = 0.5;
        currentSong.muted = false;
    } else {
        currentSong.muted = !currentSong.muted;
    }
});

currentSong.addEventListener("volumechange", () => {
    volumeSlider.value = currentSong.muted ? 0 : currentSong.volume;
    updateVolumeIcon();
});

function addToSongList(song, index) {
    const li = document.createElement("li");
    li.innerHTML = `
        <div class="info"><div></div><div></div></div>
        <div class="playnow"><span>Play Now</span></div>
    `;
    const [title, artist] = li.querySelectorAll(".info div");
    title.textContent = song.songName;   // textContent keeps file names safe
    artist.textContent = song.artist;
    li.addEventListener("click", () => playMusic(index));
    songList.appendChild(li);
}

songs.forEach(addToSongList);

// Cards are matched to songs by their poster image
$$(".card, .quick-card").forEach((card) => {
    const cover = card.querySelector("img").getAttribute("src");
    const index = songs.findIndex((song) => song.coverPath === cover);
    if (index !== -1) card.addEventListener("click", () => playMusic(index));
});

// Added songs stay only until the page is refreshed
const filePicker = document.createElement("input");
filePicker.type = "file";
filePicker.accept = "audio/*";
filePicker.multiple = true;

filePicker.addEventListener("change", () => {
    [...filePicker.files].forEach((file) => {
        const song = {
            songName: file.name.replace(/\.[^.]+$/, ""),
            artist: "My upload",
            songPath: URL.createObjectURL(file),
            coverPath: ""
        };
        songs.push(song);
        addToSongList(song, songs.length - 1);
    });
    filePicker.value = "";
});

$(".add-playlist").addEventListener("click", () => filePicker.click());
$(".library-box button").addEventListener("click", () => filePicker.click());

const [homeItem, searchItem] = $$(".home ul li");

const searchBox = document.createElement("input");
searchBox.type = "search";
searchBox.className = "search-box";
searchBox.placeholder = "What do you want to play?";
searchBox.hidden = true;
$(".header").insertBefore(searchBox, $(".buttons"));

function filterSongs(text) {
    const query = text.trim().toLowerCase();
    const matches = (element) => element.textContent.toLowerCase().includes(query);

    $$(".card, .quick-card, .songList li").forEach((item) => {
        item.style.display = matches(item) ? "" : "none";
    });
}

searchBox.addEventListener("input", () => filterSongs(searchBox.value));

searchItem.addEventListener("click", () => {
    closeMenu();
    searchBox.hidden = false;
    searchBox.focus();
});

homeItem.addEventListener("click", () => {
    closeMenu();
    searchBox.value = "";
    searchBox.hidden = true;
    filterSongs("");
    $(".right").scrollTo({ top: 0, behavior: "smooth" });
});

const sidebar = $(".left");
const closeButton = document.createElement("img");
closeButton.src = "img/close.svg";
closeButton.alt = "Close menu";
closeButton.className = "close-menu";
sidebar.appendChild(closeButton);

function closeMenu() {
    sidebar.classList.remove("open");
}

$(".hamburger").addEventListener("click", () => sidebar.classList.add("open"));
closeButton.addEventListener("click", closeMenu);

const [backButton, forwardButton] = $$(".nav-arrow");
backButton.addEventListener("click", () => history.back());
forwardButton.addEventListener("click", () => history.forward());

// "Music" hides the quick access section, "All" shows everything
const filterButtons = $$(".filter-buttons button");
filterButtons.forEach((button, i) => {
    button.addEventListener("click", () => {
        filterButtons.forEach((other) => other.classList.toggle("active", other === button));
        $(".quick-access").closest(".music-section").querySelector("h1").hidden = i === 1;
        $(".quick-access").style.display = i === 1 ? "none" : "";
    });
});

$$(".section-header a").forEach((link) => {
    link.addEventListener("click", (event) => event.preventDefault());
});

const hour = new Date().getHours();
$(".music-section h1").textContent =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

// Space: play/pause, Left/Right: skip 5 seconds
document.addEventListener("keydown", (event) => {
    if (event.target.closest("input, button, a")) return;

    if (event.code === "Space") {
        event.preventDefault();
        togglePlay();
    } else if (event.code === "ArrowRight") {
        currentSong.currentTime += 5;
    } else if (event.code === "ArrowLeft") {
        currentSong.currentTime -= 5;
    }
});

// Load the first song so the play button works immediately
loadSong(0);
