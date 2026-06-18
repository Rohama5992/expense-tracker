// utils/GeneratePDF.js

const PDFDocument = require("pdfkit");
const fs = require("fs");

/**
 * Generate PDF report for expenses/income/transactions
 * @param {Object} options
 * @param {String} options.title - PDF title
 * @param {Array} options.data - list of records
 * @param {String} options.filePath - output file path
 * @param {String} options.type - "Expense" | "Income" | "Report"
 */
const generatePDF = ({ title, data, filePath, type = "Report" }) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 40 });

      const stream = fs.createWriteStream(filePath);
      doc.pipe(stream);

      // ================= HEADER =================
      doc
        .fontSize(20)
        .text(title || "Financial Report", { align: "center" });

      doc.moveDown();

      doc
        .fontSize(12)
        .text(`Report Type: ${type}`, { align: "left" })
        .text(`Generated At: ${new Date().toLocaleString()}`);

      doc.moveDown();

      // ================= TABLE HEADER =================
      doc
        .fontSize(12)
        .text("------------------------------------------------------------");

      doc
        .fontSize(12)
        .text("Title", 50)
        .text("Amount", 200)
        .text("Category/Source", 300)
        .text("Date", 450);

      doc
        .text("------------------------------------------------------------");

      // ================= DATA =================
      let total = 0;

      data.forEach((item, index) => {
        const date = new Date(item.date).toLocaleDateString();

        doc
          .fontSize(10)
          .text(item.title || "N/A", 50)
          .text(item.amount.toString(), 200)
          .text(item.category || item.source || "N/A", 300)
          .text(date, 450);

        doc.moveDown(0.5);

        total += item.amount;
      });

      doc.moveDown();

      // ================= TOTAL =================
      doc
        .fontSize(14)
        .text("------------------------------------------------------------");

      doc
        .fontSize(14)
        .text(`TOTAL ${type.toUpperCase()}: ${total}`, {
          align: "right",
        });

      doc.end();

      stream.on("finish", () => {
        resolve(filePath);
      });

      stream.on("error", (err) => {
        reject(err);
      });
    } catch (error) {
      reject(error);
    }
  });
};

module.exports = generatePDF;