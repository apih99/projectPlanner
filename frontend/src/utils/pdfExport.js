import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * Export the project plan to PDF with proper formatting
 * @param {string} projectPlan - The project plan content (markdown/text)
 * @param {string} projectName - The name of the project
 */
export const exportToPDF = async (projectPlan, projectName) => {
  try {
    // Get the rendered markdown content from the DOM
    const markdownElement = document.querySelector('.plan-document .markdown-content');
    
    if (!markdownElement) {
      throw new Error('Could not find the project plan content');
    }

    // Create a temporary container for PDF rendering
    const pdfContainer = document.createElement('div');
    pdfContainer.style.position = 'absolute';
    pdfContainer.style.left = '-9999px';
    pdfContainer.style.width = '750px'; // Slightly wider for better use of space
    pdfContainer.style.padding = '50px 60px'; // Better margins
    pdfContainer.style.backgroundColor = '#ffffff';
    pdfContainer.style.color = '#000000';
    pdfContainer.style.fontFamily = 'Arial, sans-serif';
    
    // Clone the content
    const clonedContent = markdownElement.cloneNode(true);
    
    // Apply simple, clean PDF styles
    const style = document.createElement('style');
    style.textContent = `
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      
      .markdown-content {
        font-family: Arial, sans-serif;
        font-size: 13px;
        line-height: 1.7;
        color: #000000;
      }
      
      .markdown-content h1 {
        font-size: 26px;
        font-weight: bold;
        color: #000000;
        margin: 24px 0 12px 0;
        border-bottom: 3px solid #000000;
        padding-bottom: 8px;
        page-break-after: avoid;
        page-break-inside: avoid;
      }
      
      .markdown-content h2 {
        font-size: 22px;
        font-weight: bold;
        color: #000000;
        margin: 20px 0 10px 0;
        page-break-after: avoid;
        page-break-inside: avoid;
      }
      
      .markdown-content h3 {
        font-size: 18px;
        font-weight: bold;
        color: #000000;
        margin: 16px 0 8px 0;
        page-break-after: avoid;
        page-break-inside: avoid;
      }
      
      .markdown-content h4 {
        font-size: 15px;
        font-weight: bold;
        color: #000000;
        margin: 14px 0 7px 0;
        page-break-after: avoid;
      }
      
      .markdown-content p {
        font-size: 13px;
        margin: 0 0 12px 0;
        text-align: justify;
        color: #000000;
        line-height: 1.7;
        orphans: 3;
        widows: 3;
      }
      
      .markdown-content ul,
      .markdown-content ol {
        margin: 0 0 12px 25px;
        padding-left: 20px;
      }
      
      .markdown-content li {
        font-size: 13px;
        margin-bottom: 6px;
        color: #000000;
        line-height: 1.6;
      }
      
      .markdown-content strong {
        font-weight: bold;
        color: #000000;
      }
      
      .markdown-content em {
        font-style: italic;
        color: #000000;
      }
      
      .markdown-content code {
        background-color: #f5f5f5;
        padding: 3px 6px;
        border-radius: 3px;
        font-family: 'Courier New', monospace;
        font-size: 12px;
        color: #000000;
        border: 1px solid #e0e0e0;
      }
      
      .markdown-content pre {
        background-color: #f5f5f5;
        padding: 12px;
        border-radius: 4px;
        margin: 0 0 12px 0;
        overflow-x: auto;
        border: 1px solid #e0e0e0;
        page-break-inside: avoid;
      }
      
      .markdown-content pre code {
        background: none;
        padding: 0;
        border: none;
      }
      
      .markdown-content table {
        width: 100%;
        border-collapse: collapse;
        margin: 0 0 12px 0;
        page-break-inside: avoid;
      }
      
      .markdown-content th,
      .markdown-content td {
        border: 1px solid #333333;
        padding: 10px;
        text-align: left;
        font-size: 12px;
        line-height: 1.5;
      }
      
      .markdown-content th {
        background-color: #f0f0f0;
        font-weight: bold;
        color: #000000;
      }
      
      .markdown-content hr {
        border: none;
        border-top: 2px solid #cccccc;
        margin: 20px 0;
        page-break-after: avoid;
      }
      
      .markdown-content blockquote {
        border-left: 4px solid #333333;
        padding-left: 20px;
        margin: 0 0 12px 10px;
        font-style: italic;
        color: #333333;
      }
    `;
    
    pdfContainer.appendChild(style);
    pdfContainer.appendChild(clonedContent);
    document.body.appendChild(pdfContainer);
    
    // Wait for rendering and fonts to load
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Capture as canvas with better quality
    const canvas = await html2canvas(pdfContainer, {
      scale: 2, // High quality
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      windowWidth: pdfContainer.scrollWidth,
      windowHeight: pdfContainer.scrollHeight,
    });
    
    // Remove temporary container
    document.body.removeChild(pdfContainer);
    
    // Create PDF with better quality
    const imgData = canvas.toDataURL('image/png', 1.0);
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    // A4 dimensions
    const pageWidth = 210; // mm
    const pageHeight = 297; // mm
    const margin = 15; // mm - better margins
    
    // Calculate image dimensions to fit page
    const imgWidth = pageWidth - (2 * margin); // 180mm usable width
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    
    // Content area per page
    const pageContentHeight = pageHeight - (2 * margin); // 267mm
    
    let heightLeft = imgHeight;
    let position = margin;
    
    // Add first page
    pdf.addImage(imgData, 'PNG', margin, position, imgWidth, imgHeight);
    heightLeft -= pageContentHeight;
    
    // Add more pages if needed with proper positioning
    while (heightLeft > 0) {
      position = -(imgHeight - heightLeft) + margin;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', margin, position, imgWidth, imgHeight);
      heightLeft -= pageContentHeight;
    }
    
    // Save the PDF
    const fileName = `${projectName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_project_plan.pdf`;
    pdf.save(fileName);
    
    return true;
  } catch (error) {
    console.error('PDF Export Error:', error);
    throw new Error('Failed to export PDF. Please try again.');
  }
};

/**
 * Escape HTML special characters
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
