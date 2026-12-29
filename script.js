// Select song list


let songs = [

    {
        songName: "Dil Lagana Mana Tha",
        artist: "Krish, Kishore Mondal",
        songPath: "songs/01 Dil Lagana Mana Tha.mp3",
        coverPath: "songs poster/01 Dil Lagana Mana Tha.png",
        duration: "0:00"
    },

    {
        songName: "Bulleya",
        artist: "Amit Mishra, Shilpa Rao",
        songPath: "songs/02 Bulleya.mp3",
        coverPath: "songs poster/02 Bulleya.png",
        duration: "0:00"
    },

    {
        songName: "Aankhon Se Batana",
        artist: "Dikshant",
        songPath: "songs/03 Aankhon Se Batana.mp3",
        coverPath: "songs poster/03 Aankhon Se Batana.png",
        duration: "0:00"
    },

    {
        songName: "Chaar Kadam",
        artist: "Shaan, Shreya Ghoshal",
        songPath: "songs/04 Chaar Kadam.mp3",
        coverPath: "songs poster/04 Chaar Kadam.png",
        duration: "0:00"
    },

    {
        songName: "Khat",
        artist: "Navjot Ahuja",
        songPath: "songs/05 Khat.mp3",
        coverPath: "songs poster/05 Khat.png",
        duration: "0:00"
    },

    {
        songName: "Love Is A Waste Of Time",
        artist: "Sonu Nigam, Shreya Ghoshal",
        songPath: "songs/06 Love Is A Waste.mp3",
        coverPath: "songs poster/06 Love Is A Waste.png",
        duration: "0:00"
    },

    {
        songName: "Vaaroon Forever",
        artist: "Romy, Shreya Ghoshal",
        songPath: "songs/07 Vaaroon Forever.mp3",
        coverPath: "songs poster/07 Vaaroon Forever.png",
        duration: "0:00"
    },

    {
        songName: "Kaise Hua",
        artist: "Vishal Mishra",
        songPath: "songs/08 Kaise Hua.mp3",
        coverPath: "songs poster/08 Kaise Hua.png",
        duration: "0:00"
    },

    {
        songName: "Bairan",
        artist: "Banjaare",
        songPath: "songs/09 Bairan.mp3",
        coverPath: "songs poster/09 Bairan.png",
        duration: "0:00"
    },

    {
        songName: "Barsaat",
        artist: "Armaan Malik",
        songPath: "songs/10 Barsaat.mp3",
        coverPath: "songs poster/10 Barsaat.png",
        duration: "0:00"
    },

    {
        songName: "Zaroor",
        artist: "Aparshakti Khurana, Savi Kahlon",
        songPath: "songs/11 Zaroor.mp3",
        coverPath: "songs poster/11 Zaroor.png",
        duration: "0:00"
    },

    {
        songName: "Alfaz",
        artist: "Hamza Malik",
        songPath: "songs/12 Alfaz.mp3",
        coverPath: "songs poster/12 Alfaz.jpeg",
        duration: "0:00"
    },

    {
        songName: "Gerua",
        artist: "Arijit Singh, Antara Mitra",
        songPath: "songs/13 Dilwale.mp3",
        coverPath: "songs poster/13 Dilwale.png",
        duration: "0:00"
    },

    {
        songName: "Ilahi",
        artist: "Arijit Singh",
        songPath: "songs/14 Ilahi.mp3",
        coverPath: "songs poster/14 llahi.png",
        duration: "0:00"
    },

    {
        songName: "Tera Hone Laga Hoon",
        artist: "Atif Aslam, Alisha Chinai",
        songPath: "songs/15 Tera Hone Laga Hoon.mp3",
        coverPath: "songs poster/15 Tera Hone Laga Hoon.png",
        duration: "0:00"
    },

    {
        songName: "Bulleya",
        artist: "Amit Mishra, Shilpa Rao",
        songPath: "songs/16 Bulleya.mp3",
        coverPath: "songs poster/16 Bulleya.png",
        duration: "0:00"
    },

    {
        songName: "Saiyyan",
        artist: "Kailash Kher",
        songPath: "songs/17 Saiyyan.mp3",
        coverPath: "songs poster/17 Saiyyan.jpeg",
        duration: "0:00"
    }

];
// Select song list
let songList = document.querySelector(".songList ul");

// Create audio object
let currentSong = new Audio();

currentSong.volume = 1;

// Select play button
let playButton = document.querySelector("#play");

// Function to play a song
function playMusic(song) {

    currentSong.pause();

    currentSong.src = song.songPath;

    currentSong.load();

    currentSong.play()
        .then(function() {
            console.log("Now playing:", song.songName);
        })
        .catch(function(error) {
            console.log("Playback error:", error);
        });

}

// Display all songs
songs.forEach(function(song) {

    let li = document.createElement("li");

    li.innerHTML = `
        <div class="info">
            <div>${song.songName}</div>
            <div>${song.artist}</div>
        </div>

        <div class="playnow">
            <span>Play Now</span>
        </div>
    `;

    li.addEventListener("click", function() {
        playMusic(song);
    });

    songList.appendChild(li);

});

// Play and pause button
playButton.addEventListener("click", function() {

    if (currentSong.paused) {

        currentSong.play()
            .catch(function(error) {
                console.log("Playback error:", error);
            });

    } else {

        currentSong.pause();

    }

});