⚠️ IMPORTANT: This is NOT an open-source repository.

The source code is publicly visible for transparency and demonstration purposes only.
You are NOT allowed to use, copy, modify, distribute, or reuse any part of this code.

All rights are reserved by the author.

---

# 📡 Realtime Chat App (Node.js + Express + Socket.IO)

A simple realtime chat application built using **Node.js**, **Express**, and **Socket.IO**.  
Users can enter a username, send messages, and see live updates from all connected clients in real time.

## 🚀 Features
- 🔌 **Realtime Communication**: Low-latency bi-directional messaging with Socket.IO
- 👤 **Custom Display Names**: Send messages with a custom or anonymous username
- 🟢 **Live Message Feed**: Real-time auto-appending chat box
- ⌨️ **Keyboard Shortcuts**: Send messages easily by pressing `Enter`
- 🖥 **Lightweight Frontend**: Pure vanilla HTML and JavaScript
- 🧩 **Express Backend**: Fast and minimal static file serving and WebSocket handling

## 📁 Project Structure
```
simple_message_app/
├── index.html        # Frontend chat interface & client script
├── socket.js         # Express server & Socket.IO backend
├── package.json      # Project dependencies & scripts
├── package-lock.json # Dependency lockfile
├── .gitignore        # Git ignore rules
├── README.md         # Project documentation & disclaimer
└── LICENSE           # Proprietary license terms
```

## 🛠 Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- `npm` (bundled with Node.js)

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/CaesarRapose/simple_message_app.git
cd simple_message_app
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Start the server
```bash
npm start
```
*(Alternatively: `node socket.js`)*

### 4️⃣ Open the application
Navigate to your browser at:
```
http://localhost:3000
```

## 🧩 Dependencies
- **[express](https://www.npmjs.com/package/express)**: Fast, minimalist web framework for Node.js
- **[socket.io](https://www.npmjs.com/package/socket.io)**: Real-time, bidirectional, event-based communication
- **[ws](https://www.npmjs.com/package/ws)**: Simple to use, blazing fast WebSocket client and server library

## 📄 License
This project is proprietary and all rights are reserved. For the full legal notice and restrictions, see the [LICENSE](LICENSE) file.

Permission requests: [caesar.a.rapose@gmail.com](mailto:caesar.a.rapose@gmail.com)
