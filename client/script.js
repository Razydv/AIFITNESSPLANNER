// DOM ELEMENTS
const chatContainer =
  document.getElementById("chatContainer");

const sendBtn =
  document.getElementById("sendBtn");

const userInput =
  document.getElementById("userInput");

const newChatBtn =
  document.getElementById("newChatBtn");

const historyEmail =
  document.getElementById("historyEmail");

const loadHistoryBtn =
  document.getElementById("loadHistoryBtn");

const historyList =
  document.getElementById("historyList");

/* =========================================
   CREATE MESSAGE
========================================= */
function createMessage(text, sender) {

  const messageDiv =
    document.createElement("div");

  messageDiv.classList.add("message");

  if (sender === "user") {

    messageDiv.classList.add("user");

    messageDiv.innerHTML = `

      <div class="message-box">

        <h4>You</h4>

        <p>${text}</p>

      </div>

    `;

  } else {

    messageDiv.classList.add("bot");

    messageDiv.innerHTML = `

      <div class="message-box">

        <h4>FitAI Coach</h4>

        <p>${text}</p>

      </div>

    `;
  }

  chatContainer.appendChild(messageDiv);

  chatContainer.scrollTop =
    chatContainer.scrollHeight;

  return messageDiv;
}

/* =========================================
   SEND MESSAGE
========================================= */
async function sendMessage() {

  const message =
    userInput.value.trim();

  if (!message) return;

  // SHOW USER MESSAGE
  createMessage(message, "user");

  // CLEAR INPUT
  userInput.value = "";

  // LOADING MESSAGE
  const loadingMessage =
    createMessage(
      "Generating AI fitness plan...",
      "bot"
    );

  try {

    const response = await fetch(
      "http://localhost:5000/chat",
      {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          message,
        }),

      }
    );

    const data =
      await response.json();
   console.log(data)
    if (data.success) {

      loadingMessage.querySelector("p")
        .innerText = data.chat.aiResponse;

    } else {

      loadingMessage.querySelector("p")
        .innerText =
        "Failed to generate response.";
    }

  } catch (error) {

    console.log(error);

    loadingMessage.querySelector("p")
      .innerText =
      "Server connection error.";
  }
}

/* =========================================
   LOAD CHAT HISTORY
========================================= */
async function loadChatHistory() {

  const email =
    historyEmail.value.trim();

  if (!email) {

    alert("Please enter email");

    return;
  }

  try {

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

    historyList.innerHTML = "";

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

          <h4>User</h4>

          <p>${chat.userMessage}</p>

          <br>

          <h4>FitAI Coach</h4>

          <p>${chat.aiResponse}</p>

        `;

        historyList.appendChild(card);

      });

    } else {

      historyList.innerHTML = `

        <p class="empty-text">

          No history found

        </p>

      `;
    }

  } catch (error) {

    console.log(error);

    historyList.innerHTML = `

      <p class="empty-text">

        Error loading history

      </p>

    `;
  }
}

/* =========================================
   NEW CHAT
========================================= */
newChatBtn.addEventListener(
  "click",
  () => {

    chatContainer.innerHTML = `

      <div class="message bot">

        <div class="message-box">

          <h4>FitAI Coach</h4>

          <p>

            New session started 💪

            <br><br>

            Tell me your goal,
            weight,
            height,
            diet,
            and workout duration.

          </p>

        </div>

      </div>

    `;
  }
);

/* =========================================
   EVENTS
========================================= */

// SEND BUTTON
sendBtn.addEventListener(
  "click",
  sendMessage
);

// ENTER KEY
userInput.addEventListener(
  "keydown",
  (e) => {

    if (e.key === "Enter") {

      sendMessage();
    }
  }
);

// LOAD HISTORY BUTTON
loadHistoryBtn.addEventListener(
  "click",
  loadChatHistory
);