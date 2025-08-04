import { useNode, UserComponent } from "@craftjs/core";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Building, Heading, User, Calendar, Table, Calculator, StickyNote, Type, Minus, PenTool } from "lucide-react";

interface BaseComponentProps {
  children?: React.ReactNode;
  [key: string]: any;
}

// Company Info Component
export const CompanyInfo: UserComponent<BaseComponentProps> = ({ 
  companyName = "ACME Corporation",
  address1 = "123 Business Ave, Suite 100",
  address2 = "New York, NY 10001",
  phone = "(555) 123-4567",
  email = "hello@acmecorp.com"
}) => {
  const { connectors: { connect, drag }, selected } = useNode((state) => ({
    selected: state.events.selected,
  }));

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className={`border-b border-slate-200 pb-6 mb-6 relative group ${selected ? 'selected-component' : ''}`}
    >
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button size="sm" variant="default" className="w-6 h-6 p-0">
          <Building className="w-3 h-3" />
        </Button>
      </div>
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">{companyName}</h1>
          <div className="text-sm text-slate-600">
            <p>{address1}</p>
            <p>{address2}</p>
            <p>Phone: {phone}</p>
            <p>Email: {email}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

CompanyInfo.craft = {
  displayName: "Company Info",
  props: {
    companyName: "ACME Corporation",
    address1: "123 Business Ave, Suite 100",
    address2: "New York, NY 10001",
    phone: "(555) 123-4567",
    email: "hello@acmecorp.com",
  },
  related: {
    settings: CompanyInfoSettings,
  },
};

function CompanyInfoSettings() {
  const { actions: { setProp }, props } = useNode((node) => ({
    props: node.data.props
  }));

  return (
    <div className="space-y-4">
      <div>
        <Label>Company Name</Label>
        <Input 
          value={props.companyName} 
          onChange={(e) => setProp((props: any) => props.companyName = e.target.value)}
          placeholder="Company Name" 
        />
      </div>
      <div>
        <Label>Address Line 1</Label>
        <Input 
          value={props.address1}
          onChange={(e) => setProp((props: any) => props.address1 = e.target.value)}
          placeholder="Address" 
        />
      </div>
      <div>
        <Label>Phone</Label>
        <Input 
          value={props.phone}
          onChange={(e) => setProp((props: any) => props.phone = e.target.value)}
          placeholder="Phone" 
        />
      </div>
      <div>
        <Label>Email</Label>
        <Input 
          value={props.email}
          onChange={(e) => setProp((props: any) => props.email = e.target.value)}
          placeholder="Email" 
        />
      </div>
    </div>
  );
}

// Invoice Title Component
export const InvoiceTitle: UserComponent<BaseComponentProps> = () => {
  const { connectors: { connect, drag }, selected } = useNode((state) => ({
    selected: state.events.selected,
  }));

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className={`text-right mb-6 relative group ${selected ? 'selected-component' : ''}`}
    >
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button size="sm" variant="default" className="w-6 h-6 p-0">
          <Heading className="w-3 h-3" />
        </Button>
      </div>
      <h2 className="text-3xl font-bold text-primary mb-2">INVOICE</h2>
      <div className="text-sm text-slate-600">
        <p><span className="font-medium">Invoice #:</span> INV-2024-001</p>
        <p><span className="font-medium">Date:</span> March 15, 2024</p>
        <p><span className="font-medium">Due Date:</span> April 15, 2024</p>
      </div>
    </div>
  );
};

InvoiceTitle.craft = {
  displayName: "Invoice Title",
  props: {
    invoiceNumber: "INV-2024-001",
    date: "March 15, 2024",
    dueDate: "April 15, 2024",
  },
};

// Bill To Component
export const BillTo: UserComponent<BaseComponentProps> = () => {
  const { connectors: { connect, drag }, selected } = useNode((state) => ({
    selected: state.events.selected,
  }));

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className={`mb-8 relative group ${selected ? 'selected-component' : ''}`}
    >
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button size="sm" variant="default" className="w-6 h-6 p-0">
          <User className="w-3 h-3" />
        </Button>
      </div>
      <h3 className="text-sm font-semibold text-slate-800 mb-2">BILL TO:</h3>
      <div className="text-sm text-slate-700">
        <p className="font-medium">John Smith</p>
        <p>Smith & Associates</p>
        <p>456 Client Street</p>
        <p>Los Angeles, CA 90210</p>
        <p>john@smithassociates.com</p>
      </div>
    </div>
  );
};

BillTo.craft = {
  displayName: "Bill To",
  props: {
    clientName: "John Smith",
    company: "Smith & Associates",
    address: "456 Client Street",
    city: "Los Angeles, CA 90210",
    email: "john@smithassociates.com",
  },
};

// Invoice Details Component
export const InvoiceDetails: UserComponent<BaseComponentProps> = () => {
  const { connectors: { connect, drag }, selected } = useNode((state) => ({
    selected: state.events.selected,
  }));

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className={`mb-8 relative group ${selected ? 'selected-component' : ''}`}
    >
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button size="sm" variant="default" className="w-6 h-6 p-0">
          <Calendar className="w-3 h-3" />
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="font-medium">Payment Terms:</span> Net 30
        </div>
        <div>
          <span className="font-medium">Project:</span> Website Development
        </div>
      </div>
    </div>
  );
};

InvoiceDetails.craft = {
  displayName: "Invoice Details",
  props: {
    paymentTerms: "Net 30",
    project: "Website Development",
  },
};

// Items Table Component
export const ItemsTable: UserComponent<BaseComponentProps> = () => {
  const { connectors: { connect, drag }, selected } = useNode((state) => ({
    selected: state.events.selected,
  }));

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className={`mb-8 relative group ${selected ? 'selected-component' : ''}`}
    >
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button size="sm" variant="default" className="w-6 h-6 p-0">
          <Table className="w-3 h-3" />
        </Button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border border-slate-300">
          <thead>
            <tr className="bg-slate-100">
              <th className="border border-slate-300 px-4 py-2 text-left text-sm font-semibold text-slate-800">Description</th>
              <th className="border border-slate-300 px-4 py-2 text-right text-sm font-semibold text-slate-800">Qty</th>
              <th className="border border-slate-300 px-4 py-2 text-right text-sm font-semibold text-slate-800">Rate</th>
              <th className="border border-slate-300 px-4 py-2 text-right text-sm font-semibold text-slate-800">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-slate-300 px-4 py-3 text-sm text-slate-700">Web Development Services</td>
              <td className="border border-slate-300 px-4 py-3 text-sm text-slate-700 text-right">40</td>
              <td className="border border-slate-300 px-4 py-3 text-sm text-slate-700 text-right">$150.00</td>
              <td className="border border-slate-300 px-4 py-3 text-sm text-slate-700 text-right">$6,000.00</td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-4 py-3 text-sm text-slate-700">UI/UX Design</td>
              <td className="border border-slate-300 px-4 py-3 text-sm text-slate-700 text-right">20</td>
              <td className="border border-slate-300 px-4 py-3 text-sm text-slate-700 text-right">$120.00</td>
              <td className="border border-slate-300 px-4 py-3 text-sm text-slate-700 text-right">$2,400.00</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

ItemsTable.craft = {
  displayName: "Items Table",
  props: {
    items: [
      { description: "Web Development Services", quantity: 40, rate: 150, amount: 6000 },
      { description: "UI/UX Design", quantity: 20, rate: 120, amount: 2400 },
    ],
  },
};

// Totals Section Component
export const TotalsSection: UserComponent<BaseComponentProps> = () => {
  const { connectors: { connect, drag }, selected } = useNode((state) => ({
    selected: state.events.selected,
  }));

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className={`flex justify-end mb-8 relative group ${selected ? 'selected-component' : ''}`}
    >
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button size="sm" variant="default" className="w-6 h-6 p-0">
          <Calculator className="w-3 h-3" />
        </Button>
      </div>
      <div className="w-64">
        <div className="border border-slate-300">
          <div className="flex justify-between px-4 py-2 border-b border-slate-300">
            <span className="text-sm text-slate-700">Subtotal:</span>
            <span className="text-sm text-slate-700">$8,400.00</span>
          </div>
          <div className="flex justify-between px-4 py-2 border-b border-slate-300">
            <span className="text-sm text-slate-700">Tax (8.5%):</span>
            <span className="text-sm text-slate-700">$714.00</span>
          </div>
          <div className="flex justify-between px-4 py-3 bg-slate-100 font-semibold">
            <span className="text-slate-800">Total:</span>
            <span className="text-slate-800">$9,114.00</span>
          </div>
        </div>
      </div>
    </div>
  );
};

TotalsSection.craft = {
  displayName: "Totals Section",
  props: {
    subtotal: 8400,
    taxRate: 8.5,
    taxAmount: 714,
    total: 9114,
  },
};

// Notes Section Component
export const NotesSection: UserComponent<BaseComponentProps> = () => {
  const { connectors: { connect, drag }, selected } = useNode((state) => ({
    selected: state.events.selected,
  }));

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className={`border-t border-slate-200 pt-6 relative group ${selected ? 'selected-component' : ''}`}
    >
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button size="sm" variant="default" className="w-6 h-6 p-0">
          <StickyNote className="w-3 h-3" />
        </Button>
      </div>
      <h3 className="text-sm font-semibold text-slate-800 mb-2">PAYMENT TERMS</h3>
      <div className="text-sm text-slate-600">
        <p>Payment is due within 30 days of invoice date. Late payments may be subject to a 1.5% monthly service charge.</p>
        <p className="mt-2">Thank you for your business!</p>
      </div>
    </div>
  );
};

NotesSection.craft = {
  displayName: "Notes & Terms",
  props: {
    title: "PAYMENT TERMS",
    content: "Payment is due within 30 days of invoice date. Late payments may be subject to a 1.5% monthly service charge.\n\nThank you for your business!",
  },
};

// Text Block Component
export const TextBlock: UserComponent<BaseComponentProps> = () => {
  const { connectors: { connect, drag }, selected } = useNode((state) => ({
    selected: state.events.selected,
  }));

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className={`mb-4 relative group ${selected ? 'selected-component' : ''}`}
    >
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button size="sm" variant="default" className="w-6 h-6 p-0">
          <Type className="w-3 h-3" />
        </Button>
      </div>
      <p className="text-sm text-slate-700">Custom text content goes here.</p>
    </div>
  );
};

TextBlock.craft = {
  displayName: "Text Block",
  props: {
    content: "Custom text content goes here.",
  },
};

// Divider Component
export const Divider: UserComponent<BaseComponentProps> = () => {
  const { connectors: { connect, drag }, selected } = useNode((state) => ({
    selected: state.events.selected,
  }));

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className={`my-4 relative group ${selected ? 'selected-component' : ''}`}
    >
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button size="sm" variant="default" className="w-6 h-6 p-0">
          <Minus className="w-3 h-3" />
        </Button>
      </div>
      <hr className="border-slate-300" />
    </div>
  );
};

Divider.craft = {
  displayName: "Divider",
  props: {},
};

// Signature Block Component
export const SignatureBlock: UserComponent<BaseComponentProps> = () => {
  const { connectors: { connect, drag }, selected } = useNode((state) => ({
    selected: state.events.selected,
  }));

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className={`mt-8 relative group ${selected ? 'selected-component' : ''}`}
    >
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button size="sm" variant="default" className="w-6 h-6 p-0">
          <PenTool className="w-3 h-3" />
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-8">
        <div>
          <div className="border-b border-slate-300 mb-2 h-12"></div>
          <p className="text-sm text-slate-600">Authorized Signature</p>
        </div>
        <div>
          <div className="border-b border-slate-300 mb-2 h-12"></div>
          <p className="text-sm text-slate-600">Date</p>
        </div>
      </div>
    </div>
  );
};

SignatureBlock.craft = {
  displayName: "Signature Block",
  props: {},
};
