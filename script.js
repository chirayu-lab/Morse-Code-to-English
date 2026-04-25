const morseDict = {
    '.-': 'A', '-...': 'B', '-.-.': 'C', '-..': 'D', '.': 'E',
    '..-.': 'F', '--.': 'G', '....': 'H', '..': 'I', '.---': 'J',
    '-.-': 'K', '.-..': 'L', '--': 'M', '-.': 'N', '---': 'O',
    '.--.': 'P', '--.-': 'Q', '.-.': 'R', '...': 'S', '-': 'T',
    '..-': 'U', '...-': 'V', '.--': 'W', '-..-': 'X', '-.--': 'Y',
    '--..': 'Z', '.----': '1', '..---': '2', '...--': '3',
    '....-': '4', '.....': '5', '-....': '6', '--...': '7',
    '---..': '8', '----.': '9', '-----': '0', '/': ' '
};

document.addEventListener('DOMContentLoaded', () => {
    const morseInput = document.getElementById('morse-input');
    const englishOutput = document.getElementById('english-output');
    const convertBtn = document.getElementById('convert-btn');
    const clearBtn = document.getElementById('clear-btn');
    const speakBtn = document.getElementById('speak-btn');
    const copyBtn = document.getElementById('copy-btn');

    // Convert Morse to English
    const translateMorse = () => {
        const morseText = morseInput.value.trim();
        if (!morseText) {
            englishOutput.value = '';
            return;
        }

        // Handle both ' / ' and '/' for word separation
        const words = morseText.split(/\s*\/\s*/);
        let translatedText = '';

        words.forEach(word => {
            const letters = word.trim().split(/\s+/);
            letters.forEach(letter => {
                if (morseDict[letter]) {
                    translatedText += morseDict[letter];
                }
            });
            translatedText += ' '; // Space between words
        });

        englishOutput.value = translatedText.trim();
    };

    convertBtn.addEventListener('click', translateMorse);
    morseInput.addEventListener('input', translateMorse); // Live translation for better UX

    clearBtn.addEventListener('click', () => {
        morseInput.value = '';
        englishOutput.value = '';
        morseInput.focus();
    });

    // Text to Speech
    speakBtn.addEventListener('click', () => {
        const textToSpeak = englishOutput.value;
        if (!textToSpeak) {
            alert("No text to speak! Please convert some Morse code first.");
            return;
        }

        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.lang = 'en-US';
        utterance.rate = 0.9; // Slightly slower for better clarity
        utterance.pitch = 1;
        
        // Add a small visual feedback
        const originalHTML = speakBtn.innerHTML;
        speakBtn.innerHTML = '<i class="fa-solid fa-volume-up fa-fade"></i> Speaking...';
        
        utterance.onend = () => {
            speakBtn.innerHTML = originalHTML;
        };

        utterance.onerror = () => {
            speakBtn.innerHTML = originalHTML;
        };
        
        window.speechSynthesis.speak(utterance);
    });

    // Copy to clipboard
    copyBtn.addEventListener('click', () => {
        if (!englishOutput.value) return;
        
        navigator.clipboard.writeText(englishOutput.value).then(() => {
            const originalHTML = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
            copyBtn.style.background = '#10b981'; // Green color for success
            copyBtn.style.borderColor = '#10b981';
            
            setTimeout(() => {
                copyBtn.innerHTML = originalHTML;
                copyBtn.style.background = '';
                copyBtn.style.borderColor = '';
            }, 2000);
        });
    });
});
