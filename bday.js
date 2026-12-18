const userForm = document.getElementById("userForm");

if (userForm) {
    userForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const age = document.getElementById("age").value.trim();
        const password = document.getElementById("password").value;
        const errorMsg = document.getElementById("errorMsg");

        const correctPassword = "Gunjumunju";

        if (name === "" || age === "" || password === "") {
            errorMsg.textContent = "Please fill in all the details.";
        } else if (password === correctPassword) {
            window.location.href = "main.html?celebrate=1";
        } else {
            errorMsg.textContent = "how can you not know the password bro?";
        }
    });
}

const playAudioButton = document.getElementById("see-more");
const birthdayAudio = document.getElementById("birthday-audio");

function launchConfetti() {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) return;

    canvas.className = "confetti-canvas";
    document.body.appendChild(canvas);

    const scale = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * scale;
    canvas.height = window.innerHeight * scale;
    context.scale(scale, scale);

    const colors = ["#ff5e8a", "#ffd166", "#06d6a0", "#70d6ff", "#c77dff"];
    const pieces = Array.from({ length: 150 }, () => ({
        x: Math.random() * window.innerWidth,
        y: -Math.random() * window.innerHeight * 0.6,
        size: Math.random() * 8 + 4,
        speed: Math.random() * 3 + 2,
        drift: Math.random() * 2 - 1,
        rotation: Math.random() * Math.PI,
        spin: Math.random() * 0.16 - 0.08,
        color: colors[Math.floor(Math.random() * colors.length)]
    }));

    const startedAt = performance.now();
    function animate(now) {
        context.clearRect(0, 0, window.innerWidth, window.innerHeight);
        pieces.forEach(piece => {
            piece.y += piece.speed;
            piece.x += piece.drift;
            piece.rotation += piece.spin;
            context.save();
            context.translate(piece.x, piece.y);
            context.rotate(piece.rotation);
            context.fillStyle = piece.color;
            context.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.65);
            context.restore();
        });

        if (now - startedAt < 3500) {
            requestAnimationFrame(animate);
        } else {
            canvas.remove();
        }
    }

    requestAnimationFrame(animate);
}

if (new URLSearchParams(window.location.search).has("celebrate")) {
    launchConfetti();
}

if (playAudioButton && birthdayAudio) {
    playAudioButton.addEventListener("click", function() {
        launchConfetti();
        playAudioButton.disabled = true;
        playAudioButton.textContent = "Playing...";

        birthdayAudio.currentTime = 0;
        birthdayAudio.play().catch(function() {
            playAudioBut7ton.disabled = false;
            playAudioButton.textContent = "Audio unavailable";
        });
    });

    birthdayAudio.addEventListener("ended", function() {
        playAudioButton.disabled = false;
        playAudioButton.textContent = "Play audio";
    });

    birthdayAudio.addEventListener("error", function() {
        playAudioButton.disabled = false;
        playAudioButton.textContent = "Audio unavailable";
    });
}
