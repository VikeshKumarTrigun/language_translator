const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const charCount = document.getElementById("charCount");

inputText.addEventListener("input", () => {
    charCount.innerText = inputText.value.length;
});

async function translateText() {

    const text = inputText.value.trim();

    if (!text) {
        alert("Please enter text first!");
        return;
    }

    const source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;

    outputText.value = "Translating...";

    try {

        const url =
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${source}&tl=${target}&dt=t&q=${encodeURIComponent(text)}`;

        const response = await fetch(url);

        const data = await response.json();

        outputText.value = data[0][0][0];

    } catch (error) {

        console.error(error);

        outputText.value = "Translation Failed";

    }
}

function swapLanguages() {

    const source = document.getElementById("sourceLang");
    const target = document.getElementById("targetLang");

    let temp = source.value;

    source.value = target.value;
    target.value = temp;
}

function copyText() {

    if (!outputText.value) return;

    navigator.clipboard.writeText(outputText.value);

    alert("Copied Successfully!");
}

function speakText() {

    const text = outputText.value.trim();

    if (!text) {
        alert("Translate something first!");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    window.speechSynthesis.speak(speech);
}

/* ===== MIC BUTTON ===== */

function startVoiceInput() {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Speech Recognition not supported in this browser.");
        return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.start();

    recognition.onresult = function(event) {

        inputText.value =
        event.results[0][0].transcript;

        charCount.innerText =
        inputText.value.length;
    };

    recognition.onerror = function(event) {

        console.error(event);

        alert("Voice Recognition Error");
    };
}