import { SerializedNodes } from "@craftjs/core";

export const getDefaultInvoiceLayout = (): SerializedNodes => {
  return {
    "ROOT": {
      "type": {
        "resolvedName": "InvoiceCanvas"
      },
      "isCanvas": true,
      "props": {},
      "displayName": "Invoice Canvas",
      "custom": {},
      "hidden": false,
      "nodes": ["companyInfo", "invoiceTitle", "billTo", "itemsTable", "totalsSection", "notesSection"],
      "linkedNodes": {},
      "parent": null
    },
    "companyInfo": {
      "type": {
        "resolvedName": "CompanyInfo"
      },
      "isCanvas": false,
      "props": {
        "companyName": "ACME Corporation",
        "address1": "123 Business Ave, Suite 100",
        "address2": "New York, NY 10001",
        "phone": "(555) 123-4567",
        "email": "hello@acmecorp.com"
      },
      "displayName": "Company Info",
      "custom": {},
      "parent": "ROOT",
      "hidden": false,
      "nodes": [],
      "linkedNodes": {}
    },
    "invoiceTitle": {
      "type": {
        "resolvedName": "InvoiceTitle"
      },
      "isCanvas": false,
      "props": {
        "invoiceNumber": "INV-2024-001",
        "date": "March 15, 2024",
        "dueDate": "April 15, 2024"
      },
      "displayName": "Invoice Title",
      "custom": {},
      "parent": "ROOT",
      "hidden": false,
      "nodes": [],
      "linkedNodes": {}
    },
    "billTo": {
      "type": {
        "resolvedName": "BillTo"
      },
      "isCanvas": false,
      "props": {
        "clientName": "John Smith",
        "company": "Smith & Associates",
        "address": "456 Client Street",
        "city": "Los Angeles, CA 90210",
        "email": "john@smithassociates.com"
      },
      "displayName": "Bill To",
      "custom": {},
      "parent": "ROOT",
      "hidden": false,
      "nodes": [],
      "linkedNodes": {}
    },
    "itemsTable": {
      "type": {
        "resolvedName": "ItemsTable"
      },
      "isCanvas": false,
      "props": {
        "items": [
          { "description": "Web Development Services", "quantity": 40, "rate": 150, "amount": 6000 },
          { "description": "UI/UX Design", "quantity": 20, "rate": 120, "amount": 2400 }
        ]
      },
      "displayName": "Items Table",
      "custom": {},
      "parent": "ROOT",
      "hidden": false,
      "nodes": [],
      "linkedNodes": {}
    },
    "totalsSection": {
      "type": {
        "resolvedName": "TotalsSection"
      },
      "isCanvas": false,
      "props": {
        "subtotal": 8400,
        "taxRate": 8.5,
        "taxAmount": 714,
        "total": 9114
      },
      "displayName": "Totals Section",
      "custom": {},
      "parent": "ROOT",
      "hidden": false,
      "nodes": [],
      "linkedNodes": {}
    },
    "notesSection": {
      "type": {
        "resolvedName": "NotesSection"
      },
      "isCanvas": false,
      "props": {
        "title": "PAYMENT TERMS",
        "content": "Payment is due within 30 days of invoice date. Late payments may be subject to a 1.5% monthly service charge.\n\nThank you for your business!"
      },
      "displayName": "Notes & Terms",
      "custom": {},
      "parent": "ROOT",
      "hidden": false,
      "nodes": [],
      "linkedNodes": {}
    }
  };
};

export const generateInvoiceNumber = (): string => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  
  return `INV-${year}${month}${day}-${random}`;
};

export const calculateInvoiceTotals = (items: Array<{ quantity: number; rate: number }>, taxRate: number = 0) => {
  const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.rate), 0);
  const taxAmount = subtotal * (taxRate / 100);
  const total = subtotal + taxAmount;
  
  return {
    subtotal,
    taxAmount,
    total
  };
};
