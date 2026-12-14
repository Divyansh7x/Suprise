
// Srishti's Birthday Countdown

const birthdayDate = new Date("December 30, 2026 00:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const difference = birthdayDate - now;

    if (difference <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";
        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);

// OPEN CURTAIN ANIMATION
document.getElementById("openCurtain").addEventListener("click", function () {

    const button = this;
    const curtain = document.querySelector(".countdown-page");

    button.disabled = true;

    curtain.classList.add("curtains-open");

    setTimeout(function () {
        window.location.href = "Birthday.html";
    }, 2000);

});
