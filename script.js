const chatBox = document.getElementById('chatBox');
const userInput = document.getElementById('userInput');
const micBtn = document.getElementById('micBtn');
const status = document.getElementById('status');
let recognition;
let isListening = false;
let lastBotMessage = '';

// 🇮🇷 IRAN KNOWLEDGE - EDIT YOUR CONTENT HERE!
const topics = {
    basic: "Iran is officially called the Islamic Republic of Iran. Its flag has green, white, and red with a central emblem. The capital city is Tehran. The population is about 89 million. The president is Masoud Pezeshkian. Parliament is called the Islamic Consultative Assembly or Majlis.",
    
    tehran: "Tehran is the capital and biggest city of Iran with around 9.5 million people. It lies near the Alborz mountains. Famous sites include the Azadi Tower, Milad Tower, the huge Grand Bazaar, and the National Museum.",
    
    heritage: "Iran has many UNESCO World Heritage Sites including ancient cities, palaces, and landscapes. Famous ones are Persepolis, Pasargadae, Isfahan’s Naqsh-e Jahan Square, Yazd’s old city, Bam Citadel, Gonbad-e Qabus tower, and Armenian monasteries.",
    
    science: "Iran is advanced in science and technology. It ranks 16th in nanotechnology and 4th in stem cell research worldwide. Iran has important achievements in peaceful nuclear technology, biotechnology, aerospace, medical engineering, and drone technology.",
    
    persepolis: "Persepolis was the ancient capital of the Achaemenid Empire, built by Darius I around 515 BC. It includes grand palaces with many columns and beautiful carvings. The city was destroyed by Alexander the Great in 330 BC but remains a symbol of Persian heritage.",
    
    pasargadae: "Pasargadae was the first capital of the Achaemenid Empire and is the burial place of Cyrus the Great. It features gardens considered the first Persian gardens, palaces, and a fire temple. The site shows early Persian architecture and culture.",
    
    isfahan: "Isfahan is known as 'Half the world' for its beauty. Naqsh-e Jahan Square is a large historic square surrounded by mosques, a palace, and a bazaar. The Shah Mosque and Sheikh Lotfollah Mosque are famous for their stunning tilework and architecture.",
    
    yazd: "Yazd is a desert city famous for its ancient mud-brick buildings and windcatchers that cool the city naturally. It has important Zoroastrian fire temples and unique water management systems called qanats, making it a symbol of sustainable living.",
    
    bam: "Bam Citadel is the world’s largest mud brick fortress, over 2,000 years old. Though damaged in a 2003 earthquake, it has been rebuilt. It is famous for its huge walls, old bazaars, and an ancient underground irrigation system called qanat.",
    
    gonbad: "Gonbad-e Qabus Tower is a 53-meter tall brick tower built in 1006 AD. It is one of the tallest ancient brick structures and shows advanced engineering and astronomical knowledge from Persian civilization.",
    
    armenian: "The Armenian Monastic Ensembles include four monasteries built from the 7th to 17th centuries. They are important historical Christian sites with unique architecture located in remote mountainous regions of northwestern Iran."
};

function addMessage(text, sender) {
    const message = document.createElement('div');
    message.className = `message ${sender}`;
    message.textContent = text;
    chatBox.appendChild(message);
    chatBox.scrollTop = chatBox.scrollHeight;
    if (sender === 'bot') {
        lastBotMessage = text;
        speakText(text);
    }
}

function speakText(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US'; // Clear English for facts
    utterance.rate = 0.85;
    utterance.pitch = 1.0;
    utterance.volume = 1;
    speechSynthesis.speak(utterance);
}

function getTopicResponse(input) {
    const text = input.toLowerCase();
    for (let topic in topics) {
        if (text.includes(topic) || (topic === 'basic' && text.includes('iran'))) {
            return topics[topic];
        }
    }
    return "🇮🇷 Ask about Iran! Try: basic info, Tehran, heritage sites, science, Persepolis. Or click buttons!";
}

function askTopic(topic) {
    addMessage(`You asked: ${topic.toUpperCase()}`, 'user');
    setTimeout(() => {
        const response = topics[topic] || "I know Iran basics, Tehran, heritage sites, science innovations, Persepolis!";
        addMessage(response, 'bot');
    }, 500);
}

function sendMessage() {
    const text = userInput.value.trim();
    if (text) {
        addMessage(text, 'user');
        userInput.value = '';
        setTimeout(() => {
            const response = getTopicResponse(text);
            addMessage(response, 'bot');
        }, 800);
    }
}

// SPEECH RECOGNITION
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    
    recognition.onstart = () => {
        status.textContent = '🎤 Listening... Speak about Iran!';
        micBtn.textContent = '🛑 Stop';
    };
    
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        status.textContent = `Heard: "${transcript}"`;
        addMessage(transcript, 'user');
        setTimeout(() => {
            const response = getTopicResponse(transcript);
            addMessage(response, 'bot');
        }, 1000);
    };
    
    recognition.onend = () => {
        isListening = false;
        micBtn.classList.remove('listening');
        micBtn.textContent = '🎤 Listen';
        status.textContent = 'Click mic to speak about Iran';
    };
    
    recognition.onerror = () => {
        status.textContent = 'Try again or click buttons';
        micBtn.classList.remove('listening');
        micBtn.textContent = '🎤 Listen';
    };
}

function toggleListening() {
    if (!recognition) {
        status.textContent = 'Speech not supported. Use buttons!';
        return;
    }
    
    if (isListening) {
        recognition.stop();
    } else {
        recognition.start();
        isListening = true;
        micBtn.classList.add('listening');
    }
}

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// Welcome message
addMessage("Welcome to SPIRO bot! Click buttons or speak topics!", 'bot');