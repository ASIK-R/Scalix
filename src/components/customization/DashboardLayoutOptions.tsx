import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Grid3X3, List, LayoutGrid, Columns, Rows, Eye } from 'lucide-react';
import { toast } from 'sonner';

export type DashboardLayout = 'grid' | 'list' | 'cards' | 'columns' | 'masonry';

interface LayoutOption {
  type: DashboardLayout;
  name: string;
  description: string;
  icon: React.ReactNode;
  preview: React.ReactNode;
  recommended?: boolean;
}

interface DashboardLayoutOptionsProps {
  currentLayout: DashboardLayout;
  onLayoutChange: (layout: DashboardLayout) => void;
  onPreviewLayout: (layout: DashboardLayout) => void;
}

const DashboardLayoutOptions: React.FC<DashboardLayoutOptionsProps> = ({
  currentLayout,
  onLayoutChange,
  onPreviewLayout
}) => {
  const layoutOptions: LayoutOption[] = [
    {
      type: 'grid',
      name: 'Grid Layout',
      description: 'Organized in a responsive grid with equal-sized cards',
      icon: <Grid3X3 className="w-5 h-5" />,
      recommended: true,
      preview: (
        <div className="grid grid-cols-3 gap-1 h-12">
          <div className="bg-primary/20 rounded-sm"></div>
          <div className="bg-primary/20 rounded-sm"></div>
          <div className="bg-primary/20 rounded-sm"></div>
          <div className="bg-primary/20 rounded-sm"></div>
          <div className="bg-primary/20 rounded-sm"></div>
          <div className="bg-primary/20 rounded-sm"></div>
        </div>
      )
    },
    {
      type: 'list',
      name: 'List Layout',
      description: 'Vertical list with detailed information in rows',
      icon: <List className="w-5 h-5" />,
      preview: (
        <div className="space-y-1 h-12">
          <div className="bg-primary/20 rounded-sm h-2"></div>
          <div className="bg-primary/20 rounded-sm h-2"></div>
          <div className="bg-primary/20 rounded-sm h-2"></div>
          <div className="bg-primary/20 rounded-sm h-2"></div>
        </div>
      )
    },
    {
      type: 'cards',
      name: 'Card Layout',
      description: 'Large cards with rich content and imagery',
      icon: <LayoutGrid className="w-5 h-5" />,
      preview: (
        <div className="grid grid-cols-2 gap-1 h-12">
          <div className="bg-primary/20 rounded-sm"></div>
          <div className="bg-primary/20 rounded-sm"></div>
          <div className="bg-primary/20 rounded-sm"></div>
          <div className="bg-primary/20 rounded-sm"></div>
        </div>
      )
    },
    {
      type: 'columns',
      name: 'Column Layout',
      description: 'Multi-column layout for better content organization',
      icon: <Columns className="w-5 h-5" />,
      preview: (
        <div className="grid grid-cols-2 gap-1 h-12">
          <div className="space-y-1">
            <div className="bg-primary/20 rounded-sm h-2"></div>
            <div className="bg-primary/20 rounded-sm h-2"></div>
            <div className="bg-primary/20 rounded-sm h-2"></div>
          </div>
          <div className="space-y-1">
            <div className="bg-primary/20 rounded-sm h-2"></div>
            <div className="bg-primary/20 rounded-sm h-2"></div>
            <div className="bg-primary/20 rounded-sm h-2"></div>
          </div>
        </div>
      )
    },
    {
      type: 'masonry',
      name: 'Masonry Layout',
      description: 'Pinterest-style layout with dynamic heights',
      icon: <Rows className="w-5 h-5" />,
      preview: (
        <div className="grid grid-cols-3 gap-1 h-12">
          <div className="space-y-1">
            <div className="bg-primary/20 rounded-sm h-3"></div>
            <div className="bg-primary/20 rounded-sm h-2"></div>
          </div>
          <div className="space-y-1">
            <div className="bg-primary/20 rounded-sm h-2"></div>
            <div className="bg-primary/20 rounded-sm h-3"></div>
          </div>
          <div className="space-y-1">
            <div className="bg-primary/20 rounded-sm h-4"></div>
            <div className="bg-primary/20 rounded-sm h-1"></div>
          </div>
        </div>
      )
    }
  ];

  const handleLayoutSelect = (layout: DashboardLayout) => {
    onLayoutChange(layout);
    toast.success(`Dashboard layout changed to ${layoutOptions.find(l => l.type === layout)?.name}`);
  };

  const handlePreview = (layout: DashboardLayout) => {
    onPreviewLayout(layout);
    toast.info(`Previewing ${layoutOptions.find(l => l.type === layout)?.name}`);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <LayoutGrid className="w-5 h-5" />
          Dashboard Layout Options
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {layoutOptions.map((option) => (
            <div
              key={option.type}
              className={`relative p-4 border rounded-lg transition-all cursor-pointer hover:shadow-md ${
                currentLayout === option.type
                  ? 'border-primary bg-primary/5 shadow-md'
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => handleLayoutSelect(option.type)}
            >
              {/* Selection indicator */}
              {currentLayout === option.type && (
                <div className="absolute top-2 right-2">
                  <Badge variant="default" className="text-xs">
                    Active
                  </Badge>
                </div>
              )}

              {/* Recommended badge */}
              {option.recommended && currentLayout !== option.type && (
                <div className="absolute top-2 right-2">
                  <Badge variant="secondary" className="text-xs">
                    Recommended
                  </Badge>
                </div>
              )}

              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-center gap-2">
                  {option.icon}
                  <h3 className="font-medium">{option.name}</h3>
                </div>

                {/* Preview */}
                <div className="bg-muted/50 rounded p-3">
                  {option.preview}
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground">
                  {option.description}
                </p>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-2">
                  <Button
                    size="sm"
                    variant={currentLayout === option.type ? "default" : "outline"}
                    className="flex-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLayoutSelect(option.type);
                    }}
                  >
                    {currentLayout === option.type ? 'Selected' : 'Select'}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePreview(option.type);
                    }}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Layout Settings */}
        <div className="pt-4 border-t space-y-4">
          <h4 className="font-medium">Layout Settings</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Items per row (Desktop)</label>
              <select className="w-full px-3 py-2 border rounded-md bg-background">
                <option value="2">2 items</option>
                <option value="3">3 items</option>
                <option value="4">4 items</option>
                <option value="5">5 items</option>
                <option value="6">6 items</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Spacing</label>
              <select className="w-full px-3 py-2 border rounded-md bg-background">
                <option value="tight">Tight</option>
                <option value="normal">Normal</option>
                <option value="relaxed">Relaxed</option>
                <option value="loose">Loose</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Card size</label>
              <select className="w-full px-3 py-2 border rounded-md bg-background">
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Animation</label>
              <select className="w-full px-3 py-2 border rounded-md bg-background">
                <option value="none">None</option>
                <option value="fade">Fade</option>
                <option value="slide">Slide</option>
                <option value="scale">Scale</option>
              </select>
            </div>
          </div>
        </div>

        {/* Current Layout Info */}
        <div className="bg-muted/30 rounded-lg p-4">
          <div className="flex items-start gap-3">
            {layoutOptions.find(l => l.type === currentLayout)?.icon}
            <div>
              <h4 className="font-medium">
                Current Layout: {layoutOptions.find(l => l.type === currentLayout)?.name}
              </h4>
              <p className="text-sm text-muted-foreground mt-1">
                {layoutOptions.find(l => l.type === currentLayout)?.description}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DashboardLayoutOptions;
