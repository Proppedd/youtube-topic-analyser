import Comment from "../models/Comment.js";

export default class YouTubeExtractor {
  static parseLikes(likesText) {
    if (!likesText) return 0;

    likesText = likesText.replace(",", "").trim();

    if (likesText.includes("K")) {
      return Math.round(parseFloat(likesText) * 1000);
    }
    if (likesText.includes("M")) {
      return Math.round(parseFloat(likesText) * 1000000);
    }

    return parseInt(likesText) || 0;
  }

  static async extractComments() {
    const comments = [];
    const commentElements = document.querySelectorAll("ytd-comment-thread-renderer");
    const videoId = new URLSearchParams(window.location.search).get("v");

    commentElements.forEach((element, index) => {
      const textElement = element.querySelector("#content-text");
      const likesElement = element.querySelector("#vote-count-middle");

      if (textElement) {
        const commentText = textElement.innerText.trim();
        const likesText = likesElement ? likesElement.innerText.trim() : "0";
        const commentLikes = this.parseLikes(likesText);

        comments.push(
          new Comment(
            `comment_${index}`,
            commentText,
            commentLikes,
            new Date().toISOString(),
            videoId
          )
        );
      }
    });

    return comments;
  }
}