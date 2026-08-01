// كلمة السر
const PASSWORD = "812153";

// العد التنازلي
const targetDate = new Date("August 4, 2026 00:00:00").getTime();

const timer = setInterval(() => {

    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
        clearInterval(timer);

        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

}, 1000);


// فتح الصفحة بكلمة السر
function checkPassword() {

    const pass = document.getElementById("password").value;

    if (pass === PASSWORD) {

        document.getElementById("lock").style.display = "none";
        document.getElementById("birthday").style.display = "flex";

        const music = document.getElementById("music");

        if (music) {
            music.play().catch(() => {});
        }

    } else {

        document.getElementById("error").innerHTML = "❌ Wrong Password";

    }

}


// زر الهدية
const gift = document.getElementById("gift");

if (gift) {

    gift.onclick = function () {

        document.getElementById("popup").style.display = "flex";

    };

}


// غلق الهدية
function closeGift() {

    document.getElementById("popup").style.display = "none";

} 