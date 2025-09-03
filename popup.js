document.addEventListener("DOMContentLoaded", () => {
  const summarizeBtn = document.getElementById("summarize");
  const hintBtn = document.getElementById("hint");
  const bruteBtn = document.getElementById("brute");
  const optimalBtn = document.getElementById("optimal");
  const resultDiv = document.getElementById("result");
  const copyBtn = document.getElementById("copy-btn");

  chrome.storage.sync.get(["geminiApiKey"], ({ geminiApiKey }) => {
    if (!geminiApiKey) {
      resultDiv.textContent = "❌ Please set your API key in extension options.";
      return;
    }

    summarizeBtn.addEventListener("click", () => handleAction("summarize", geminiApiKey, summarizeBtn));
    hintBtn.addEventListener("click", () => handleAction("hint", geminiApiKey, hintBtn));
    bruteBtn.addEventListener("click", () => handleAction("brute", geminiApiKey, bruteBtn));
    optimalBtn.addEventListener("click", () => handleAction("optimal", geminiApiKey, optimalBtn));
  });

  async function handleAction(action, apiKey, button) {
    setLoading(button, true);
    resultDiv.textContent = "⏳ Extracting problem...";

    chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
      chrome.tabs.sendMessage(tab.id, { type: "GET_PROBLEM_TEXT" }, async (response) => {
        if (chrome.runtime.lastError || !response?.text) {
          resultDiv.textContent = "⚠️ Open a LeetCode problem page first.";
          setLoading(button, false);
          return;
        }

        const problemText = response.text;
        let prompt = "";

        switch (action) {
          case "summarize":
            prompt = `Summarize this LeetCode problem:\n\n${problemText}`;
            break;
          case "hint":
            prompt = `Give 3 helpful hints (without revealing full solution):\n\n${problemText}`;
            break;
          case "brute":
            prompt = `Explain a brute force solution with steps for this LeetCode problem, and provide the code in Java with time & space:\n\n${problemText}`;
            break;
          case "optimal":
            prompt = `Explain an optimal approach with complexity analysis in java:\n\n${problemText}`;
            break;
        }

        resultDiv.textContent = "🤖 Thinking...";

        try {
          const apiResponse = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
            }
          );

          const data = await apiResponse.json();
          if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
            resultDiv.textContent = data.candidates[0].content.parts[0].text.trim();
          } else {
            resultDiv.textContent = "⚠️ No response from Gemini. Check console.";
            console.error(data);
          }
        } catch (err) {
          console.error("API Error:", err);
          resultDiv.textContent = "❌ API request failed.";
        } finally {
          setLoading(button, false);
        }
      });
    });
  }

  // Copy button
  copyBtn.addEventListener("click", () => {
    const text = resultDiv.textContent;
    if (text) {
      navigator.clipboard.writeText(text);
      copyBtn.textContent = "✅";
      setTimeout(() => (copyBtn.textContent = "📋"), 1500);
    }
  });

  // Button loading state
  function setLoading(button, isLoading) {
    if (isLoading) {
      button.disabled = true;
      button.textContent = "Loading...";
    } else {
      button.disabled = false;
      button.textContent = button.id.charAt(0).toUpperCase() + button.id.slice(1);
    }
  }
});
