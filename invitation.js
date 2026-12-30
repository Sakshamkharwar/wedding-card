// WEDDING COUNTDOWN TIMER

// Change wedding date here
const weddingDate = new Date("January 29, 2027 19:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    if (distance <= 0) {

        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
}

// Update every second
updateCountdown();

setInterval(updateCountdown, 1000);


// SMOOTH REVEAL ANIMATION

const sections = document.querySelectorAll(
    ".details, .events, .venue, .countdown-section"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, { threshold: 0.15 });

sections.forEach(section => {

    section.classList.add("hidden");

    observer.observe(section);

});

// BACKGROUND MUSIC
// ==========================

const music = document.getElementById("weddingMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", async () => {

    if (music.paused) {

        try {
            await music.play();
            musicButton.innerHTML = "♫ Pause Music";
        } catch (error) {
            musicButton.innerHTML = "♫ Try Again";
        }

    } else {

        music.pause();
        musicButton.innerHTML = "♫ Play Music";

    }

});
