import { useState, useEffect } from "react";
import { Editor, Frame, Element } from "@craftjs/core";
import { InvoiceCanvas } from "@/components/invoice/invoice-canvas";
import { ComponentSidebar } from "@/components/invoice/component-sidebar";
import { PropertiesPanel } from "@/components/invoice/properties-panel";
import { PreviewModal } from "@/components/invoice/preview-modal";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Receipt, Save, Eye, Download, Menu } from "lucide-react";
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
} from "@/components/invoice/craft-components";

export default function InvoiceBuilder() {
  const [selectedTemplate, setSelectedTemplate] = useState("modern");
  const [showPreview, setShowPreview] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Invoice Saved",
      description: "Your invoice has been saved successfully.",
    });
  };

  const handleExport = () => {
    toast({
      title: "Exporting Invoice",
      description: "Your invoice is being exported as PDF.",
    });
  };

  const zoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 25, 200));
  };

  const zoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 25, 50));
  };

  return (
    <div className="h-screen bg-slate-50 text-slate-800">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Receipt className="w-4 h-4 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-semibold text-slate-800">InvoiceBuilder Pro</h1>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            <Menu className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center space-x-3">
          <div className="hidden sm:flex items-center space-x-2">
            <label className="text-sm text-slate-600">Template:</label>
            <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="modern">Modern Business</SelectItem>
                <SelectItem value="classic">Classic Invoice</SelectItem>
                <SelectItem value="minimal">Minimal Design</SelectItem>
                <SelectItem value="creative">Creative Layout</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={handleSave}>
              <Save className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Save</span>
            </Button>
            <Button size="sm" onClick={() => setShowPreview(true)}>
              <Eye className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Preview</span>
            </Button>
            <Button size="sm" onClick={handleExport} className="bg-emerald-600 hover:bg-emerald-700">
              <Download className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Export</span>
            </Button>
          </div>
        </div>
      </header>

      <Editor 
        resolver={{
          CompanyInfo,
          InvoiceTitle,
          BillTo,
          InvoiceDetails,
          ItemsTable,
          TotalsSection,
          NotesSection,
          TextBlock,
          Divider,
          SignatureBlock,
          InvoiceCanvas,
        }}
      >
        <div className="flex h-[calc(100vh-64px)] overflow-hidden">
          {/* Component Sidebar */}
          <div className={`${showMobileMenu ? 'block' : 'hidden'} md:block w-64 bg-white border-r border-slate-200`}>
            <ComponentSidebar />
          </div>

          {/* Main Canvas */}
          <div className="flex-1 flex flex-col bg-slate-100">
            {/* Canvas Toolbar */}
            <div className="bg-white border-b border-slate-200 px-4 py-2 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-slate-600">Zoom:</span>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" onClick={zoomOut}>
                    -
                  </Button>
                  <span className="text-sm text-slate-700 min-w-12 text-center">{zoomLevel}%</span>
                  <Button variant="ghost" size="sm" onClick={zoomIn}>
                    +
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-slate-600">Page:</span>
                  <Select defaultValue="a4">
                    <SelectTrigger className="w-20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="a4">A4</SelectItem>
                      <SelectItem value="letter">Letter</SelectItem>
                      <SelectItem value="legal">Legal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Canvas */}
            <div className="flex-1 overflow-auto p-8">
              <div className="max-w-2xl mx-auto" style={{ transform: `scale(${zoomLevel / 100})` }}>
                <Frame>
                  <Element is={InvoiceCanvas} canvas />
                </Frame>
              </div>
            </div>
          </div>

          {/* Properties Panel */}
          <div className="w-80 bg-white border-l border-slate-200">
            <PropertiesPanel />
          </div>
        </div>
      </Editor>

      {/* Preview Modal is placed outside Editor to avoid context issues */}
      <PreviewModal open={showPreview} onClose={() => setShowPreview(false)} />
    </div>
  );
}
