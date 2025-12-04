// Jawaban benar sesuai yang kamu kasih
const correctAnswers = ["B","C","D","B","B","C","B","B","C","B"];

let index = 0;
let username = "";
let userAnswers = [];

const pageName = document.getElementById("page-name");
const pageQuiz = document.getElementById("page-quiz");
const pageResult = document.getElementById("page-result");

const startBtn = document.getElementById("start-btn");
const usernameInput = document.getElementById("username");
const quizUsername = document.getElementById("quiz-username");
const questionText = document.getElementById("question-text");
const optionsBox = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");

// Bank soal (ABCD diambil sebagai index)
const quizData = [
    { q: "Periode Jomon di Jepang terkenal karena…", a: ["A. Kerajaan besar","B. Tembikar bercorak tali","C. Istana batu","D. Kuil Buddha tertua"] },
    { q: "Tokoh yang dianggap mendirikan Gojoseon adalah…", a: ["A. Amaterasu","B. Jimmu","C. Dangun","D. Gwanggaeto"] },
    { q: "Agama yang dibawa Korea ke Jepang adalah…", a: ["A. Shintō","B. Taoisme","C. Animisme","D. Buddhisme"] },
    { q: "Shintō berfokus pada…", a: ["A. Penaklukan","B. Pemujaan kami","C. Perdagangan","D. Hukum tertulis"] },
    { q: "Korea disebut 'jembatan budaya' karena…", a: ["A. Rajanya jalan-jalan","B. Di tengah Cina-Jepang","C. Teknologi Eropa","D. Isolasi budaya"] },
    { q: "Seni Goguryeo & Kofun mirip karena…", a: ["A. Invasi Jepang","B. Tiru Cina","C. Migrasi Korea ke Jepang","D. Tidak terkait"] },
    { q: "Letak vulkanik Jepang membuat…", a: ["A. Tidak bisa bertani","B. Adaptif & laut","C. Semua tinggal di gunung","D. Pusat dagang Asia"] },
    { q: "Budaya Korea tetap sampai Jepang karena…", a: ["A. Tidak berperang","B. Perdagangan & diplomasi","C. Dari India","D. Raja Jepang memerintah"] },
    { q: "Jepang selektif terhadap Cina karena…", a: ["A. Isolasi total","B. Tidak punya laut","C. Terpisah & tidak ditekan","D. Menolak asing"] },
    { q: "Bukti hubungan budaya…", a: ["A. Pasukan Korea","B. Migrasi Baekje","C. Larangan budaya","D. Jual makanan"] },
];

// Page 1 → Page 2
startBtn.onclick = () => {
    if (usernameInput.value.trim() === "") return;

    username = usernameInput.value;
    quizUsername.textContent = "Halo, " + username + "!";

    pageName.classList.add("hidden");
    pageQuiz.classList.remove("hidden");

    loadQuestion();
};

// Load soal
function loadQuestion() {
    const item = quizData[index];
    questionText.textContent = (index+1) + ". " + item.q;

    optionsBox.innerHTML = "";
    item.a.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.textContent = opt;

        btn.onclick = () => chooseAnswer(btn, i);
        optionsBox.appendChild(btn);
    });

    nextBtn.classList.add("hidden");
}

// User memilih jawaban
function chooseAnswer(btn, indexSelected) {
    const chosenLetter = ["A","B","C","D"][indexSelected];
    userAnswers.push(chosenLetter);

    // Highlight benar / salah
    const correctLetter = correctAnswers[index];
    const correctIndex = ["A","B","C","D"].indexOf(correctLetter);

    Array.from(optionsBox.children).forEach((el, i) => {
        el.disabled = true;
        if (i === correctIndex) el.classList.add("correct");
        if (i === indexSelected && indexSelected !== correctIndex) el.classList.add("wrong");
    });

    nextBtn.classList.remove("hidden");
}

// Next → atau hasil
nextBtn.onclick = () => {
    index++;
    if (index < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
};

// Page 3 – result
function showResult() {
    pageQuiz.classList.add("hidden");
    pageResult.classList.remove("hidden");

    document.getElementById("result-name").textContent = "Nama: " + username;

    // Hitung skor
    let score = 0;
    userAnswers.forEach((ans, i) => {
        if (ans === correctAnswers[i]) score++;
    });

    document.getElementById("score-text").textContent = "Skor kamu: " + score + "/10";

    // Badge sistem
    let badge = "";
    if (score === 10) badge = "✨ Samurai Scholar ✨";
    else if (score >= 8) badge = "🦊 Korea Ancient Master";
    else if (score >= 5) badge = "📜 Rising Historian";
    else badge = "🍃 Young Wanderer";

    document.getElementById("badge-text").textContent = badge;

    // Perbandingan jawaban
    const box = document.getElementById("comparison-box");
    box.innerHTML = "";

    for (let i = 0; i < correctAnswers.length; i++) {
        const div = document.createElement("div");
        div.className = "compare-item";

        div.innerHTML = `
            <strong>Soal ${i+1}</strong><br>
            Jawaban kamu: ${userAnswers[i]} <br>
            Jawaban benar: ${correctAnswers[i]}
        `;

        box.appendChild(div);
    }
}
