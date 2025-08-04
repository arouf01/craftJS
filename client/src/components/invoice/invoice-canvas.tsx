import { useNode, Element } from "@craftjs/core";
import { Header, Paragraph } from "./craft-components";

export const InvoiceCanvas = ({ children }: { children?: React.ReactNode }) => {
  const { connectors: { connect, drag } } = useNode();

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className="bg-white shadow-lg rounded-lg min-h-screen p-8 relative drop-zone"
    >
      {/* Default Document Layout */}
      <Element id="defaultHeader" is={Header} text="Document Title" level="h1" />
      <Element id="defaultParagraph" is={Paragraph} text="Start building your document by dragging components from the sidebar." />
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
