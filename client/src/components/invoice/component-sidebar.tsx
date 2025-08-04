import { useState } from "react";
import { useEditor } from "@craftjs/core";
import { Element } from "@craftjs/core";
import { Input } from "@/components/ui/input";
import { Search, Type, Image as ImageIcon, Link as LinkIcon, Heading, StickyNote, Minus, PenTool } from "lucide-react";
import { 
  Header,
  Paragraph,
  ImageComponent,
  LinkComponent,
  TextBlock,
  Divider,
  SignatureBlock 
} from "./craft-components";

const componentGroups = [
  {
    title: "Basic Elements",
    components: [
      {
        name: "Header",
        description: "Heading text with different sizes",
        icon: Heading,
        component: Header,
      },
      {
        name: "Paragraph",
        description: "Text content with formatting",
        icon: Type,
        component: Paragraph,
      },
      {
        name: "Image",
        description: "Add images to your document",
        icon: ImageIcon,
        component: ImageComponent,
      },
      {
        name: "Link",
        description: "Clickable links to websites",
        icon: LinkIcon,
        component: LinkComponent,
      },
    ],
  },
  {
    title: "Layout Elements",
    components: [
      {
        name: "Text Block",
        description: "Simple text content",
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
                      connectors.create(ref, <Element is={component.component} />)
                    }
                    className="p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-100 transition-colors component-hover drag-handle"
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
