export function calculateRisk(type) {

    const scores = {
        email: 20,
        awsKey: 95
    };

    const score = scores[type] || 10;

    let level = "LOW";

    if (score >= 80) level = "HIGH";
    else if (score >= 50) level = "MEDIUM";

    return {
        score: score,
        level: level
    };
}