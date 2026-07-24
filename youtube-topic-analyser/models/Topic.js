export default class Topic {
  constructor(topicLabel) {
    this.topicLabel = topicLabel;
    this.topicScore = 0;
    this.topicRank = 0;
    this.topicFrequency = 0;
    this.exampleComment = "";
    this.aiModelUsed = "gpt-4o-mini";
    this.comments = [];
  }

  addComment(comment) {
    this.comments.push(comment);
    this.topicFrequency++;
  }

  calculateScore() {
    const totalSignal = this.comments.reduce(
      (sum, comment) => sum + comment.signalWeight,
      0
    );

    this.topicScore = Number(
      (
        this.topicFrequency * 2 +
        totalSignal
      ).toFixed(2)
    );

    if (this.comments.length > 0) {
      this.exampleComment = this.comments[0].commentText.slice(0, 200);
    }
  }
}