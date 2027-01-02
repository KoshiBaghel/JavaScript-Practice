let audio = document.getElementById("audio_player");
let previousBtn = document.querySelector(".pre_btn");
let playBtn = document.querySelector(".play_btn");
let nextBtn = document.querySelector(".next_btn");
let songCards = document.querySelectorAll(".song_card");

let songs = [
    "Assets/song1.mp3",
    "Assets/song2.mp3",
    "Assets/song3.mp3",
    "Assets/song4.mp3",
    "Assets/song5.mp3",
    "Assets/song6.mp3",
    "Assets/song7.mp3",
    "Assets/song8.mp3"
];
let currentSongIndex = 0;

function nextSong(){
    currentSongIndex++;
    if(currentSongIndex >= songs.length){
        currentSongIndex = 0;
    }
    audio.src = songs[currentSongIndex];
    audio.play();
}

playBtn.addEventListener("click", function(){
    if(audio.paused){
        playBtn.innerHTML = "⏸";
        audio.play();
    }else{
        playBtn.innerHTML = "▶";
        audio.pause();
    }
});
previousBtn.addEventListener("click", function(){
    currentSongIndex--;
    if(currentSongIndex < 0){
        currentSongIndex = songs.length - 1;
    }
    audio.src = songs[currentSongIndex];
    audio.play();
});
nextBtn.addEventListener("click", nextSong);
audio.addEventListener("ended", function(){
    nextSong();
});
songCards.forEach(function(card, index){
    card.addEventListener("click", function(){
        audio.src = songs[index];
        audio.play();
        playBtn.innerHTML = "⏸";

        let songName = card.querySelector("h3").innerText;
        let artistName = card.querySelector("p").innerText;
        document.querySelector(".music_player .song_name").innerText = songName;
        document.querySelector(".music_player .artist_name").innerText = artistName;
    });
});

