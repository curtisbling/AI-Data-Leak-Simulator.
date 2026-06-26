export function detectSensitiveData(text) {

    const patterns = {
        email: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i,
        awsKey: /AKIA[0-9A-Z]{16}/
    };

    for (let type in patterns) {
        if (patterns[type].test(text)) {
            return { detected: true, type: type };
        }
    }

    return { detected: false };
}