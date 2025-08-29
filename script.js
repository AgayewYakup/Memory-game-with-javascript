let emojis = [
  "😀", "🎯", "🧠", "🕹️", "🌈", "🐉", "🎨", "🧩", "🚀", "🐧", "🔮", "🎧",
  "😀", "🎯", "🧠", "🕹️", "🌈", "🐉", "🎨", "🧩", "🚀", "🐧", "🔮", "🎧"
];

// Shuffle emojis
emojis.sort(() => Math.random() - 0.5);

// Render cards on the board
for (let i = 0; i < emojis.length; i++) {
  let div = document.createElement("div");
  div.classList.add("card");
  div.innerHTML = `<span class='item'>${emojis[i]}</span>`;
  const cardsContainer = document.querySelector(".cards");
  cardsContainer.append(div);
}

// Select all cards
const cards = document.querySelectorAll(".card");

// Game logic
cards.forEach(card => {
  card.onclick = () => {
    // Block clicks on matched/open cards or if already 2 are open
    const openNow = document.querySelectorAll(".boxopen");
    if (openNow.length > 1) {
      return;
    }

    const text = card.querySelector(".item");

    // Flip card open
    text.classList.replace("item", "visible");
    card.classList.replace("card", "boxopen");
    card.style.transform = "rotateY(180deg)";

    const boxes = document.querySelectorAll(".boxopen");

    if (boxes.length === 2) {
      setTimeout(() => {
        const first = boxes[0];
        const second = boxes[1];

        if (first.innerHTML === second.innerHTML) {
          // ✅ Match
          first.style.transform = "rotateY(360deg)";
          second.style.transform = "rotateY(360deg)";

          first.classList.replace("boxopen", "match");
          second.classList.replace("boxopen", "match");

          // Win check
          if (document.querySelectorAll(".match").length === emojis.length) {
            alert("Win 🕹️");
          }
        } else {
          // ❌ Not a match → flip them back
          const firstSpan = first.querySelector(".visible");
          const secondSpan = second.querySelector(".visible");
          if (firstSpan) firstSpan.classList.replace("visible", "item");
          if (secondSpan) secondSpan.classList.replace("visible", "item");

          first.style.transform = "rotateY(0deg)";
          second.style.transform = "rotateY(0deg)";

          first.classList.replace("boxopen", "card");
          second.classList.replace("boxopen", "card");
        }
      }, 700);
    }
  };
});

// Reset button
const reset = document.querySelector(".reset");
reset.onclick = () => location.reload();


// cheat mode

document.addEventListener("keydown" , (e) => {
  if (e.key == 'l') {
    const l = document.querySelectorAll(".item")
    l.forEach(item => {
      item.classList.replace("item" , 'visible')
      setTimeout(() => {
        item.classList.replace("visible" , 'item')
      }, 1000);
    })
  }
})