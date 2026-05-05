function triggerAlert(type) {
localStorage.setItem("status", type);
let alerts = JSON.parse(localStorage.getItem("alerts") || "[]");
alerts.push({type: type, time: new Date().toLocaleString()});
localStorage.setItem("alerts", JSON.stringify(alerts));
playAlertSound();
alert(`🚨 ${type} Detected!`);
}

function resetStatus() {
localStorage.setItem("status", "SAFE");
alert("System Reset");
}

function loadStatus() {
let status = localStorage.getItem("status");

if (status === "FIRE") {
document.getElementById("status").innerHTML = "🚨 FIRE ALERT!";
document.getElementById("status").style.color = "red";
} else if (status === "INTRUDER") {
document.getElementById("status").innerHTML = "🚨 INTRUDER ALERT!";
document.getElementById("status").style.color = "orange";
} else if (status === "MEDICAL") {
document.getElementById("status").innerHTML = "🚑 MEDICAL EMERGENCY!";
document.getElementById("status").style.color = "blue";
} else {
document.getElementById("status").innerHTML = "Status: SAFE ✅";
document.getElementById("status").style.color = "green";
}

loadAlerts();
}

function loadAlerts() {
let alerts = JSON.parse(localStorage.getItem("alerts") || "[]");
let alertList = document.getElementById("alertList");
alertList.innerHTML = "";
alerts.forEach(alert => {
let div = document.createElement("div");
div.innerHTML = `<p>${alert.type} at ${alert.time}</p>`;
alertList.appendChild(div);
});
}

function playAlertSound() {
let audio = new Audio('https://www.soundjay.com/misc/sounds/bell-ringing-05.wav'); // Example alert sound URL
audio.play();
}

function checkPatient(id) {
alert(`Checking vital signs for Patient ${id}. Status: Normal.`);
}

function detectDanger() {
let dangers = ['FIRE', 'INTRUDER', 'MEDICAL'];
let randomDanger = dangers[Math.floor(Math.random() * dangers.length)];
triggerAlert(randomDanger);
}

let stream;

function startWebcam() {
navigator.mediaDevices.getUserMedia({ video: true })
.then(function(mediaStream) {
stream = mediaStream;
document.getElementById('webcam').srcObject = mediaStream;
})
.catch(function(err) {
alert('Error accessing webcam: ' + err.message);
});
}

function stopWebcam() {
if (stream) {
stream.getTracks().forEach(track => track.stop());
document.getElementById('webcam').srcObject = null;
}
}

function toggleAudio() {
let audio = document.getElementById('backgroundAudio');
let button = document.getElementById('audioToggle');
if (audio.paused) {
audio.play();
button.innerHTML = '🔇 Pause Background Music';
} else {
audio.pause();
button.innerHTML = '🔊 Play Background Music';
}
}

function logout() {
alert("Logged out");
window.location.href = "login.html";
}

document.addEventListener('DOMContentLoaded', function() {
let contactForm = document.querySelector('.contact form');
if (contactForm) {
contactForm.addEventListener('submit', function(e) {
e.preventDefault();
alert('Thank you for your message! We will get back to you soon.');
});
}

// Carousel
let carouselImages = document.querySelectorAll('.carousel img');
let currentImage = 0;

function showNextImage() {
carouselImages[currentImage].style.display = 'none';
currentImage = (currentImage + 1) % carouselImages.length;
carouselImages[currentImage].style.display = 'block';
}

if (carouselImages.length > 0) {
setInterval(showNextImage, 3000); // Change image every 3 seconds
}
});