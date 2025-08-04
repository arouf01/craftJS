import { useNode, UserComponent } from "@craftjs/core";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Type, Image as ImageIcon, Link as LinkIcon, Heading, Minus, Table, PenTool } from "lucide-react";

interface BaseComponentProps {
  children?: React.ReactNode;
  [key: string]: any;
}

// Header Component
export const Header: UserComponent<BaseComponentProps> = ({ 
  text = "Heading Text",
  level = "h1",
  align = "left",
  color = "#1e293b"
}) => {
  const { connectors: { connect, drag }, selected } = useNode((state) => ({
    selected: state.events.selected,
  }));

  const HeadingTag = level as keyof JSX.IntrinsicElements;
  const sizeClasses = {
    h1: "text-4xl font-bold",
    h2: "text-3xl font-bold", 
    h3: "text-2xl font-semibold",
    h4: "text-xl font-semibold",
    h5: "text-lg font-medium",
    h6: "text-base font-medium"
  };

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className={`mb-4 relative group ${selected ? 'selected-component' : ''}`}
    >
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <Button size="sm" variant="default" className="w-6 h-6 p-0">
          <Heading className="w-3 h-3" />
        </Button>
      </div>
      <HeadingTag 
        className={`${sizeClasses[level]} text-${align}`}
        style={{ color }}
      >
        {text}
      </HeadingTag>
    </div>
  );
};

Header.craft = {
  displayName: "Header",
  props: {
    text: "Heading Text",
    level: "h1",
    align: "left",
    color: "#1e293b"
  },
  related: {
    settings: HeaderSettings,
  },
};

function HeaderSettings() {
  const { actions: { setProp }, props } = useNode((node) => ({
    props: node.data.props
  }));

  return (
    <div className="space-y-4">
      <div>
        <Label>Text</Label>
        <Input 
          value={props.text} 
          onChange={(e) => setProp((props: any) => props.text = e.target.value)}
          placeholder="Header text" 
        />
      </div>
      <div>
        <Label>Heading Level</Label>
        <Select value={props.level} onValueChange={(value) => setProp((props: any) => props.level = value)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="h1">H1 - Largest</SelectItem>
            <SelectItem value="h2">H2 - Large</SelectItem>
            <SelectItem value="h3">H3 - Medium</SelectItem>
            <SelectItem value="h4">H4 - Small</SelectItem>
            <SelectItem value="h5">H5 - Smaller</SelectItem>
            <SelectItem value="h6">H6 - Smallest</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>Alignment</Label>
        <Select value={props.align} onValueChange={(value) => setProp((props: any) => props.align = value)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="left">Left</SelectItem>
            <SelectItem value="center">Center</SelectItem>
            <SelectItem value="right">Right</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>Color</Label>
        <div className="flex space-x-2">
          <input
            type="color"
            value={props.color}
            onChange={(e) => setProp((props: any) => props.color = e.target.value)}
            className="w-12 h-9 border border-slate-300 rounded cursor-pointer"
          />
          <Input
            type="text"
            value={props.color}
            onChange={(e) => setProp((props: any) => props.color = e.target.value)}
            className="flex-1"
          />
        </div>
      </div>
    </div>
  );
}

// Paragraph Component
export const Paragraph: UserComponent<BaseComponentProps> = ({ 
  text = "This is a paragraph of text. You can edit this content in the properties panel.",
  fontSize = "16",
  color = "#374151",
  align = "left",
  lineHeight = "1.6"
}) => {
  const { connectors: { connect, drag }, selected } = useNode((state) => ({
    selected: state.events.selected,
  }));

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className={`mb-4 relative group ${selected ? 'selected-component' : ''}`}
    >
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <Button size="sm" variant="default" className="w-6 h-6 p-0">
          <Type className="w-3 h-3" />
        </Button>
      </div>
      <p 
        className={`text-${align}`}
        style={{ 
          color, 
          fontSize: `${fontSize}px`, 
          lineHeight: lineHeight 
        }}
      >
        {text}
      </p>
    </div>
  );
};

Paragraph.craft = {
  displayName: "Paragraph",
  props: {
    text: "This is a paragraph of text. You can edit this content in the properties panel.",
    fontSize: "16",
    color: "#374151",
    align: "left",
    lineHeight: "1.6"
  },
  related: {
    settings: ParagraphSettings,
  },
};

function ParagraphSettings() {
  const { actions: { setProp }, props } = useNode((node) => ({
    props: node.data.props
  }));

  return (
    <div className="space-y-4">
      <div>
        <Label>Text Content</Label>
        <Textarea 
          value={props.text} 
          onChange={(e) => setProp((props: any) => props.text = e.target.value)}
          placeholder="Enter your text content" 
          rows={4}
        />
      </div>
      <div>
        <Label>Font Size (px)</Label>
        <Input 
          type="number"
          value={props.fontSize}
          onChange={(e) => setProp((props: any) => props.fontSize = e.target.value)}
          min="8"
          max="72"
        />
      </div>
      <div>
        <Label>Text Color</Label>
        <div className="flex space-x-2">
          <input
            type="color"
            value={props.color}
            onChange={(e) => setProp((props: any) => props.color = e.target.value)}
            className="w-12 h-9 border border-slate-300 rounded cursor-pointer"
          />
          <Input
            type="text"
            value={props.color}
            onChange={(e) => setProp((props: any) => props.color = e.target.value)}
            className="flex-1"
          />
        </div>
      </div>
      <div>
        <Label>Alignment</Label>
        <Select value={props.align} onValueChange={(value) => setProp((props: any) => props.align = value)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="left">Left</SelectItem>
            <SelectItem value="center">Center</SelectItem>
            <SelectItem value="right">Right</SelectItem>
            <SelectItem value="justify">Justify</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>Line Height</Label>
        <Input 
          type="number"
          value={props.lineHeight}
          onChange={(e) => setProp((props: any) => props.lineHeight = e.target.value)}
          min="1"
          max="3"
          step="0.1"
        />
      </div>
    </div>
  );
}

// Image Component
export const ImageComponent: UserComponent<BaseComponentProps> = ({ 
  src = "https://via.placeholder.com/400x200?text=Image+Placeholder",
  alt = "Image",
  width = "400",
  height = "200",
  borderRadius = "0"
}) => {
  const { connectors: { connect, drag }, selected } = useNode((state) => ({
    selected: state.events.selected,
  }));

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className={`mb-4 relative group ${selected ? 'selected-component' : ''}`}
    >
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <Button size="sm" variant="default" className="w-6 h-6 p-0">
          <ImageIcon className="w-3 h-3" />
        </Button>
      </div>
      <img 
        src={src} 
        alt={alt}
        style={{ 
          width: `${width}px`, 
          height: `${height}px`,
          borderRadius: `${borderRadius}px`,
          objectFit: 'cover'
        }}
        className="max-w-full h-auto"
      />
    </div>
  );
};

ImageComponent.craft = {
  displayName: "Image",
  props: {
    src: "https://via.placeholder.com/400x200?text=Image+Placeholder",
    alt: "Image",
    width: "400",
    height: "200",
    borderRadius: "0"
  },
  related: {
    settings: ImageSettings,
  },
};

function ImageSettings() {
  const { actions: { setProp }, props } = useNode((node) => ({
    props: node.data.props
  }));

  return (
    <div className="space-y-4">
      <div>
        <Label>Image URL</Label>
        <Input 
          value={props.src} 
          onChange={(e) => setProp((props: any) => props.src = e.target.value)}
          placeholder="https://example.com/image.jpg" 
        />
      </div>
      <div>
        <Label>Alt Text</Label>
        <Input 
          value={props.alt}
          onChange={(e) => setProp((props: any) => props.alt = e.target.value)}
          placeholder="Describe the image"
        />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label>Width (px)</Label>
          <Input 
            type="number"
            value={props.width}
            onChange={(e) => setProp((props: any) => props.width = e.target.value)}
            min="50"
            max="1200"
          />
        </div>
        <div>
          <Label>Height (px)</Label>
          <Input 
            type="number"
            value={props.height}
            onChange={(e) => setProp((props: any) => props.height = e.target.value)}
            min="50"
            max="800"
          />
        </div>
      </div>
      <div>
        <Label>Border Radius (px)</Label>
        <Input 
          type="number"
          value={props.borderRadius}
          onChange={(e) => setProp((props: any) => props.borderRadius = e.target.value)}
          min="0"
          max="50"
        />
      </div>
    </div>
  );
}

// Link Component
export const LinkComponent: UserComponent<BaseComponentProps> = ({ 
  text = "Click here",
  href = "https://example.com",
  target = "_blank",
  color = "#2563eb",
  underline = true
}) => {
  const { connectors: { connect, drag }, selected } = useNode((state) => ({
    selected: state.events.selected,
  }));

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className={`mb-4 relative group inline-block ${selected ? 'selected-component' : ''}`}
    >
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <Button size="sm" variant="default" className="w-6 h-6 p-0">
          <LinkIcon className="w-3 h-3" />
        </Button>
      </div>
      <a 
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        style={{ 
          color,
          textDecoration: underline ? 'underline' : 'none'
        }}
        className="hover:opacity-80 transition-opacity"
      >
        {text}
      </a>
    </div>
  );
};

LinkComponent.craft = {
  displayName: "Link",
  props: {
    text: "Click here",
    href: "https://example.com",
    target: "_blank",
    color: "#2563eb",
    underline: true
  },
  related: {
    settings: LinkSettings,
  },
};

function LinkSettings() {
  const { actions: { setProp }, props } = useNode((node) => ({
    props: node.data.props
  }));

  return (
    <div className="space-y-4">
      <div>
        <Label>Link Text</Label>
        <Input 
          value={props.text} 
          onChange={(e) => setProp((props: any) => props.text = e.target.value)}
          placeholder="Click here" 
        />
      </div>
      <div>
        <Label>URL</Label>
        <Input 
          value={props.href}
          onChange={(e) => setProp((props: any) => props.href = e.target.value)}
          placeholder="https://example.com"
        />
      </div>
      <div>
        <Label>Target</Label>
        <Select value={props.target} onValueChange={(value) => setProp((props: any) => props.target = value)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="_blank">New Tab</SelectItem>
            <SelectItem value="_self">Same Tab</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>Link Color</Label>
        <div className="flex space-x-2">
          <input
            type="color"
            value={props.color}
            onChange={(e) => setProp((props: any) => props.color = e.target.value)}
            className="w-12 h-9 border border-slate-300 rounded cursor-pointer"
          />
          <Input
            type="text"
            value={props.color}
            onChange={(e) => setProp((props: any) => props.color = e.target.value)}
            className="flex-1"
          />
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          checked={props.underline}
          onChange={(e) => setProp((props: any) => props.underline = e.target.checked)}
          className="rounded"
        />
        <Label>Show Underline</Label>
      </div>
    </div>
  );
}

// Simple Text Block Component
export const TextBlock: UserComponent<BaseComponentProps> = ({ 
  text = "Text content",
  fontSize = "14"
}) => {
  const { connectors: { connect, drag }, selected } = useNode((state) => ({
    selected: state.events.selected,
  }));

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className={`mb-4 relative group ${selected ? 'selected-component' : ''}`}
    >
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <Button size="sm" variant="default" className="w-6 h-6 p-0">
          <Type className="w-3 h-3" />
        </Button>
      </div>
      <p style={{ fontSize: `${fontSize}px` }}>{text}</p>
    </div>
  );
};

TextBlock.craft = {
  displayName: "Text Block",
  props: {
    text: "Text content",
    fontSize: "14"
  },
};

// Simple Divider Component
export const Divider: UserComponent<BaseComponentProps> = () => {
  const { connectors: { connect, drag }, selected } = useNode((state) => ({
    selected: state.events.selected,
  }));

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className={`my-6 relative group ${selected ? 'selected-component' : ''}`}
    >
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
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

// Simple Signature Block Component
export const SignatureBlock: UserComponent<BaseComponentProps> = ({ 
  label = "Signature:",
  name = "",
  showDate = true,
  lineWidth = "250"
}) => {
  const { connectors: { connect, drag }, selected } = useNode((state) => ({
    selected: state.events.selected,
  }));

  return (
    <div
      ref={(ref: HTMLDivElement) => connect(drag(ref))}
      className={`mt-12 relative group ${selected ? 'selected-component' : ''}`}
    >
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <Button size="sm" variant="default" className="w-6 h-6 p-0">
          <PenTool className="w-3 h-3" />
        </Button>
      </div>
      <div className={`grid ${showDate ? 'grid-cols-2' : 'grid-cols-1'} gap-8`}>
        <div>
          <div className="border-b border-slate-400 h-8 mb-2" style={{ width: `${lineWidth}px` }}></div>
          <p className="text-sm text-slate-600">{label}</p>
          {name && <p className="text-sm font-medium text-slate-800">{name}</p>}
        </div>
        {showDate && (
          <div>
            <div className="border-b border-slate-400 h-8 mb-2" style={{ width: `${lineWidth}px` }}></div>
            <p className="text-sm text-slate-600">Date</p>
          </div>
        )}
      </div>
    </div>
  );
};

SignatureBlock.craft = {
  displayName: "Signature Block",
  props: {
    label: "Signature:",
    name: "",
    showDate: true,
    lineWidth: "250"
  },
  related: {
    settings: SignatureSettings,
  },
};

function SignatureSettings() {
  const { actions: { setProp }, props } = useNode((node) => ({
    props: node.data.props
  }));

  return (
    <div className="space-y-4">
      <div>
        <Label>Signature Label</Label>
        <Input 
          value={props.label} 
          onChange={(e) => setProp((props: any) => props.label = e.target.value)}
          placeholder="Signature:" 
        />
      </div>
      <div>
        <Label>Name (optional)</Label>
        <Input 
          value={props.name} 
          onChange={(e) => setProp((props: any) => props.name = e.target.value)}
          placeholder="Enter name to appear below signature line" 
        />
      </div>
      <div>
        <Label>Line Width (px)</Label>
        <Input 
          type="number"
          value={props.lineWidth}
          onChange={(e) => setProp((props: any) => props.lineWidth = e.target.value)}
          min="100"
          max="400"
        />
      </div>
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          checked={props.showDate}
          onChange={(e) => setProp((props: any) => props.showDate = e.target.checked)}
          className="rounded"
        />
        <Label>Show Date Field</Label>
      </div>
    </div>
  );
}
