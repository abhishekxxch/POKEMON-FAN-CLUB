# 🎮 Pokémon AI Chatbot Setup Guide

## ✅ Security Improvements

Your chatbot is now **fully secured**:
- ✅ API key is **protected in .env** (not exposed in frontend)
- ✅ Backend server handles all Gemini API calls
- ✅ Frontend only communicates with your backend
- ✅ No sensitive data in browser console

## 📦 Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

## 🚀 Running the Chatbot

### Terminal 1 - Start the Backend Server:
```bash
npm start
```

You should see:
```
🎮 Pokémon Chatbot Server running on http://localhost:3000
✅ API key is securely protected in .env
```

### Terminal 2 - Open the Website:
1. Open `index.html` in your browser
2. Click the 💬 button
3. Chat with Professor Pikachu! ⚡

## �️ Tools and Technologies

- **Programming Languages:**
  - `JavaScript` 🟨
  - `HTML` 🌐
  - `CSS` 🎨
- **Backend:** `Node.js` with `Express` 🚀
- **Styling:** `Tailwind CSS` 💠
- **AI API:** Google Gemini 2.0 Flash ☁️
- **Environment:** `dotenv` for secure API key storage 🔐
- **Browser tooling:** standard web APIs and fetch

## 📁 File Structure

```
tailwind/
├── server.js          # 🔒 Backend server (handles API calls)
├── script.js          # Frontend JavaScript (calls backend)
├── index.html         # Main website
├── .env               # 🔒 API key (not exposed)
├── package.json       # Dependencies
└── src/
    └── output.css    # Tailwind CSS
```

## 🔐 How Security Works

1. **Frontend** (`script.js`) calls `http://localhost:3000/chat`
2. **Backend** (`server.js`) receives request with user message
3. **Backend** uses `.env` API key to call Gemini API securely
4. **Backend** returns AI response to frontend
5. **Frontend** displays response in chat

**API key never leaves your server! ✅**

## 🆘 Troubleshooting

### "Cannot connect to server" Error?
- Make sure `npm start` is running in another terminal
- Check that port 3000 is not blocked

### API key not working?
- Verify `.env` file contains: `GEMINI_API_KEY=your_key_here`
- Restart the server after changing `.env`

### Port 3000 already in use?
- Edit `server.js` line 5 and change `const PORT = 3000;` to another port (e.g., 5000)
- Update `script.js` line 11: `const BACKEND_URL = "http://localhost:5000";`

## ✨ Features

- 🎮 Professional Pokémon chat interface
- ⚡ Real-time AI responses with Professor Pikachu personality
- 🔒 Secure backend API handling
- 📱 Responsive design with Tailwind CSS
- 💬 Auto-scrolling chat with loading indicator
- ❌ Error handling with user-friendly messages

## 🎯 Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Start server: `npm start`
3. ✅ Open `index.html` in browser
4. ✅ Start chatting!

---

**Your Pokémon chatbot is now secure and production-ready! 🚀**
