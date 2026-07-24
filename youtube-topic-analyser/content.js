import YouTubeExtractor from "./services/youtubeExtractor.js";

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "extractComments") {
    YouTubeExtractor.extractComments().then(comments => {
      sendResponse({ comments });
    });
    return true;
  }
});