// DOM ELEMENTS
const emailInput =
  document.getElementById("emailInput");

const loadBtn =
  document.getElementById("loadBtn");

const historyContainer =
  document.getElementById("historyContainer");

const backBtn =
  document.getElementById("backBtn");

/* =========================================
   LOAD HISTORY
========================================= */
async function loadHistory() {

  const email =
    emailInput.value.trim();

  // VALIDATION
  if (!email) {

    alert("Please enter email");

    return;
  }

  try {

    // API REQUEST
    const response = await fetch(
      "http://localhost:5000/chat-history",
      {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          email,
        }),

      }
    );

    const data =
      await response.json();

    console.log(data);

    // CLEAR CONTAINER
    historyContainer.innerHTML = "";

    // SUCCESS
    if (
      data.success &&
      data.chats.length > 0
    ) {

      data.chats.forEach((chat) => {

        const card =
          document.createElement("div");

        card.classList.add(
          "history-card"
        );

        card.innerHTML = `

          <h3 class="user-title">

            <i class="fa-solid fa-user"></i>

            User Message

          </h3>

          <p>

            ${chat.userMessage}

          </p>

          <h3 class="ai-title">

            <i class="fa-solid fa-robot"></i>

            AI Response

          </h3>

          <p>

            ${chat.aiResponse}

          </p>

          <div class="date">

            ${new Date(
              chat.createdAt
            ).toLocaleString()}

          </div>

        `;

        historyContainer.appendChild(card);

      });

    }

    // NO HISTORY
    else {

      historyContainer.innerHTML = `

        <div class="empty">

          <i class="fa-solid fa-face-frown"></i>

          <p>

            No chat history found

          </p>

        </div>

      `;
    }

  } catch (error) {

    console.log(error);

    historyContainer.innerHTML = `

      <div class="empty">

        <i class="fa-solid fa-triangle-exclamation"></i>

        <p>

          Error loading history

        </p>

      </div>

    `;
  }
}

/* =========================================
   BUTTON EVENTS
========================================= */

// LOAD BUTTON
loadBtn.addEventListener(
  "click",
  loadHistory
);

// ENTER KEY
emailInput.addEventListener(
  "keydown",
  (e) => {

    if (e.key === "Enter") {

      loadHistory();
    }
  }
);

// BACK BUTTON
backBtn.addEventListener(
  "click",
  () => {

    window.location.href =
      "index.html";
  }
);

/* =========================================
   AUTO LOAD SAVED EMAIL
========================================= */
window.onload = () => {

  const savedEmail =
    localStorage.getItem("userEmail");

  if (savedEmail) {

    emailInput.value =
      savedEmail;

    loadHistory();
  }
};