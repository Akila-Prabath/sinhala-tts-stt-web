// ========== DARK MODE ==========
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

// ========== TEXT TO SPEECH ==========
function getTTSUrl(text) {
    let googleTTS = "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=si&q=" 
                    + encodeURIComponent(text);

    // Use CORS proxy
    return "https://api.allorigins.win/raw?url=" + encodeURIComponent(googleTTS);
}


function speakText() {
    let text = document.getElementById("ttsText").value;
    if (text.trim() === "") {
        alert("Please enter Sinhala text!");
        return;
    }

    let voiceType = document.getElementById("voiceSelect").value;
    let url = getTTSUrl(text);

    let audio = new Audio(url);
    audio.playbackRate = (voiceType === "slow") ? 0.75 : 1.0;
    audio.play();
}

function downloadMP3() {
    let text = document.getElementById("ttsText").value;
    if (text.trim() === "") {
        alert("Please enter Sinhala text!");
        return;
    }

    let url = getTTSUrl(text);

    let a = document.createElement("a");
    a.href = url;
    a.download = "sinhala_tts.mp3";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

function clearTTS() {
    document.getElementById("ttsText").value = "";
}

// ========== SPEECH TO TEXT ==========
function startListening() {
    let resultBox = document.getElementById("sttResult");
    let status = document.getElementById("status");

    let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Speech Recognition not supported. Use Chrome.");
        return;
    }

    let recognition = new SpeechRecognition();
    recognition.lang = "si-LK";
    recognition.interimResults = false;

    status.textContent = "🎤 Listening... Please speak in Sinhala";

    recognition.start();

    recognition.onresult = function(event) {
        let text = event.results[0][0].transcript;
        resultBox.value = text;
        status.textContent = "✅ Recognition complete";
    };

    recognition.onerror = function(event) {
        status.textContent = "❌ Error: " + event.error;
    };
}

function copyText() {
    let text = document.getElementById("sttResult").value;
    if (text.trim() === "") {
        alert("No text to copy!");
        return;
    }

    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
}

function clearSTT() {
    document.getElementById("sttResult").value = "";
    document.getElementById("status").textContent = "Cleared.";
}
