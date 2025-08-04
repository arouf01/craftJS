import React from "react";
import { useEditor } from "@craftjs/core";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MousePointer, Trash2, RotateCcw } from "lucide-react";

export function PropertiesPanel() {
  const { actions, selected, isEnabled } = useEditor((state, query) => {
    const currentNodeId = query.getEvent('selected').last();
    let selected;

    if (currentNodeId) {
      selected = {
        id: currentNodeId,
        name: state.nodes[currentNodeId].data.name,
        settings: state.nodes[currentNodeId].related?.settings,
        isDeletable: query.node(currentNodeId).isDeletable(),
      };
    }

    return {
      selected,
      isEnabled: state.options.enabled,
    };
  });

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-slate-200">
        <h2 className="text-sm font-semibold text-slate-800">Properties</h2>
        <p className="text-xs text-slate-500 mt-1">Customize selected component</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {selected ? (
          <div>
            {/* General Properties */}
            <div className="mb-6">
              <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-3">
                General
              </h3>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-slate-700">Component Type</Label>
                  <Input
                    type="text"
                    readOnly
                    className="bg-slate-50"
                    value={selected.name}
                  />
                </div>
              </div>
            </div>

            {/* Typography */}
            <div className="mb-6">
              <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-3">
                Typography
              </h3>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-slate-700">Font Family</Label>
                  <Select defaultValue="inter">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="inter">Inter</SelectItem>
                      <SelectItem value="arial">Arial</SelectItem>
                      <SelectItem value="helvetica">Helvetica</SelectItem>
                      <SelectItem value="times">Times New Roman</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label className="text-sm font-medium text-slate-700">Size</Label>
                    <Input type="number" defaultValue="16" />
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-700">Weight</Label>
                    <Select defaultValue="normal">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="normal">Normal</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="semibold">Semibold</SelectItem>
                        <SelectItem value="bold">Bold</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-700">Color</Label>
                  <div className="flex space-x-2">
                    <input
                      type="color"
                      className="w-12 h-9 border border-slate-300 rounded cursor-pointer"
                      defaultValue="#1e293b"
                    />
                    <Input
                      type="text"
                      className="flex-1"
                      defaultValue="#1e293b"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Background */}
            <div className="mb-6">
              <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-3">
                Background
              </h3>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-slate-700">Background Color</Label>
                  <div className="flex space-x-2">
                    <input
                      type="color"
                      className="w-12 h-9 border border-slate-300 rounded cursor-pointer"
                      defaultValue="#ffffff"
                    />
                    <Input
                      type="text"
                      className="flex-1"
                      defaultValue="#ffffff"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Component Settings */}
            {selected.settings && (
              <div className="mb-6">
                <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-3">
                  Component Settings
                </h3>
                {React.createElement(selected.settings)}
              </div>
            )}

            {/* Actions */}
            <div className="border-t border-slate-200 pt-4">
              <div className="flex space-x-2">
                <Button className="flex-1">
                  Apply Changes
                </Button>
                <Button variant="outline" size="icon">
                  <RotateCcw className="w-4 h-4" />
                </Button>
                {selected.isDeletable && (
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={() => actions.delete(selected.id)}
                    className="text-red-600 hover:text-red-800 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <MousePointer className="w-8 h-8 text-slate-300 mx-auto mb-3" />
            <p className="text-sm text-slate-500">Select a component to edit its properties</p>
          </div>
        )}
      </div>
    </div>
  );
}
