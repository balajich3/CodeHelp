CodeHelp Chrome Extension

CodeHelp is a smart Chrome extension designed to boost your coding efficiency on LeetCode. It doesn’t just provide solutions — it helps you think critically, learn multiple approaches, and improve problem-solving skills. Whether you’re a beginner or an advanced programmer, CodeHelp is your coding companion.

✨ Key Features

Summarize – Quickly understand the problem with a concise summary.

Hints – Get meaningful hints that guide your solution.

Brute Force – Explore a straightforward solution approach.

Optimal Solution – Learn the most efficient way to solve the problem.

Java Code Output – Brute force and optimal solutions are provided in Java.

These tools are designed to enhance your learning without just giving away the answer.

🛠 How It Works

CodeHelp extracts the problem text from the current LeetCode page.

Sends your request to the Gemini API to generate explanations or code.

Displays results directly in the popup window for easy reading and learning.

CodeHelp focuses on learning and understanding, not just providing answers.

🚀 Installation Steps

Clone the repository or download it:

git clone https://github.com/yourusername/CodeHelp-Chrome-Extension.git


Open Chrome → go to chrome://extensions/

Enable Developer mode (top-right)

Click Load unpacked → select your CodeHelp project folder

The CodeHelp icon appears in the Chrome toolbar

🔑 Setting Up Your API Key

Click the CodeHelp icon → it will prompt you if the API key is not set.

Or go to Details → Extension options → paste your Google Gemini API key.

Click Save → success message appears.

Without a valid API key, CodeHelp cannot generate hints or solutions.

🖥 Usage Guide

Open any LeetCode problem in your Chrome browser.

Click the CodeHelp icon in the toolbar.

Choose any of the four buttons:

Summarize → Get a concise summary

Hint → Get helpful hints

Brute Force → See brute force solution in Java

Optimal Solution → See optimal solution in Java

Results appear in the popup window.

🛠 Technologies Used

Chrome Extension APIs – For popup, storage, and content scripts

JavaScript – Extension logic

HTML & CSS – Popup and options UI

Gemini API – Generates hints, explanations, and code

JSON – Manifest configuration

🤝 Contributing

Fork the repository

Submit bug reports, feature requests, or pull requests

Enhance UI, add more languages, or optimize performance

📌 Notes

Cost: Gemini API usage may incur charges — check your Google Cloud billing.

Safety: Keep your API key private. If compromised, regenerate it in Google AI.

Supported Pages: Works only on LeetCode problem pages.