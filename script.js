
/* =========================
   問題データ
========================= */

const questions = [
    {
        question: "水素(H)を含む物質をすべて撃て！",
        requiredAtom: "H",
        answers: ["H2O", "NH3", "CH4"],
        targets: [
            { name: "H2O", label: "水", elements: ["H", "O"] },
            { name: "CO2", label: "二酸化炭素", elements: ["C", "O"] },
            { name: "NH3", label: "アンモニア", elements: ["N", "H"] },
            { name: "O2", label: "酸素", elements: ["O"] },
            { name: "CH4", label: "メタン", elements: ["C", "H"] },
            { name: "NaCl", label: "食塩", elements: ["Na", "Cl"] }
        ]
    },
    {
        question: "酸素(O)を含む物質をすべて撃て！",
        requiredAtom: "O",
        answers: ["H2O", "CO2", "O2"],
        targets: [
            { name: "H2O", label: "水", elements: ["H", "O"] },
            { name: "CO2", label: "二酸化炭素", elements: ["C", "O"] },
            { name: "NH3", label: "アンモニア", elements: ["N", "H"] },
            { name: "O2", label: "酸素", elements: ["O"] },
            { name: "CH4", label: "メタン", elements: ["C", "H"] },
            { name: "NaCl", label: "食塩", elements: ["Na", "Cl"] }
        ]
    }
];


/* =========================
   ゲーム変数
========================= */

let currentQuestion = 0;
let score = 0;
let remainingAnswers = [];
let selectedAtom = null;
let isTransitioning = false;


/* =========================
   HTML要素
========================= */

const titleScreen = document.getElementById("title-screen");
const modeScreen = document.getElementById("mode-screen");
const gameScreen = document.getElementById("game-screen");

const targetArea = document.getElementById("target-area");
const questionElement = document.getElementById("question");
const messageElement = document.getElementById("message");

const scoreElement = document.getElementById("score");
const questionNumberElement =
    document.getElementById("question-number");

const remainingElement = document.getElementById("remaining");

const selectedAtomElement =
    document.getElementById("selected-atom");

const gun = document.getElementById("gun");
const atomButtons = document.querySelectorAll(".atom-button");


/* =========================
   画面切り替え
========================= */

function showScreen(screen) {

    titleScreen.classList.add("hidden");
    modeScreen.classList.add("hidden");
    gameScreen.classList.add("hidden");

    screen.classList.remove("hidden");
}

document.getElementById("start-button")
    .addEventListener("click", function () {
        showScreen(modeScreen);
    });

document.getElementById("element-button")
    .addEventListener("click", function () {

        currentQuestion = 0;
        score = 0;

        scoreElement.textContent = score;

        showScreen(gameScreen);
        loadQuestion();
    });

document.getElementById("back-button")
    .addEventListener("click", function () {
        showScreen(titleScreen);
    });


/* =========================
   原子の球を選択
========================= */

atomButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        selectedAtom = button.dataset.atom;

        // 選択状態を更新
        atomButtons.forEach(function (item) {
            item.classList.remove("selected");
        });

        button.classList.add("selected");

        selectedAtomElement.textContent =
            "選択中：" + selectedAtom;

        messageElement.textContent =
            selectedAtom + " の球を選択しました！的を狙おう！";
    });

});


/* =========================
   問題を読み込む
========================= */

function loadQuestion() {

    isTransitioning = false;

    if (currentQuestion >= questions.length) {
        finishGame();
        return;
    }

    const data = questions[currentQuestion];

    questionElement.textContent = data.question;

    questionNumberElement.textContent =
        currentQuestion + 1;

    remainingAnswers = [...data.answers];

    updateRemaining();

    // 原子の球を選び直す
    selectedAtom = null;

    selectedAtomElement.textContent = "選択中：なし";

    atomButtons.forEach(function (button) {
        button.classList.remove("selected");
    });

    messageElement.textContent =
        "問題に合った原子の球を選ぼう！";

    targetArea.innerHTML = "";

    // 的の順番をランダムにする
    const shuffledTargets = [...data.targets]
        .sort(() => Math.random() - 0.5);

    shuffledTargets.forEach(function (target) {

        const button = document.createElement("button");

        button.className = "target";

        button.innerHTML = `
            ${target.name}
            <small>${target.label}</small>
        `;

        button.addEventListener("click", function () {
            checkAnswer(target, button);
        });

        targetArea.appendChild(button);
    });
}


/* =========================
   発射アニメーション
========================= */

function shootProjectile(targetButton) {

    const projectile = document.createElement("div");

    projectile.className = "projectile";

    // 選択した原子によって球の色を変更
    const colors = {
        H: "#e74c3c",
        O: "#3498db",
        C: "#444444",
        N: "#9b59b6"
    };

    projectile.style.background =
        colors[selectedAtom] || "#ffffff";

    const gunPosition = gun.getBoundingClientRect();
    const targetPosition = targetButton.getBoundingClientRect();

    const startX =
        gunPosition.left + gunPosition.width / 2 - 10;

    const startY =
        gunPosition.top + 5;

    const endX =
        targetPosition.left + targetPosition.width / 2 - 10;

    const endY =
        targetPosition.top + targetPosition.height / 2 - 10;

    projectile.style.left = startX + "px";
    projectile.style.top = startY + "px";

    document.body.appendChild(projectile);

    requestAnimationFrame(function () {

        projectile.style.transform =
            `translate(${endX - startX}px, ${endY - startY}px)`;
    });

    setTimeout(function () {
        projectile.remove();
    }, 350);
}


/* =========================
   正解・不正解の判定
========================= */

function checkAnswer(target, button) {

    if (isTransitioning) return;

    if (button.classList.contains("correct")) return;

    // 原子の球が未選択の場合
    if (!selectedAtom) {

        messageElement.textContent =
            "先に原子の球を選択してください！";

        return;
    }

    // 発射アニメーション
    shootProjectile(button);

    const requiredAtom =
        questions[currentQuestion].requiredAtom;

    // 選択した球と的が正しいか確認
    const isCorrect =
        selectedAtom === requiredAtom &&
        target.elements.includes(requiredAtom) &&
        remainingAnswers.includes(target.name);

    if (isCorrect) {

        // 正解
        button.classList.add("correct");

        score += 100;

        scoreElement.textContent = score;

        remainingAnswers = remainingAnswers.filter(
            answer => answer !== target.name
        );

        messageElement.textContent =
            "命中！正解！ +100点";

        updateRemaining();

        // すべて正解した場合
        if (remainingAnswers.length === 0) {

            isTransitioning = true;

            messageElement.textContent =
                "全問正解！次の問題へ！";

            setTimeout(function () {
                currentQuestion++;
                loadQuestion();
            }, 1200);
        }

    } else {

        // 不正解
        button.classList.add("wrong");

        messageElement.textContent =
            "残念！違う的だよ！";

        setTimeout(function () {
            button.classList.remove("wrong");
        }, 500);
    }
}


/* =========================
   残りの正解数
========================= */

function updateRemaining() {

    remainingElement.textContent =
        "正解はあと " + remainingAnswers.length + " 個";
}


/* =========================
   ゲーム終了
========================= */

function finishGame() {

    questionElement.textContent = "GAME CLEAR!";

    targetArea.innerHTML = "";

    messageElement.textContent =
        "最終スコア：" + score + "点";

    remainingElement.textContent =
        "すべての問題をクリアしました！";

    selectedAtomElement.textContent =
        "お疲れさまでした！";

    document.querySelector(".control-area").classList.add("hidden");
}
document.getElementById("element-button")
    .addEventListener("click", function () {

        currentQuestion = 0;
        score = 0;

        scoreElement.textContent = score;

        document.querySelector(".control-area")
            .classList.remove("hidden");

        showScreen(gameScreen);
        loadQuestion();
    });