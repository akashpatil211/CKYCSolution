
const fs = require('fs');
const { PDFParse } = require('pdf-parse');

async function extractPdfText(pdfPath) {
    const pdfData = fs.readFileSync(pdfPath);
    const parser = new PDFParse({ data: pdfData });

    try {
        const result = await parser.getText();
        return result.text;
    } finally {
        await parser.destroy();
    }
}

module.exports = { extractPdfText };