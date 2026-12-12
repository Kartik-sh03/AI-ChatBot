# 🤖 AI Chatbot Using Python & Flask

A simple, interactive web-based AI chatbot developed using **Python, Flask, HTML, CSS, and JavaScript**.

This project connects a frontend chat interface with a Python Flask backend using HTTP requests and JSON communication.

## ✨ Features

- Interactive chatbot interface
- User and bot message display
- Message submission without page reload
- Flask backend integration
- JavaScript Fetch API
- JSON-based request and response handling
- Basic error handling
- Dark-themed user interface

## 🛠️ Technologies Used

- Python
- Flask
- HTML5
- CSS3
- JavaScript
- Fetch API
- JSON

## 📂 Project Structure

```text
AI-Chatbot-Using-Flask/
│
├── app.py
├── templates/
│   └── index.html
├── static/
│   ├── style.css
│   └── script.js
├── requirements.txt
└── README.md
```

## ⚙️ How It Works

1. User enters a message in the chat interface.
2. JavaScript captures the input.
3. Fetch API sends a POST request to the Flask `/chat` endpoint.
4. Flask receives the message in JSON format.
5. Backend processes the request.
6. Flask returns a JSON response.
7. JavaScript displays the response in the chat window.

## 🚀 Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/AI-Chatbot-Using-Flask.git
```

**2. Navigate into the project**

```bash
cd AI-Chatbot-Using-Flask
```

**3. Create a virtual environment**

```bash
python -m venv venv
```

**4. Activate the environment (Windows)**

```bash
venv\Scripts\activate
```

**5. Install dependencies**

```bash
pip install flask requests
```

**6. Run the application**

```bash
python app.py
```

**7. Open in your browser**

```text
http://127.0.0.1:5000
```

## 📚 Key Learning Outcomes

- Flask application development
- Backend routing and HTTP requests
- Frontend-backend integration
- JavaScript DOM manipulation
- Fetch API and asynchronous operations
- JSON data exchange
- Debugging application errors

## 🔮 Future Improvements

- Local LLM integration using Ollama
- Conversation memory
- Chat history
- Typing indicators
- Voice input and output
- Improved error handling

## 👨‍💻 Author

**Kartik Sharma**

Computer Science & Engineering

- GitHub: [Kartik-sh03](https://github.com/Kartik-sh03)
- LinkedIn: [Kartik Sharma](https://www.linkedin.com/in/kartik-sharma-819b3a228/)

---

⭐ Built as a hands-on project to strengthen Python backend development and AI application development skills.
