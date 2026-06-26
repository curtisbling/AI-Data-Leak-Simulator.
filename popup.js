document.addEventListener("DOMContentLoaded", function () {

    const reportDiv = document.getElementById("report");
    const button = document.getElementById("generateReport");

    chrome.storage.local.get("latestReport", function (data) {

        if (data.latestReport) {

            const report = data.latestReport;

            reportDiv.innerHTML = `
                <b>Website:</b> ${report.website}<br>
                <b>Detected:</b> ${report.detectedType}<br>
                <b>Risk Level:</b> ${report.riskLevel}<br>
                <b>Score:</b> ${report.score}<br>
                <b>Time:</b> ${report.timestamp}
            `;

            button.addEventListener("click", function () {
                generatePDF(report);
            });

        }

    });

});