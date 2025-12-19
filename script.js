const audio = document.getElementById('bgMusic');
const lyricText = document.getElementById('lyric-line');
const letter = document.getElementById('letter');
const heartContainer = document.getElementById('heartContainer');

// Floating Hearts Generator
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '💜';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 3 + 's';
    heartContainer.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 6000);
}

// Lyrics Sync
const lyricsTimeline = [
    { time: 25.4, text: "Tu baat kare ya naa mujhse..." },
    { time: 29.5, text: "Chahe aankhon ka paigaam na le..." },
    { time: 33.5, text: "Par yeh mat kehna re pagle..." },
    { time: 37.5, text: "Mujhe dekhna tu mera naam na le..." },
    { time: 42.0, text: "" } 
];

audio.ontimeupdate = () => {
    const currentTime = audio.currentTime;
    lyricsTimeline.forEach((line) => {
        if (currentTime >= line.time) {
            lyricText.innerText = line.text;
        }
    });

    if (currentTime > 43) {
        letter.classList.add('visible');
    }
};

document.getElementById('startBtn').addEventListener('click', () => {
    document.getElementById('overlay').style.display = 'none';
    document.getElementById('main-content').classList.remove('hidden');
    audio.play();
    setInterval(createHeart, 400); // Start heart animation
});