console.log("Welcome to Spotify");

// Initialize the varibles
let songIndex = 0;
let audioElement = new Audio("songs/0.mp3");

let masterPlay = document.getElementById("masterPlay");

let myProgressBar = document.getElementById("MyProgressBar");
let gif = document.getElementById("gif");

let masterSongName = document.getElementById("masterSongName");

let songItem = Array.from(document.getElementsByClassName("songItem"));

let songs = [
  {
    songName: "Alakh Niranjan",
    filePath: "songs/0.mp3",
    coverPath: "covers/rose.jpg",
  },
  {
    songName: "Pasoori",
    filePath: "songs/1.mp3",
    coverPath: "covers/Pasoori.jpg",
  },
  {
    songName: "E Sawanwa",
    filePath: "songs/2.mp3",
    coverPath: "covers/rose.jpg",
  },
  {
    songName: "Chala Jata",
    filePath: "songs/3.mp3",
    coverPath: "covers/rose.jpg",
  },
  {
    songName: "Kala Chashma",
    filePath: "songs/4.mp3",
    coverPath: "covers/rose.jpg",
  },
  {
    songName: "Kishore",
    filePath: "songs/5.mp3",
    coverPath: "covers/rose.jpg",
  },
  {
    songName: "Mere Mehaboob",
    filePath: "songs/6.mp3",
    coverPath: "covers/rose.jpg",
  },
  {
    songName: "Mere Sapano ki Rani",
    filePath: "songs/7.mp3",
    coverPath: "covers/kell.jpg",
  },
  {
    songName: "Sanam Teri Kasam",
    filePath: "songs/8.mp3",
    coverPath: "covers/bird.jpg",
  },
  {
    songName: "Yaar 75",
    filePath: "songs/9.mp3",
    coverPath: "covers/rose.jpg",
  },
  {
    songName: "Hold You",
    filePath: "songs/10.mp3",
    coverPath: "covers/bird.jpg",
  },
  {
    songName: "Chances",
    filePath: "songs/11.mp3",
    coverPath: "covers/kell.jpg",
  },
  {
    songName: "Happiness In My Soul",
    filePath: "songs/12.mp3",
    coverPath: "covers/rose.jpg",
  },
  {
    songName: "Angel of the Flame",
    filePath: "songs/13.mp3",
    coverPath: "covers/kell.jpg",
  },
  {
    songName: "Sunlignt",
    filePath: "songs/14.mp3",
    coverPath: "covers/bird.jpg",
  },
  {
    songName: "Take It Easy",
    filePath: "songs/15.mp3",
    coverPath: "covers/background.jpeg",
  },
  {
    songName: "Follow the Sun",
    filePath: "songs/16.mp3",
    coverPath: "covers/bird.jpg",
  },
  {
    songName: "Mountain",
    filePath: "songs/17.mp3",
    coverPath: "covers/kell.jpg",
  },
  {
    songName: "Wedding Waltz",
    filePath: "songs/18.mp3",
    coverPath: "covers/bird.jpg",
  },
  {
    songName: "Latin Sunset",
    filePath: "songs/19.mp3",
    coverPath: "covers/kell.jpg",
  },
  {
    songName: "Power of Nature",
    filePath: "songs/20.mp3",
    coverPath: "covers/rose.jpg",
  },
  {
    songName: "Enlivening",
    filePath: "songs/21.mp3",
    coverPath: "covers/rose.jpg",
  },
];
songItem.forEach((element, i) => {
  element.querySelector("img").src = songs[i].coverPath;
  element.querySelector(".songName").innerText = songs[i].songName;
});
window.FontAwesomeConfig = { autoReplaceSvg: "nest" };
// audioElement.play()

// Handle play/pause click
masterPlay.addEventListener("click", () => {
  if (audioElement.paused || audioElement.currentTime <= 0) {
    audioElement.play();
    masterPlay.classList.remove("fa-play-circle");
    masterPlay.classList.add("fa-pause-circle");
    gif.style.opacity = 1;
  } else {
    audioElement.pause();
    masterPlay.classList.remove("fa-pause-circle");
    masterPlay.classList.add("fa-play-circle");
    gif.style.opacity = 0;
  }
});

// Listen to Events
audioElement.addEventListener("timeupdate", () => {
  // Update Seekbar
  progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
  myProgressBar.value = progress;
});

myProgressBar.addEventListener("change", () => {
  audioElement.currentTime =
    (myProgressBar.value * audioElement.duration) / 100;
});

const makeAllPlays = () => {
  Array.from(document.getElementsByClassName("songItemPlay")).forEach(
    (element) => {
      element.classList.remove("fa-pause-circle");
      element.classList.add("fa-play-circle");
    },
  );
};

Array.from(document.getElementsByClassName("songItemPlay")).forEach(
  (element) => {
    element.addEventListener("click", (e) => {
      makeAllPlays();
      songIndex = parseInt(e.currentTarget.id);
      e.currentTarget.classList.remove("fa-play-circle");
      e.currentTarget.classList.add("fa-pause-circle");
      audioElement.src = songs[songIndex].filePath;
      masterSongName.innerText = songs[songIndex].songName;
      audioElement.currentTime = 0;
      audioElement.play();
      gif.style.opacity = 1;
      masterPlay.classList.remove("fa-play-circle");
      masterPlay.classList.add("fa-pause-circle");
    });
  },
);

document.getElementById("next").addEventListener("click", () => {
  if (songIndex >= songs.length - 1) {
    songIndex = 0;
  } else {
    songIndex += 1;
  }
  audioElement.src = songs[songIndex].filePath;
  masterSongName.innerText = songs[songIndex].songName;
  audioElement.currentTime = 0;
  audioElement.play();
  masterPlay.classList.remove("fa-play-circle");
  masterPlay.classList.add("fa-pause-circle");
});

document.getElementById("previous").addEventListener("click", () => {
  if (songIndex <= 0) {
    songIndex = 0;
  } else {
    songIndex -= 1;
  }
  audioElement.src = songs[songIndex].filePath;
  masterSongName.innerText = songs[songIndex].songName;
  audioElement.currentTime = 0;
  audioElement.play();
  masterPlay.classList.remove("fa-play-circle");
  masterPlay.classList.add("fa-pause-circle");
});

audioElement.addEventListener("ended", () => {
  if (songIndex >= songs.length - 1) {
    songIndex = 0;
  } else {
    songIndex += 1;
  }
  audioElement.src = songs[songIndex].filePath;
  masterSongName.innerText = songs[songIndex].songName;
  audioElement.currentTime = 0;
  audioElement.play();
  showPlaying(); // or your equivalent icon-update call
});
