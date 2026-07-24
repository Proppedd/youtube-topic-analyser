export default class OpenAIClient {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.apiUrl = "https://api.openai.com/v1/chat/completions";
  }

  async analyseTopics(comments) {
    const commentTexts = comments.map(comment => comment.commentText).join("\n");

    const prompt = `
    Analyze the following YouTube comments and identify the top discussed topics.
    Return a JSON array with objects containing:
    - topicLabel
    - relevantComments (array of comment texts)

    Comments:
    ${commentTexts}
    `;

    const response = await fetch(this.apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a topic extraction assistant."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.3
      })
    });

    const data = await response.json();
    return JSON.parse(data.choices[0].message.content);
  }
}