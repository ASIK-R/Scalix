import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
  Layout, 
  GripVertical, 
  Eye, 
  EyeOff, 
  Settings as SettingsIcon,
  BarChart3,
  Calendar,
  MessageSquare,
  Activity,
  Users,
  FileText,
  TrendingUp,
  Clock,
  Star,
  Bookmark,
  Download,
  Upload,
  RefreshCcw,
  Maximize,
  Minimize
} from 'lucide-react';
import { toast } from 'sonner';

export interface Widget {
  id: string;
  title: string;
  type: string;
  size: 'small' | 'medium' | 'large' | 'full';
  position: { x: number; y: number };
  visible: boolean;
  resizable: boolean;
  movable: boolean;
  settings?: Record<string, string | number | boolean>;
}

interface WidgetArrangementProps {
  widgets: Widget[];
  onWidgetsChange: (widgets: Widget[]) => void;
  gridSize?: number;
  maxColumns?: number;
}

const availableWidgetTypes = [
  { type: 'stats', title: 'Statistics', icon: BarChart3, defaultSize: 'medium' as const },
  { type: 'calendar', title: 'Calendar', icon: Calendar, defaultSize: 'large' as const },
  { type: 'messages', title: 'Messages', icon: MessageSquare, defaultSize: 'medium' as const },
  { type: 'activity', title: 'Activity Feed', icon: Activity, defaultSize: 'medium' as const },
  { type: 'users', title: 'User Stats', icon: Users, defaultSize: 'small' as const },
  { type: 'documents', title: 'Recent Documents', icon: FileText, defaultSize: 'medium' as const },
  { type: 'trends', title: 'Trending', icon: TrendingUp, defaultSize: 'small' as const },
  { type: 'clock', title: 'World Clock', icon: Clock, defaultSize: 'small' as const },
  { type: 'favorites', title: 'Favorites', icon: Star, defaultSize: 'medium' as const },
  { type: 'bookmarks', title: 'Bookmarks', icon: Bookmark, defaultSize: 'medium' as const },
  { type: 'downloads', title: 'Downloads', icon: Download, defaultSize: 'small' as const },
  { type: 'uploads', title: 'Uploads', icon: Upload, defaultSize: 'small' as const }
];

const sizeOptions = [
  { value: 'small', label: 'Small (1x1)', width: 1, height: 1 },
  { value: 'medium', label: 'Medium (2x2)', width: 2, height: 2 },
  { value: 'large', label: 'Large (3x2)', width: 3, height: 2 },
  { value: 'full', label: 'Full Width (4x1)', width: 4, height: 1 }
];

const WidgetArrangement: React.FC<WidgetArrangementProps> = ({
  widgets,
  onWidgetsChange,
  gridSize = 4,
  maxColumns = 4
}) => {
  const [draggedWidget, setDraggedWidget] = useState<string | null>(null);
  const [showAddWidget, setShowAddWidget] = useState(false);
  const [editingWidget, setEditingWidget] = useState<string | null>(null);

  const handleDragStart = useCallback((e: React.DragEvent, widgetId: string) => {
    setDraggedWidget(widgetId);
    e.dataTransfer.effectAllowed = 'move';
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, targetPosition: { x: number; y: number }) => {
    e.preventDefault();
    
    if (!draggedWidget) return;

    const updatedWidgets = widgets.map(widget => 
      widget.id === draggedWidget 
        ? { ...widget, position: targetPosition }
        : widget
    );

    onWidgetsChange(updatedWidgets);
    setDraggedWidget(null);
    toast.success('Widget position updated');
  }, [draggedWidget, widgets, onWidgetsChange]);

  const handleWidgetToggle = (widgetId: string) => {
    const updatedWidgets = widgets.map(widget =>
      widget.id === widgetId 
        ? { ...widget, visible: !widget.visible }
        : widget
    );
    onWidgetsChange(updatedWidgets);
    toast.success('Widget visibility updated');
  };

  const handleWidgetResize = (widgetId: string, newSize: Widget['size']) => {
    const updatedWidgets = widgets.map(widget =>
      widget.id === widgetId 
        ? { ...widget, size: newSize }
        : widget
    );
    onWidgetsChange(updatedWidgets);
    toast.success('Widget size updated');
  };

  const handleAddWidget = (type: string) => {
    const widgetType = availableWidgetTypes.find(t => t.type === type);
    if (!widgetType) return;

    // Find next available position
    const occupiedPositions = widgets.map(w => w.position);
    let position = { x: 0, y: 0 };
    
    for (let y = 0; y < 10; y++) {
      for (let x = 0; x < maxColumns; x++) {
        const isOccupied = occupiedPositions.some(pos => pos.x === x && pos.y === y);
        if (!isOccupied) {
          position = { x, y };
          break;
        }
      }
      if (position.x !== 0 || position.y !== 0) break;
    }

    const newWidget: Widget = {
      id: Date.now().toString(),
      title: widgetType.title,
      type: widgetType.type,
      size: widgetType.defaultSize,
      position,
      visible: true,
      resizable: true,
      movable: true
    };

    onWidgetsChange([...widgets, newWidget]);
    setShowAddWidget(false);
    toast.success(`Added ${widgetType.title} widget`);
  };

  const handleRemoveWidget = (widgetId: string) => {
    const updatedWidgets = widgets.filter(widget => widget.id !== widgetId);
    onWidgetsChange(updatedWidgets);
    toast.success('Widget removed');
  };

  const handleResetLayout = () => {
    const resetWidgets = widgets.map((widget, index) => ({
      ...widget,
      position: { 
        x: index % maxColumns, 
        y: Math.floor(index / maxColumns) 
      },
      size: 'medium' as const,
      visible: true
    }));
    onWidgetsChange(resetWidgets);
    toast.success('Layout reset to default');
  };

  const renderWidgetIcon = (type: string) => {
    const widgetType = availableWidgetTypes.find(t => t.type === type);
    if (!widgetType) return <Layout className="w-4 h-4" />;
    const IconComponent = widgetType.icon;
    return <IconComponent className="w-4 h-4" />;
  };

  const renderWidgetPreview = (widget: Widget) => {
    const sizeInfo = sizeOptions.find(s => s.value === widget.size);
    const gridCols = `grid-cols-${sizeInfo?.width || 2}`;
    const gridRows = `grid-rows-${sizeInfo?.height || 2}`;
    
    return (
      <div
        key={widget.id}
        className={`relative border-2 border-dashed border-primary/30 bg-primary/5 rounded-lg p-3 cursor-move transition-all hover:border-primary/50 hover:bg-primary/10 ${
          !widget.visible ? 'opacity-50' : ''
        }`}
        draggable={widget.movable}
        onDragStart={(e) => handleDragStart(e, widget.id)}
        style={{
          gridColumn: `span ${sizeInfo?.width || 2}`,
          gridRow: `span ${sizeInfo?.height || 2}`,
          minHeight: sizeInfo?.height === 1 ? '80px' : '120px'
        }}
      >
        {/* Widget Header */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <GripVertical className="w-4 h-4 text-muted-foreground" />
            {renderWidgetIcon(widget.type)}
            <span className="text-sm font-medium truncate">{widget.title}</span>
          </div>
          <div className="flex items-center gap-1">
            <Badge variant="secondary" className="text-xs">
              {widget.size}
            </Badge>
            {!widget.visible && <EyeOff className="w-3 h-3 text-muted-foreground" />}
          </div>
        </div>

        {/* Widget Content Preview */}
        <div className="space-y-2">
          <div className="bg-background/60 rounded h-2 w-3/4"></div>
          <div className="bg-background/60 rounded h-2 w-1/2"></div>
          {sizeInfo?.height && sizeInfo.height > 1 && (
            <>
              <div className="bg-background/60 rounded h-2 w-2/3"></div>
              <div className="bg-background/60 rounded h-2 w-3/5"></div>
            </>
          )}
        </div>

        {/* Widget Actions */}
        <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-1">
            <Button
              size="sm"
              variant="ghost"
              className="h-6 w-6 p-0"
              onClick={() => handleWidgetToggle(widget.id)}
            >
              {widget.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-6 w-6 p-0"
              onClick={() => setEditingWidget(editingWidget === widget.id ? null : widget.id)}
            >
              <SettingsIcon className="w-3 h-3" />
            </Button>
          </div>
        </div>
      </div>
    );
  };

  const createGridLayout = () => {
    const maxX = Math.max(...widgets.map(w => w.position.x), maxColumns - 1);
    const maxY = Math.max(...widgets.map(w => w.position.y), 2);
    
    const gridItems = [];
    for (let y = 0; y <= maxY; y++) {
      for (let x = 0; x <= maxX; x++) {
        const widget = widgets.find(w => w.position.x === x && w.position.y === y);
        if (widget) {
          gridItems.push(renderWidgetPreview(widget));
        } else {
          gridItems.push(
            <div
              key={`empty-${x}-${y}`}
              className="border border-dashed border-muted-foreground/20 rounded-lg bg-muted/10 flex items-center justify-center min-h-[80px] transition-colors hover:border-primary/30 hover:bg-primary/5"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, { x, y })}
            >
              <span className="text-xs text-muted-foreground">Drop here</span>
            </div>
          );
        }
      }
    }
    
    return gridItems;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Layout className="w-5 h-5" />
          Widget Arrangement
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={() => setShowAddWidget(!showAddWidget)}
            >
              <Layout className="w-4 h-4 mr-1" />
              Add Widget
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleResetLayout}
            >
              <RefreshCcw className="w-4 h-4 mr-1" />
              Reset Layout
            </Button>
          </div>
          <div className="text-sm text-muted-foreground">
            {widgets.filter(w => w.visible).length} visible widgets
          </div>
        </div>

        {/* Add Widget Panel */}
        {showAddWidget && (
          <Card className="border-dashed">
            <CardHeader>
              <CardTitle className="text-lg">Add Widget</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {availableWidgetTypes
                  .filter(type => !widgets.some(w => w.type === type.type))
                  .map((type) => (
                    <div
                      key={type.type}
                      className="flex items-center gap-2 p-3 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                      onClick={() => handleAddWidget(type.type)}
                    >
                      <type.icon className="w-5 h-5" />
                      <div>
                        <div className="text-sm font-medium">{type.title}</div>
                        <div className="text-xs text-muted-foreground">{type.defaultSize}</div>
                      </div>
                    </div>
                  ))}
              </div>
              {availableWidgetTypes.filter(type => !widgets.some(w => w.type === type.type)).length === 0 && (
                <p className="text-center text-muted-foreground py-4">
                  All available widgets have been added
                </p>
              )}
            </CardContent>
          </Card>
        )}

        {/* Widget Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Widget Layout</Label>
            <div className="text-xs text-muted-foreground">
              Drag widgets to rearrange them
            </div>
          </div>
          
          <div 
            className={`grid gap-4 auto-rows-min`}
            style={{ gridTemplateColumns: `repeat(${maxColumns}, minmax(0, 1fr))` }}
          >
            {widgets.map(widget => renderWidgetPreview(widget))}
            
            {/* Empty slots for dropping */}
            {widgets.length === 0 && (
              <div className="col-span-full text-center py-12 text-muted-foreground">
                <Layout className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No widgets configured</p>
                <p className="text-sm">Add some widgets to get started</p>
              </div>
            )}
          </div>
        </div>

        {/* Widget Settings */}
        <div className="space-y-4">
          <Label>Widget Settings</Label>
          <div className="space-y-3">
            {widgets.map((widget) => (
              <div key={widget.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  {renderWidgetIcon(widget.type)}
                  <div>
                    <div className="font-medium">{widget.title}</div>
                    <div className="text-sm text-muted-foreground">
                      Position: ({widget.position.x}, {widget.position.y}) • Size: {widget.size}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={widget.size}
                    onChange={(e) => handleWidgetResize(widget.id, e.target.value as Widget['size'])}
                    className="px-2 py-1 text-sm border rounded bg-background"
                  >
                    {sizeOptions.map((size) => (
                      <option key={size.value} value={size.value}>
                        {size.label}
                      </option>
                    ))}
                  </select>

                  <Switch
                    checked={widget.visible}
                    onCheckedChange={() => handleWidgetToggle(widget.id)}
                  />

                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleRemoveWidget(widget.id)}
                  >
                    <Minimize className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Layout Info */}
        <div className="bg-muted/30 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Layout className="w-5 h-5 mt-0.5" />
            <div>
              <h4 className="font-medium">Layout Information</h4>
              <p className="text-sm text-muted-foreground mt-1">
                Current layout: {maxColumns} columns grid with {widgets.length} widgets 
                ({widgets.filter(w => w.visible).length} visible)
              </p>
              <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                <span>Small: {widgets.filter(w => w.size === 'small').length}</span>
                <span>Medium: {widgets.filter(w => w.size === 'medium').length}</span>
                <span>Large: {widgets.filter(w => w.size === 'large').length}</span>
                <span>Full: {widgets.filter(w => w.size === 'full').length}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WidgetArrangement;
