import { detectSensitiveData } from "./detector.js";
import { calculateRisk } from "./risk_engine.js";

console.log("Background service worker running");

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

    console.log("Message received:", message);

    if (message.type === "CHECK_DATA") {

        const result = detectSensitiveData(message.content);

        if (result.detected) {

            const risk = calculateRisk(result.type);

            const reportData = {
                website: message.url,
                detectedType: result.type,
                riskLevel: risk.level,
                score: risk.score,
                timestamp: new Date().toLocaleString()
            };

            chrome.storage.local.set({ latestReport: reportData });

            console.log("Leak stored:", reportData);

        }

    }

});