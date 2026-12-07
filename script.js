
const intro = document.getElementById("intro");
const startBtn = document.getElementById("startBtn");
const countdown = document.getElementById("countdown");

const mainContent = document.getElementById("mainContent");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const successScreen = document.getElementById("successScreen");
const letterScreen = document.getElementById("letterScreen");

const letterBtn = document.getElementById("letterBtn");
const closeBtn = document.getElementById("closeBtn");
const backBtn = document.getElementById("backBtn");

const musicBtn = document.getElementById("musicBtn");
const romanticMusic = document.getElementById("romanticMusic");

const hearts = document.getElementById("hearts");
const confetti = document.getElementById("confetti");

const typingText = document.getElementById("typingText");
const letterContent = document.getElementById("letterContent");
const smallNote = document.getElementById("smallNote");

let dodgeCount = 0;
let letterStarted = false;

// =================================
// 1. INTRO HITUNGAN MUNDUR
// =================================

startBtn.addEventListener("click", () => {
    startBtn.disabled = true;
    startBtn.textContent = "BERSIAP-SIAP...";

    let number = 3;
    countdown.textContent = number;

    const timer = setInterval(() => {
        number--;

        if (number > 0) {
            countdown.textContent = number;
        } else {
            clearInterval(timer);
            countdown.textContent = "💗";

            setTimeout(() => {
                intro.classList.add("hide");
                mainContent.classList.add("show");
                startTyping();
            }, 600);
        }
    }, 1000);
});

// =================================
// 2. MUSIK MABUK CINTA - ARMADA
// =================================

musicBtn.addEventListener("click", async () => {

    if (romanticMusic.paused) {

        try {
            await romanticMusic.play();
            musicBtn.textContent = "🎵 MUSIK: ON ❤️";

        } catch (error) {
            alert(
                "Musik belum bisa diputar! " +
                "Pastikan file mabuk-cinta.mp3 sudah ada."
            );
        }

    } else {

        romanticMusic.pause();
        musicBtn.textContent = "🎵 MUSIK: OFF";

    }

});

// =================================
// 3. TULISAN MENGETIK
// =================================

const introMessage =
"Hallo Neneng Bocil! Aku sebenarnya malu mau ngomong ini. Tapi daripada dipendam terus, mending aku kasih tahu sekarang. Hehehe... 🤣💗";

function startTyping() {

    let i = 0;
    typingText.textContent = "";

    const typing = setInterval(() => {

        typingText.textContent += introMessage.charAt(i);
        i++;

        if (i >= introMessage.length) {
            clearInterval(typing);
        }

    }, 45);
}

// =================================
// 4. TOMBOL NGGAK
// =================================

function dodgeButton() {

    dodgeCount++;

    const x = Math.random() * 120 - 60;
    const y = Math.random() * 90 - 45;

    noBtn.style.transform =
        `translate(${x}px, ${y}px) rotate(${Math.random() * 20 - 10}deg)`;

    const messages = [
        "EH KOK MAU DIPENCET 😭",
        "WADUH KETANGKAP!",
        "COBA LAGI WKWKWK 🤣",
        "TOMBOLNYA LAGI OLAHRAGA",
        "AKU LARI DULU 🏃",
        "HAHAHA KETEMU LAGI!"
    ];

    smallNote.textContent =
        messages[dodgeCount % messages.length];
}

noBtn.addEventListener("pointerenter", (event) => {

    if (event.pointerType === "mouse") {
        dodgeButton();
    }

});

noBtn.addEventListener("click", () => {

    smallNote.textContent =
        "Tidak apa-apa, terima kasih sudah jujur. Tetap semangat ya! 💗";

    noBtn.style.transform = "none";

});

// =================================
// 5. TOMBOL MAU
// =================================

yesBtn.addEventListener("click", () => {

    successScreen.classList.add("show");

    launchConfetti();

    for (let i = 0; i < 35; i++) {
        createHeart();
    }

});

// =================================
// 6. POPUP SUKSES
// =================================

closeBtn.addEventListener("click", () => {
    successScreen.classList.remove("show");
});

letterBtn.addEventListener("click", () => {

    successScreen.classList.remove("show");
    letterScreen.classList.add("show");

    typeLetter();

});

backBtn.addEventListener("click", () => {

    letterScreen.classList.remove("show");
    successScreen.classList.add("show");

});

// =================================
// 7. SURAT RAHASIA
// =================================

const letterMessage =
`Hai Neneng Bocil! 💗

Hehehe, akhirnya kamu sampai juga di bagian ini.

Aku cuma mau bilang kalau aku senang bisa mengenal kamu.

Mungkin aku bukan orang yang paling sempurna,
tapi aku ingin menjadi seseorang yang bisa membuatmu tersenyum.

Aku nggak mau memaksakan apa pun.
Aku cuma ingin mengenal kamu lebih dekat,
menghabiskan waktu bersama,
dan membuat banyak cerita indah.

Terima kasih sudah membaca pesan kecil ini.

Semoga hari-harimu selalu menyenangkan! 🌷

Dari seseorang yang memberanikan diri. ❤️`;

function typeLetter() {

    if (letterStarted) return;

    letterStarted = true;

    letterContent.textContent = "";

    let i = 0;

    const timer = setInterval(() => {

        letterContent.textContent += letterMessage.charAt(i);
        i++;

        if (i >= letterMessage.length) {
            clearInterval(timer);
        }

    }, 35);
}

// =================================
// 8. ANIMASI HATI
// =================================

const heartEmojis = [
    "❤️", "💕", "💗", "💖",
    "💘", "🌸", "🌷", "🧸", "🐰", "✨"
];

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart-item";

    heart.textContent =
        heartEmojis[
            Math.floor(Math.random() * heartEmojis.length)
        ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 30) + "px";

    heart.style.animationDuration =
        (4 + Math.random() * 5) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);

}

setInterval(createHeart, 350);

// =================================
// 9. CONFETTI PARTY
// =================================

function launchConfetti() {

    const emojis = [
        "💗", "❤️", "🎉", "✨",
        "🌸", "💖", "🎊", "🧸"
    ];

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti";

        piece.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.fontSize =
            (15 + Math.random() * 25) + "px";

        piece.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        confetti.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5500);

    }

}

// =================================
// 10. KLIK LUAR SURAT
// =================================

letterScreen.addEventListener("click", (event) => {

    if (event.target === letterScreen) {
        letterScreen.classList.remove("show");
    }

});
