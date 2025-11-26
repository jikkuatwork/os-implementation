"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import {
  ArrowLeft,
  Sun,
  Moon,
  Layers,
  Copy,
  Check,
  Code,
  Eye,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  getComponentBySlug,
  type ComponentMeta,
  type ComponentStatus,
} from "@/lib/design-system/registry";
import { ComponentSkeleton } from "@/components/ui/component-skeleton";

const STATUS_BADGES: Record<ComponentStatus, { variant: "default" | "secondary" | "outline"; label: string }> = {
  ready: { variant: "default", label: "Ready" },
  draft: { variant: "secondary", label: "Draft" },
  skeleton: { variant: "outline", label: "Planned" },
};

export default function ComponentPage() {
  const params = useParams();
  const slug = params.name as string;
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");

  useEffect(() => {
    setMounted(true);
  }, []);

  const component = getComponentBySlug(slug);

  const copyImport = () => {
    if (!component) return;
    navigator.clipboard.writeText(`import { ${component.name} } from "${component.path}"`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!component) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="pt-6 text-center">
            <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-warning" />
            <h2 className="text-xl font-bold mb-2">Component Not Found</h2>
            <p className="text-muted-foreground mb-4">
              The component &quot;{slug}&quot; doesn&apos;t exist in the registry.
            </p>
            <Link href="/design-system">
              <Button>Back to Design System</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/design-system">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
                <Layers className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-bold text-lg">{component.name}</h1>
                <p className="text-xs text-muted-foreground">Component</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant={STATUS_BADGES[component.status].variant}>
              {STATUS_BADGES[component.status].label}
            </Badge>
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                data-testid="theme-toggle"
              >
                <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Description */}
        <section className="mb-8">
          <p className="text-lg text-muted-foreground">{component.description}</p>
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Code className="h-4 w-4" />
              <code className="bg-muted px-2 py-1 rounded">{component.path}</code>
            </div>
            <Button variant="outline" size="sm" onClick={copyImport}>
              {copied ? (
                <>
                  <Check className="h-4 w-4 mr-1" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 mr-1" />
                  Copy Import
                </>
              )}
            </Button>
          </div>
        </section>

        {/* Preview / Code Tabs */}
        <section className="mb-8">
          <div className="flex gap-2 mb-4">
            <Button
              variant={activeTab === "preview" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("preview")}
            >
              <Eye className="h-4 w-4 mr-1" />
              Preview
            </Button>
            <Button
              variant={activeTab === "code" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("code")}
            >
              <Code className="h-4 w-4 mr-1" />
              Code
            </Button>
          </div>

          <Card>
            <CardContent className="p-6">
              {activeTab === "preview" ? (
                <ComponentPreview component={component} />
              ) : (
                <ComponentCode component={component} />
              )}
            </CardContent>
          </Card>
        </section>

        {/* Props Documentation */}
        {component.props && component.props.length > 0 && (
          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-4">Props</h3>
            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Required</TableHead>
                    <TableHead>Default</TableHead>
                    <TableHead>Description</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {component.props.map((prop) => (
                    <TableRow key={prop.name}>
                      <TableCell className="font-mono text-sm">
                        {prop.name}
                      </TableCell>
                      <TableCell className="font-mono text-sm text-primary/80">
                        {prop.type}
                      </TableCell>
                      <TableCell>
                        {prop.required ? (
                          <Badge variant="destructive" className="text-xs">
                            Required
                          </Badge>
                        ) : (
                          <span className="text-muted-foreground">Optional</span>
                        )}
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {prop.default || "-"}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {prop.description}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </section>
        )}

        {/* States */}
        {component.status === "ready" && (
          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-4">States</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Default</CardTitle>
                </CardHeader>
                <CardContent>
                  <ComponentStatePreview component={component} state="default" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Loading</CardTitle>
                </CardHeader>
                <CardContent>
                  <ComponentStatePreview component={component} state="loading" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Disabled</CardTitle>
                </CardHeader>
                <CardContent>
                  <ComponentStatePreview component={component} state="disabled" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Error</CardTitle>
                </CardHeader>
                <CardContent>
                  <ComponentStatePreview component={component} state="error" />
                </CardContent>
              </Card>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t py-8 mt-16">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-muted-foreground">
          <p>
            OneSource Design System &bull; Built by <strong>opus</strong>
          </p>
        </div>
      </footer>
    </div>
  );
}

// Component Preview based on type
function ComponentPreview({ component }: { component: ComponentMeta }) {
  if (component.status === "skeleton") {
    return <ComponentSkeleton component={component} />;
  }

  switch (component.slug) {
    case "button":
      return (
        <div className="flex flex-wrap gap-4">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      );

    case "badge":
      return (
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      );

    case "input":
      return (
        <div className="max-w-sm space-y-4">
          <Input placeholder="Enter text..." />
          <Input placeholder="Disabled" disabled />
          <Input placeholder="With value" defaultValue="Hello World" />
        </div>
      );

    case "label":
      return (
        <div className="max-w-sm space-y-2">
          <Label htmlFor="example">Email Address</Label>
          <Input id="example" placeholder="email@example.com" />
        </div>
      );

    case "skeleton":
      return (
        <div className="space-y-4">
          <Skeleton className="h-4 w-[250px]" />
          <Skeleton className="h-4 w-[200px]" />
          <Skeleton className="h-20 w-full" />
        </div>
      );

    case "card":
      return (
        <Card className="max-w-sm">
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              This is the card content. Cards are used to group related content.
            </p>
          </CardContent>
        </Card>
      );

    case "table":
      return (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>NeuralFlow AI</TableCell>
              <TableCell><Badge>Reviewing</Badge></TableCell>
              <TableCell>$8M</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>GreenGrid</TableCell>
              <TableCell><Badge variant="secondary">Meeting</Badge></TableCell>
              <TableCell>$3M</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );

    default:
      return (
        <div className="text-center py-8 text-muted-foreground">
          <p>Preview not available for this component.</p>
          <p className="text-sm mt-1">Check the component file for usage examples.</p>
        </div>
      );
  }
}

// Component Code snippet
function ComponentCode({ component }: { component: ComponentMeta }) {
  const codeSnippets: Record<string, string> = {
    button: `import { Button } from "@/components/ui/button"

<Button>Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="destructive">Destructive</Button>`,

    badge: `import { Badge } from "@/components/ui/badge"

<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>`,

    input: `import { Input } from "@/components/ui/input"

<Input placeholder="Enter text..." />
<Input disabled placeholder="Disabled" />`,

    card: `import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>
    Content goes here
  </CardContent>
</Card>`,
  };

  const code = codeSnippets[component.slug] || `import { ${component.name} } from "${component.path}"

// Usage example not available`;

  return (
    <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
      <code>{code}</code>
    </pre>
  );
}

// Component State Preview
function ComponentStatePreview({
  component,
  state,
}: {
  component: ComponentMeta;
  state: "default" | "loading" | "disabled" | "error";
}) {
  if (component.slug === "button") {
    switch (state) {
      case "loading":
        return <Button disabled>Loading...</Button>;
      case "disabled":
        return <Button disabled>Disabled</Button>;
      case "error":
        return <Button variant="destructive">Error</Button>;
      default:
        return <Button>Button</Button>;
    }
  }

  if (component.slug === "input") {
    switch (state) {
      case "loading":
        return <Skeleton className="h-10 w-full" />;
      case "disabled":
        return <Input disabled placeholder="Disabled" />;
      case "error":
        return <Input className="border-destructive" placeholder="Error state" />;
      default:
        return <Input placeholder="Default" />;
    }
  }

  // Generic state preview
  return (
    <div className="h-10 flex items-center justify-center text-sm text-muted-foreground">
      {state}
    </div>
  );
}
