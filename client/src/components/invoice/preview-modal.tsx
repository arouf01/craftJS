import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Printer, FileDown, X } from "lucide-react";

interface PreviewModalProps {
  open: boolean;
  onClose: () => void;
}

export function PreviewModal({ open, onClose }: PreviewModalProps) {
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    try {
      // For now, use basic print functionality
      window.print();
    } catch (error) {
      console.error("Error exporting PDF:", error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full max-h-screen overflow-auto" aria-describedby="invoice-preview-description">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Invoice Preview</DialogTitle>
            <p id="invoice-preview-description" className="sr-only">Preview your invoice before printing or downloading</p>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm" onClick={handlePrint}>
                <Printer className="w-4 h-4 mr-1" />
                Print
              </Button>
              <Button size="sm" onClick={handleDownloadPDF}>
                <FileDown className="w-4 h-4 mr-1" />
                Download PDF
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>
        
        <div className="p-8">
          <div className="bg-white min-h-96 border border-slate-200 rounded p-8">
            {/* Invoice preview content would be rendered here */}
            <div className="text-center py-12">
              <p className="text-slate-500">Invoice preview will be rendered here</p>
              <p className="text-sm text-slate-400 mt-2">This would show the actual rendered invoice based on the current canvas state</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
