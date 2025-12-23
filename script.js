function startConfession() {
    const nameInput = document.getElementById('userName');
    const name = nameInput.value;

    if (name.trim() === "") {
        alert("Enter your name first! 😊");
        return;
    }

    // 1. Music Logic (Optimized for Mobile)
    const song = document.getElementById('mySong');
    if (song) {
        song.volume = 0.5;
        song.currentTime = 10; // Skip intro
        song.play().catch(e => console.log("Music play triggered."));
    }

    // 2. Start Ulan ng Puso (Double speed/amount)
    setInterval(createHeart, 150);

    // 3. UI Transition
    document.getElementById('input-section').classList.add('hidden');
    const messageSection = document.getElementById('message-section');
    messageSection.classList.remove('hidden');
    messageSection.classList.add('fade-in');

    document.getElementById('greeting').innerText = "Dear, " + name + " 🥰";

    // 4. Final Matured Message
    const confessionLetter = "\tI made this short message to unexpected\nconfession to unexpected person who really\ncaught my attention, yes it is clearly stated\nthat this is a confession, i know you may not\nbelieve it because your never know me,\nor we interact sometimes rather, but tobe honest\ni just want to tell you i really admire you,\nidk when and why or what exact reason but all\n\ni know I like you❤️\n\nI like how your name appears on my notification,\ni suddenly smile when i see your name on my notification,\ndahil alam kong may gusto ka na ding iba\ni'm not expecting something from you or i am not expecting to reciprocate my fellings,\ni'm a little bit nervous but atleast i did it,\n\n❤️I LIKE YOU, I REALLY LIKE YOU❤️\n\nNo matter what happens, I'm just glad I got to tell you this. ✨ ";

    runTypewriter(confessionLetter);
}

function runTypewriter(text) {
    let i = 0;
    const speed = 90; // Tamang timpla para sa damdamin
    const display = document.getElementById('typewriter');
    display.innerHTML = ""; 

    function type() {
        if (i < text.length) {
            if (text.charAt(i) === "\n") {
                display.innerHTML += "<br>";
            } else {
                display.innerHTML += text.charAt(i);
            }
            i++;
            setTimeout(type, speed);
        } else {
            const finalHeart = document.getElementById('final-heart');
            if (finalHeart) finalHeart.classList.remove('hidden');
        }
    }
    type();
}

function createHeart() {
    const container = document.getElementById('heart-container');
    if (!container) return;

    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    
    const heartTypes = ['❤️', '💖', '💕', '💗', '💓', '🥰'];
    heart.innerHTML = heartTypes[Math.floor(Math.random() * heartTypes.length)];

    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    heart.style.fontSize = Math.random() * 40 + 15 + 'px';
    heart.style.opacity = Math.random() * 0.5 + 0.5;

    container.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 5000);
}