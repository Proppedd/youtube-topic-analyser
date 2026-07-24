/**
 * Calculates the value of a YouTube comment.
 *
 * Formula:
 * Signal Weight = (likes × 2) + (length / 100)
 *
 * These values can be increased or decreased to change how likes or
 * comment length influence the ranking.
 */

export function calculateSignalWeight(commentText, commentLikes) {

    const likes = Number(commentLikes) || 0;
    const length = commentText.length;

    const signalWeight = (likes * 2) + (length / 100);

    return Number(signalWeight.toFixed(2));

}