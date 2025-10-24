import puppeteer from "puppeteer";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { dirname } from "path";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Function to read API definitions from routes folder
const getApiDefinitions = async () => {
  const routesPath = path.resolve(__dirname, "../routes");
  const apiDefinitions = [];

  const files = fs.readdirSync(routesPath);
  for (const file of files) {
    if (path.extname(file) === ".js") {
      // Ensure only JavaScript files are imported
      const filePath = path.join(routesPath, file);
      const fileUrl = pathToFileURL(filePath).href;
      const route = await import(fileUrl);

      // Assuming each route file exports an array of API definitions
      if (Array.isArray(route.default)) {
        apiDefinitions.push(...route.default);
      }
    }
  }

  return apiDefinitions;
};

export const downloadApiDocsPdf = async (req, res, next) => {
  let browser;
  try {
    const apiDefinitions = await getApiDefinitions();
    console.log("API Definitions:", apiDefinitions); // Log API definitions for debugging

    browser = await puppeteer.launch();
    const page = await browser.newPage();

    // Create a detailed HTML content for the API documentation
    let htmlContent = `
      <html>
        <head>
          <title>API Documentation</title>
          <style>
            body { font-family: Arial, sans-serif; }
            h1, h2, h3 { color: #333; }
            pre { background: #f4f4f4; padding: 10px; border-radius: 5px; }
          </style>
        </head>
        <body>
          <h1>API Documentation</h1>
    `;

    apiDefinitions.forEach((api) => {
      htmlContent += `
        <h2>Endpoint: ${api.endpoint}</h2>
        <h3>Method: ${api.method}</h3>
        <p>Description: ${api.description}</p>
        <h3>Parameters:</h3>
        <pre>${JSON.stringify(api.parameters, null, 2)}</pre>
        <h3>Response:</h3>
        <pre>${JSON.stringify(api.response, null, 2)}</pre>
      `;
    });

    htmlContent += `
        </body>
      </html>
    `;

    console.log("HTML Content:", htmlContent); // Log HTML content for debugging

    await page.setContent(htmlContent, { waitUntil: "networkidle0" });

    // Ensure all details are included in the PDF
    const pdfPath = path.resolve(__dirname, "../../api-docs.pdf");
    await page.pdf({
      path: pdfPath,
      format: "A4",
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate:
        '<div style="font-size:10px; text-align:center; width:100%;"><span class="title"></span></div>',
      footerTemplate:
        '<div style="font-size:10px; text-align:center; width:100%;"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
      margin: {
        top: "40px",
        bottom: "40px"
      },
      preferCSSPageSize: true // Ensure APIs are clickable
    });

    await browser.close();

    res.download(pdfPath, "api-docs.pdf", (err) => {
      if (err) {
        next(err);
      }
    });
  } catch (error) {
    if (browser) {
      await browser.close();
    }
    console.error("Error generating PDF:", error);
    next(error);
  }
};
