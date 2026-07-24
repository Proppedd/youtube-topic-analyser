import Topic from "../models/Topic.js";
import OpenAIClient from "./openaiClient.js";

export default class AIAnalysisEngine {
  constructor(apiKey) {
    this.client = new OpenAIClient(apiKey);
  }

  async extractTopics(comments) {
    const aiTopics = await this.client.analyseTopics(comments);

    return aiTopics.map(aiTopic => {
      const topic = new Topic(aiTopic.topicLabel);

      comments.forEach(comment => {
        if (aiTopic.relevantComments.includes(comment.commentText)) {
          topic.addComment(comment);
        }
      });

      topic.calculateScore();
      return topic;
    });
  }
}