import { useNode, Element } from "@craftjs/core";
import { CompanyInfo, InvoiceTitle, BillTo, ItemsTable, TotalsSection, NotesSection } from "./craft-components";

export const InvoiceCanvas = () => {
  const { connectors: { connect, drag } } = useNode();

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className="bg-white shadow-lg rounded-lg min-h-screen p-8 relative"
    >
      {/* Default Invoice Layout */}
      <Element id="companyInfo" is={CompanyInfo} canvas />
      <Element id="invoiceTitle" is={InvoiceTitle} canvas />
      <Element id="billTo" is={BillTo} canvas />
      <Element id="itemsTable" is={ItemsTable} canvas />
      <Element id="totalsSection" is={TotalsSection} canvas />
      <Element id="notesSection" is={NotesSection} canvas />
    </div>
  );
};

InvoiceCanvas.craft = {
  displayName: "Invoice Canvas",
  props: {},
  rules: {
    canMoveIn: () => true,
  },
};
