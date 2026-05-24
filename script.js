// Pokémon AI Chatbot - Client-side Script
// Calls secure backend server for Gemini API integration

const chatBackdrop = document.getElementById("chat-backdrop");
const chatPopup = document.getElementById("poke-chat-popup");
const chatLauncher = document.getElementById("chat-launcher");
const sendButton = document.getElementById("send-button");
const userInputField = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

// Backend server URL
const BACKEND_URL = "http://localhost:3000";

// Open chat popup
function openChatPopup() {
  chatPopup?.classList.remove("hidden");
  chatBackdrop?.classList.remove("hidden");
  chatLauncher?.classList.add("hidden");
  userInputField?.focus();
}

// Close chat popup
function closeChatPopup() {
  chatPopup?.classList.add("hidden");
  chatBackdrop?.classList.add("hidden");
  chatLauncher?.classList.remove("hidden");
}

// Event listeners for popup controls
chatBackdrop?.addEventListener("click", closeChatPopup);
sendButton?.addEventListener("click", sendMessage);

userInputField?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    sendMessage();
  }
});

// Send message to Gemini API
async function sendMessage() {
  const userMessage = userInputField?.value?.trim();

  // Prevent empty messages
  if (!userMessage) {
    return;
  }

  // Display user message
  displayUserMessage(userMessage);
  userInputField.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;

  // Show loading indicator
  const loadingId = `loading-${Date.now()}`;
  chatBox.insertAdjacentHTML(
    "beforeend",
    `
    <div id="${loadingId}" class="flex justify-start">
      <div class="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-yellow-50 to-red-50 p-3 shadow max-w-[70%] border border-yellow-100">
        <div class="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm">
          <div class="h-3.5 w-3.5 rounded-full bg-yellow-500 animate-pulse"></div>
        </div>
        <div class="text-slate-700">Professor Pikachu is thinking... ⚡</div>
      </div>
    </div>
  `
  );
  chatBox.scrollTop = chatBox.scrollHeight;

  try {
    // Call Gemini API
    const aiReply = await callGeminiAPI(userMessage);
    
    // Remove loading indicator
    document.getElementById(loadingId)?.remove();

    // Display AI response
    displayBotMessage(aiReply);
  } catch (error) {
    // Remove loading indicator
    document.getElementById(loadingId)?.remove();

    // Display error message
    displayErrorMessage(error.message);
  }

  // Auto-scroll to bottom
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Call secure backend server to handle Gemini API
async function callGeminiAPI(userMessage) {
  try {
    // Make request to backend server
    const response = await fetch(`${BACKEND_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: userMessage }),
    });

    // Parse response
    const data = await response.json();

    // Check for API errors
    if (!response.ok) {
      const errorMessage = data?.error || "Server request failed";
      throw new Error(errorMessage);
    }

    // Extract AI reply from backend response
    const aiReply = data?.reply || "Sorry, I couldn't generate a response. Please try again.";

    if (!aiReply || aiReply.trim() === "") {
      throw new Error("Empty response from server");
    }

    return aiReply;
  } catch (error) {
    console.error("Backend Error:", error);
    
    // Check if server is running
    if (error.message.includes("Failed to fetch")) {
      throw new Error("Cannot connect to server. Make sure server.js is running (npm start)");
    }
    
    throw new Error(
      error.message || "Failed to get response from Professor Pikachu"
    );
  }
}

// Display user message in chat
function displayUserMessage(message) {
  const messageHTML = `
    <div class="flex justify-end">
      <div class="bg-blue-500 text-white p-3 rounded-2xl max-w-[70%] break-words">
        ${escapeHtml(message)}
      </div>
    </div>
  `;
  chatBox?.insertAdjacentHTML("beforeend", messageHTML);
}

// Display bot message in chat
function displayBotMessage(message) {
  const messageHTML = `
    <div class="flex justify-start">
      <div class="bg-white p-4 rounded-3xl shadow-sm border border-yellow-100 max-w-[75%] text-slate-900 break-words">
        ${escapeHtml(message)}
      </div>
    </div>
  `;
  chatBox?.insertAdjacentHTML("beforeend", messageHTML);
}

// Display error message in chat
function displayErrorMessage(errorText) {
  const messageHTML = `
    <div class="flex justify-start">
      <div class="bg-red-100 p-4 rounded-3xl shadow-sm border border-red-200 max-w-[75%] text-red-700 break-words">
        ⚠️ Error: ${escapeHtml(errorText)}
      </div>
    </div>
  `;
  chatBox?.insertAdjacentHTML("beforeend", messageHTML);
}

// Escape HTML to prevent XSS attacks
function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (char) => map[char]);
}