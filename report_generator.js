function generatePDF(reportData) {

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    doc.text("AI DATA LEAK DETECTION REPORT", 20, 20);

    doc.text("Website: " + reportData.website, 20, 40);
    doc.text("Detected Type: " + reportData.detectedType, 20, 50);
    doc.text("Risk Level: " + reportData.riskLevel, 20, 60);
    doc.text("Score: " + reportData.score, 20, 70);
    doc.text("Timestamp: " + reportData.timestamp, 20, 80);

    doc.text("Recommendation:", 20, 100);
    doc.text("Avoid sharing sensitive credentials with AI tools.", 20, 110);

    doc.save("AI_Data_Leak_Report.pdf");

}

window.generatePDF = generatePDF;