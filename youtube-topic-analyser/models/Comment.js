export default class Comment {
  constructor(commentId, commentText, commentLikes, timestampScraped, videoId) {
    this.commentId = commentId;
    this.commentText = commentText;
    this.commentLikes = commentLikes;
    this.timestampScraped = timestampScraped;
    this.videoId = videoId;
    this.signalWeight = this.calculateSignalWeight();
  }

  calculateSignalWeight() {
    const likeWeight = Math.log10(this.commentLikes + 1);
    const lengthWeight = Math.min(this.commentText.length / 100, 2);
    return Number((likeWeight + lengthWeight).toFixed(2));
  }
}