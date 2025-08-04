import { useNode, Element } from "@craftjs/core";
import { CompanyInfo, InvoiceTitle, BillTo, ItemsTable, TotalsSection, NotesSection } from "./craft-components";

export const InvoiceCanvas = ({ children }: { children?: React.ReactNode }) => {
  const { connectors: { connect, drag } } = useNode();

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className="bg-white shadow-lg rounded-lg min-h-screen p-8 relative drop-zone"
    >
      {/* Default Invoice Layout */}
      <Element id="companyInfo" is={CompanyInfo} />
      <Element id="invoiceTitle" is={InvoiceTitle} />
      <Element id="billTo" is={BillTo} />
      <Element id="itemsTable" is={ItemsTable} />
      <Element id="totalsSection" is={TotalsSection} />
      <Element id="notesSection" is={NotesSection} />
      {children}
    </div>
  );
};

InvoiceCanvas.craft = {
  displayName: "Invoice Canvas",
  props: {},
  rules: {
    canMoveIn: () => true,
    canMoveOut: () => true,
  },
  isCanvas: true,
};
