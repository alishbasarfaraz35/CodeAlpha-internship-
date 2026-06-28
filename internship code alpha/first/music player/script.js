
const songs = [

{
title:"FRIENDSHIP",
artist:"Artist One",
src:"music/song1.mp3"
},

{
title:"DEWANGI",
artist:"Artist Two",
src:"music/song2.mp3"
},

{
title:"MERI ZINDGI HAI TOO",
artist:"Artist Three",
src:"music/song3.mp3"
}

];

const audio=document.getElementById("audio");

const playBtn=document.getElementById("play");
const prevBtn=document.getElementById("prev");
const nextBtn=document.getElementById("next");

const title=document.getElementById("title");
const artist=document.getElementById("artist");

const progress=document.getElementById("progress");
const current=document.getElementById("current");
const duration=document.getElementById("duration");

const volume=document.getElementById("volume");

let songIndex=0;

loadSong(songIndex);

function loadSong(index){

title.textContent=songs[index].title;

artist.textContent=songs[index].artist;

audio.src=songs[index].src;

}

function playSong(){

audio.play();

playBtn.innerHTML='<i class="fas fa-pause"></i>';

}

function pauseSong(){

audio.pause();

playBtn.innerHTML='<i class="fas fa-play"></i>';

}

playBtn.addEventListener("click",()=>{

if(audio.paused){

playSong();

}

else{

pauseSong();

}

});

nextBtn.addEventListener("click",()=>{

songIndex++;

if(songIndex>=songs.length){

songIndex=0;

}

loadSong(songIndex);

playSong();

});

prevBtn.addEventListener("click",()=>{

songIndex--;

if(songIndex<0){

songIndex=songs.length-1;

}

loadSong(songIndex);

playSong();

});

audio.addEventListener("timeupdate",()=>{

const percent=(audio.currentTime/audio.duration)*100;

progress.value=percent||0;

current.textContent=formatTime(audio.currentTime);

duration.textContent=formatTime(audio.duration);

});

progress.addEventListener("input",()=>{

audio.currentTime=(progress.value/100)*audio.duration;

});

volume.addEventListener("input",()=>{

audio.volume=volume.value;

});

audio.addEventListener("ended",()=>{

nextBtn.click();

});

function formatTime(time){

if(isNaN(time)) return "0:00";

const min=Math.floor(time/60);

const sec=Math.floor(time%60);

return min+":"+(sec<10?"0"+sec:sec);

}