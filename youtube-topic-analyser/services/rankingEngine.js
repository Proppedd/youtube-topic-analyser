export default class RankingEngine {
  static rankTopics(topics) {
    topics.sort((a, b) => b.topicScore - a.topicScore);

    topics.forEach((topic, index) => {
      topic.topicRank = index + 1;
    });

    return topics;
  }
}