import { useState } from "react";
import { useEditor } from "@craftjs/core";
import { Element } from "@craftjs/core";
import { Input } from "@/components/ui/input";
import { Search, Building, Heading, User, Calendar, Table, Calculator, StickyNote, Type, Minus, PenTool } from "lucide-react";
import { 
  CompanyInfo, 
  InvoiceTitle, 
  BillTo, 
  InvoiceDetails, 
  ItemsTable, 
  TotalsSection, 
  NotesSection,
  TextBlock,
  Divider,
  SignatureBlock 
} from "./craft-components";

const componentGroups = [
  {
    title: "Header Elements",
    components: [
      {
        name: "Company Logo",
        description: "Upload your business logo",
        icon: Building,
        component: CompanyInfo,
      },
      {
        name: "Company Info",
        description: "Name, address, contact details",
        icon: Building,
        component: CompanyInfo,
      },
      {
        name: "Invoice Title",
        description: "Invoice heading and number",
        icon: Heading,
        component: InvoiceTitle,
      },
    ],
  },
  {
    title: "Client Information",
    components: [
      {
        name: "Bill To",
        description: "Client name and address",
        icon: User,
        component: BillTo,
      },
      {
        name: "Invoice Details",
        description: "Date, due date, terms",
        icon: Calendar,
        component: InvoiceDetails,
      },
    ],
  },
  {
    title: "Invoice Content",
    components: [
      {
        name: "Items Table",
        description: "Line items with quantities",
        icon: Table,
        component: ItemsTable,
      },
      {
        name: "Totals Section",
        description: "Subtotal, tax, total amounts",
        icon: Calculator,
        component: TotalsSection,
      },
      {
        name: "Notes & Terms",
        description: "Payment terms, notes",
        icon: StickyNote,
        component: NotesSection,
      },
    ],
  },
  {
    title: "Custom Elements",
    components: [
      {
        name: "Text Block",
        description: "Custom text content",
        icon: Type,
        component: TextBlock,
      },
      {
        name: "Divider",
        description: "Visual separator line",
        icon: Minus,
        component: Divider,
      },
      {
        name: "Signature Block",
        description: "Signature area",
        icon: PenTool,
        component: SignatureBlock,
      },
    ],
  },
];

export function ComponentSidebar() {
  const [searchQuery, setSearchQuery] = useState("");
  const { connectors } = useEditor();

  const filteredGroups = componentGroups.map(group => ({
    ...group,
    components: group.components.filter(
      component => 
        component.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        component.description.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(group => group.components.length > 0);

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-slate-200">
        <h2 className="text-sm font-semibold text-slate-800 mb-3">Invoice Components</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <Input
            type="text"
            placeholder="Search components..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {filteredGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="mb-6">
            <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-3">
              {group.title}
            </h3>
            <div className="space-y-2">
              {group.components.map((component, componentIndex) => {
                const Icon = component.icon;
                return (
                  <div
                    key={componentIndex}
                    ref={(ref: HTMLDivElement) =>
                      connectors.create(ref, <Element is={component.component} canvas />)
                    }
                    className="p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-100 transition-colors component-hover"
                    draggable
                  >
                    <div className="flex items-center space-x-2">
                      <Icon className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-700">{component.name}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{component.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
