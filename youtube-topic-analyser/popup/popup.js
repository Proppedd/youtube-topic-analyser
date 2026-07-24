import AIAnalysisEngine from "../services/aiAnalysisEngine.js";
import RankingEngine from "../services/rankingEngine.js";

document.getElementById("analyseBtn").addEventListener("click", async () => {
  const apiKey = document.getElementById("apiKey").value;
  const loading = document.getElementById("loading");
  const results = document.getElementById("results");

  if (!apiKey) {
    alert("Please enter your OpenAI API key");
    return;
  }

  loading.classList.remove("hidden");
  results.innerHTML = "";

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.tabs.sendMessage(tab.id, { action: "extractComments" }, async (response) => {
    const comments = response.comments;

    const aiEngine = new AIAnalysisEngine(apiKey);
    let topics = await aiEngine.extractTopics(comments);

    topics = RankingEngine.rankTopics(topics);

    loading.classList.add("hidden");

    topics.forEach(topic => {
      const card = document.createElement("div");
      card.className = "topic-card";
      card.innerHTML = `
        <h3>#${topic.topicRank}: ${topic.topicLabel}</h3>
        <p><strong>Score:</strong> ${topic.topicScore}</p>
        <p><strong>Frequency:</strong> ${topic.topicFrequency}</p>
        <p><strong>Example:</strong> "${topic.exampleComment}"</p>
      `;
      results.appendChild(card);
    });
  });
});