const tasks = [
    { question: "Ich habe mehr Geld. - Ich kaufe eine Wohnung.", answer: "Wenn ich mehr Geld hätte, würde ich eine Wohnung kaufen." },
    { question: "Er hat Zeit. - Er macht mehr Sport.", answer: "Wenn er Zeit hätte, würde er mehr Sport machen." },
    { question: "Mein Fuß ist nicht gebrochen. - Ich tanze mit dir.", answer: "Wenn mein Fuß nicht gebrochen wäre, würde ich mit dir tanzen." },
    { question: "Das Wetter ist besser. - Wir bleiben noch ein paar Tage.", answer: "Wenn das Wetter besser wäre, würden wir noch ein paar Tage bleiben." },
    { question: "Das Hotel ist nicht so teuer. - Wir machen länger Urlaub.", answer: "Wenn das Hotel nicht so teuer wäre, würden wir länger Urlaub machen." },
    { question: "Carla macht immer die Hausaufgaben. - Sie versteht alles besser.", answer: "Wenn Carla immer die Hausaufgaben machen würde, würde sie alles besser verstehen." },
    { question: "Ich habe reiche Eltern. - Ich muss nicht so viel arbeiten.", answer: "Wenn ich reiche Eltern hätte, müsste ich nicht so viel arbeiten." },
    { question: "Du hilfst mir. - Ich bin schneller fertig.", answer: "Wenn du mir helfen würdest, wäre ich schneller fertig." },
    { question: "Du rauchst weniger. - Du bist nicht so oft krank.", answer: "Wenn du weniger rauchen würdest, wärst du nicht so oft krank." },
    { question: "Ich habe fünf Kinder. - Ich muss mehr Geld verdienen.", answer: "Wenn ich fünf Kinder hätte, müsste ich mehr Geld verdienen." },
    { question: "Ich bin der Lehrer. - Ich gebe nicht so viele Hausaufgaben auf.", answer: "Wenn ich der Lehrer wäre, würde ich nicht so viele Hausaufgaben aufgeben." },
    { question: "Ich habe einen Hund. - Ich gehe jeden Tag spazieren.", answer: "Wenn ich einen Hund hätte, würde ich jeden Tag spazieren gehen." },
    { question: "Wir haben ein Auto. - Wir können dich besuchen.", answer: "Wenn wir ein Auto hätten, könnten wir dich besuchen." },
    { question: "Die Schuhe sind billiger. - Ich kaufe sie.", answer: "Wenn die Schuhe billiger wären, würde ich sie kaufen." },
    { question: "Ihr sprecht langsamer. - Ich kann euch besser verstehen.", answer: "Wenn ihr langsamer sprechen würdet, könnte ich euch besser verstehen." },
    { question: "Ich bin schwanger. - Ich höre sofort mit dem Rauchen auf.", answer: "Wenn ich schwanger wäre, würde ich sofort mit dem Rauchen aufhören." },
    { question: "Du arbeitest nicht so viel. - Du kannst besser schlafen.", answer: "Wenn du nicht so viel arbeiten würdest, könntest du besser schlafen." },
    { question: "Du leihst mir 5 Euro. - Ich kann einen Schirm kaufen.", answer: "Wenn du mir 5 Euro leihen würdest, könnte ich einen Schirm kaufen." }
];

const container = document.getElementById("cardsContainer");
const fireworks = document.getElementById("fireworks");

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function createCards(tasks) {
    container.innerHTML = "";

    shuffle(tasks).forEach(task => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">${task.question}</div>
                <div class="card-back">
                    <p>${task.answer}</p>
                    <div>
                        <button class="correctBtn">✅</button>
                        <button class="wrongBtn">❌</button>
                    </div>
                </div>
            </div>
        `;

        // Klicken auf die Karte dreht sie um, wenn sie noch nicht umgedreht ist
        // card.addEventListener("click", () => {
        //     if (!card.classList.contains("flipped")) {
        //         card.classList.add("flipped");
        //     }
        // });


        card.addEventListener("click", () => {
            card.classList.toggle("flipped");
        });


        // Beim "Richtig"-Button entfernen wir die Karte
        card.querySelector(".correctBtn").onclick = (e) => {
            e.stopPropagation(); // Prevent card flip
            card.classList.add("fade-out"); // fades out a card when you click the "checked" sign

            // Wait for the transition to finish before removing
            setTimeout(() => {
                card.remove();
                checkEnd();
            }, 600); // Match the CSS transition duration
        };


        // Beim "Falsch"-Button soll die Karte nach 1 Sekunde wieder umgedreht und neu positioniert werden
        card.querySelector(".wrongBtn").onclick = (e) => {
            e.stopPropagation();
            setTimeout(() => {
                card.classList.remove("flipped");
                repositionCard(card);
            }, 1000);
        };

        container.appendChild(card);
    });
}

// Diese Funktion entfernt die Karte aus dem Container und fügt sie an einer zufälligen Position wieder ein.
function repositionCard(card) {
    // Zuerst entfernen wir die Karte aus dem Container
    container.removeChild(card);
    // Bestimme die Anzahl der aktuell vorhandenen Karten
    const children = container.children;
    // Wähle einen zufälligen Index zwischen 0 und der Anzahl der vorhandenen Karten (inklusive Möglichkeit, am Ende einzufügen)
    const randomIndex = Math.floor(Math.random() * (children.length + 1));
    if (randomIndex === children.length) {
        container.appendChild(card);
    } else {
        container.insertBefore(card, children[randomIndex]);
    }
}



// Überprüft, ob alle Karten entfernt wurden und das Feuerwerk angezeigt werden soll.
function checkEnd() {
    if (container.children.length === 0) {
        fireworks.style.display = "block";
        setTimeout(() => { fireworks.style.display = "none"; }, 4000);
    }
}

createCards(tasks);

// layout toggling logic

const toggleBtn = document.getElementById("toggleLayoutBtn");
let isStacked = false;

toggleBtn.addEventListener("click", () => {
    isStacked = !isStacked;
    container.classList.toggle("stack-mode", isStacked);
    container.classList.toggle("grid-mode", !isStacked);
});
