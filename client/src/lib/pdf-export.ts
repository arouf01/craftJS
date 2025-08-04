import { SerializedNodes } from "@craftjs/core";

export const exportToPDF = async (nodes: SerializedNodes) => {
  try {
    // This would integrate with jsPDF or similar library
    // For now, we'll create a simple implementation using the browser's print functionality
    
    // Create a new window with the invoice content
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      throw new Error('Could not open print window');
    }

    // Generate HTML content from the nodes
    const htmlContent = generateHTMLFromNodes(nodes);
    
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice</title>
          <style>
            body { 
              font-family: 'Inter', Arial, sans-serif; 
              margin: 0; 
              padding: 20px; 
              color: #1e293b;
            }
            .invoice-container {
              max-width: 800px;
              margin: 0 auto;
              background: white;
              padding: 40px;
            }
            table { 
              width: 100%; 
              border-collapse: collapse; 
              margin: 20px 0;
            }
            th, td { 
              border: 1px solid #e2e8f0; 
              padding: 12px; 
              text-align: left; 
            }
            th { 
              background-color: #f1f5f9; 
              font-weight: 600;
            }
            .text-right { text-align: right; }
            .font-bold { font-weight: bold; }
            .text-2xl { font-size: 1.5rem; }
            .text-3xl { font-size: 1.875rem; }
            .mb-2 { margin-bottom: 0.5rem; }
            .mb-4 { margin-bottom: 1rem; }
            .mb-6 { margin-bottom: 1.5rem; }
            .mb-8 { margin-bottom: 2rem; }
            .border-b { border-bottom: 1px solid #e2e8f0; }
            .pb-6 { padding-bottom: 1.5rem; }
            .pt-6 { padding-top: 1.5rem; }
            @media print {
              body { margin: 0; }
              .invoice-container { padding: 0; box-shadow: none; }
            }
          </style>
        </head>
        <body>
          <div class="invoice-container">
            ${htmlContent}
          </div>
        </body>
      </html>
    `);
    
    printWindow.document.close();
    
    // Wait for content to load, then print
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 250);
    
  } catch (error) {
    console.error('Error exporting to PDF:', error);
    throw error;
  }
};

const generateHTMLFromNodes = (nodes: SerializedNodes): string => {
  // This is a simplified implementation
  // In a real application, you would traverse the nodes and generate HTML accordingly
  
  return `
    <div class="border-b pb-6 mb-6">
      <div style="display: flex; justify-content: space-between; align-items: start;">
        <div>
          <h1 class="text-2xl font-bold mb-2">ACME Corporation</h1>
          <div style="font-size: 0.875rem; color: #64748b;">
            <p>123 Business Ave, Suite 100</p>
            <p>New York, NY 10001</p>
            <p>Phone: (555) 123-4567</p>
            <p>Email: hello@acmecorp.com</p>
          </div>
        </div>
        <div class="text-right">
          <h2 class="text-3xl font-bold mb-2" style="color: #2563eb;">INVOICE</h2>
          <div style="font-size: 0.875rem; color: #64748b;">
            <p><strong>Invoice #:</strong> INV-2024-001</p>
            <p><strong>Date:</strong> March 15, 2024</p>
            <p><strong>Due Date:</strong> April 15, 2024</p>
          </div>
        </div>
      </div>
    </div>
    
    <div class="mb-8">
      <h3 style="font-size: 0.875rem; font-weight: 600; margin-bottom: 0.5rem;">BILL TO:</h3>
      <div style="font-size: 0.875rem;">
        <p style="font-weight: 500;">John Smith</p>
        <p>Smith & Associates</p>
        <p>456 Client Street</p>
        <p>Los Angeles, CA 90210</p>
        <p>john@smithassociates.com</p>
      </div>
    </div>
    
    <table>
      <thead>
        <tr>
          <th>Description</th>
          <th class="text-right">Qty</th>
          <th class="text-right">Rate</th>
          <th class="text-right">Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Web Development Services</td>
          <td class="text-right">40</td>
          <td class="text-right">$150.00</td>
          <td class="text-right">$6,000.00</td>
        </tr>
        <tr>
          <td>UI/UX Design</td>
          <td class="text-right">20</td>
          <td class="text-right">$120.00</td>
          <td class="text-right">$2,400.00</td>
        </tr>
      </tbody>
    </table>
    
    <div style="display: flex; justify-content: flex-end; margin-bottom: 2rem;">
      <div style="width: 250px;">
        <table style="margin: 0;">
          <tr>
            <td style="border: 1px solid #e2e8f0; padding: 8px;">Subtotal:</td>
            <td style="border: 1px solid #e2e8f0; padding: 8px;" class="text-right">$8,400.00</td>
          </tr>
          <tr>
            <td style="border: 1px solid #e2e8f0; padding: 8px;">Tax (8.5%):</td>
            <td style="border: 1px solid #e2e8f0; padding: 8px;" class="text-right">$714.00</td>
          </tr>
          <tr style="background-color: #f1f5f9; font-weight: 600;">
            <td style="border: 1px solid #e2e8f0; padding: 12px;">Total:</td>
            <td style="border: 1px solid #e2e8f0; padding: 12px;" class="text-right">$9,114.00</td>
          </tr>
        </table>
      </div>
    </div>
    
    <div class="border-b pt-6">
      <h3 style="font-size: 0.875rem; font-weight: 600; margin-bottom: 0.5rem;">PAYMENT TERMS</h3>
      <div style="font-size: 0.875rem; color: #64748b;">
        <p>Payment is due within 30 days of invoice date. Late payments may be subject to a 1.5% monthly service charge.</p>
        <p style="margin-top: 0.5rem;">Thank you for your business!</p>
      </div>
    </div>
  `;
};
