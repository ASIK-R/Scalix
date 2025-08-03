import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Zap, 
  Plus, 
  Trash2, 
  Edit, 
  Move, 
  Eye, 
  EyeOff,
  Settings,
  User,
  FileText,
  Mail,
  Calendar,
  Download,
  Upload,
  Search,
  Heart,
  Star,
  Bookmark,
  Share,
  Copy,
  Archive,
  Home,
  Bell,
  MessageCircle,
  ShoppingCart,
  CreditCard,
  Database,
  BarChart,
  Filter,
  SortAsc
} from 'lucide-react';
import { toast } from 'sonner';

export interface QuickAction {
  id: string;
  label: string;
  icon: string;
  action: string;
  visible: boolean;
  order: number;
  color?: string;
  size?: 'sm' | 'md' | 'lg';
}

interface QuickActionCustomizerProps {
  actions: QuickAction[];
  onActionsChange: (actions: QuickAction[]) => void;
  maxActions?: number;
}

const availableIcons = {
  settings: Settings,
  user: User,
  fileText: FileText,
  mail: Mail,
  calendar: Calendar,
  download: Download,
  upload: Upload,
  search: Search,
  heart: Heart,
  star: Star,
  bookmark: Bookmark,
  share: Share,
  copy: Copy,
  archive: Archive,
  home: Home,
  bell: Bell,
  messageCircle: MessageCircle,
  shoppingCart: ShoppingCart,
  creditCard: CreditCard,
  database: Database,
  barChart: BarChart,
  filter: Filter,
  sortAsc: SortAsc,
  plus: Plus,
  edit: Edit,
  trash2: Trash2
};

const predefinedActions: Omit<QuickAction, 'id' | 'order'>[] = [
  { label: 'Settings', icon: 'settings', action: '/settings', visible: true, color: '#64748b' },
  { label: 'Profile', icon: 'user', action: '/profile', visible: true, color: '#3b82f6' },
  { label: 'Messages', icon: 'mail', action: '/messages', visible: true, color: '#10b981' },
  { label: 'Calendar', icon: 'calendar', action: '/calendar', visible: true, color: '#f59e0b' },
  { label: 'Downloads', icon: 'download', action: '/downloads', visible: true, color: '#8b5cf6' },
  { label: 'Favorites', icon: 'heart', action: '/favorites', visible: true, color: '#ef4444' },
  { label: 'Bookmarks', icon: 'bookmark', action: '/bookmarks', visible: true, color: '#06b6d4' },
  { label: 'Archive', icon: 'archive', action: '/archive', visible: true, color: '#6b7280' },
  { label: 'Analytics', icon: 'barChart', action: '/analytics', visible: true, color: '#059669' },
  { label: 'Shopping', icon: 'shoppingCart', action: '/shop', visible: true, color: '#dc2626' }
];

const QuickActionCustomizer: React.FC<QuickActionCustomizerProps> = ({
  actions,
  onActionsChange,
  maxActions = 10
}) => {
  const [editingAction, setEditingAction] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAction, setNewAction] = useState<Partial<QuickAction>>({
    label: '',
    icon: 'settings',
    action: '',
    visible: true,
    color: '#3b82f6',
    size: 'md'
  });

  const handleAddAction = () => {
    if (!newAction.label || !newAction.action) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (actions.length >= maxActions) {
      toast.error(`Maximum ${maxActions} actions allowed`);
      return;
    }

    const action: QuickAction = {
      id: Date.now().toString(),
      label: newAction.label!,
      icon: newAction.icon!,
      action: newAction.action!,
      visible: newAction.visible!,
      order: actions.length,
      color: newAction.color,
      size: newAction.size
    };

    onActionsChange([...actions, action]);
    setNewAction({
      label: '',
      icon: 'settings',
      action: '',
      visible: true,
      color: '#3b82f6',
      size: 'md'
    });
    setShowAddForm(false);
    toast.success('Quick action added successfully');
  };

  const handleUpdateAction = (id: string, updates: Partial<QuickAction>) => {
    const updatedActions = actions.map(action =>
      action.id === id ? { ...action, ...updates } : action
    );
    onActionsChange(updatedActions);
    toast.success('Action updated successfully');
  };

  const handleDeleteAction = (id: string) => {
    const updatedActions = actions.filter(action => action.id !== id);
    onActionsChange(updatedActions);
    toast.success('Action deleted successfully');
  };

  const handleReorderAction = (id: string, direction: 'up' | 'down') => {
    const currentIndex = actions.findIndex(action => action.id === id);
    if (
      (direction === 'up' && currentIndex === 0) ||
      (direction === 'down' && currentIndex === actions.length - 1)
    ) {
      return;
    }

    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    const reorderedActions = [...actions];
    [reorderedActions[currentIndex], reorderedActions[newIndex]] = 
    [reorderedActions[newIndex], reorderedActions[currentIndex]];

    // Update order values
    reorderedActions.forEach((action, index) => {
      action.order = index;
    });

    onActionsChange(reorderedActions);
    toast.success('Actions reordered successfully');
  };

  const handleAddPredefined = (predefined: Omit<QuickAction, 'id' | 'order'>) => {
    if (actions.length >= maxActions) {
      toast.error(`Maximum ${maxActions} actions allowed`);
      return;
    }

    const action: QuickAction = {
      ...predefined,
      id: Date.now().toString(),
      order: actions.length
    };

    onActionsChange([...actions, action]);
    toast.success(`Added ${predefined.label} to quick actions`);
  };

  const renderIcon = (iconName: string, className?: string) => {
    const IconComponent = availableIcons[iconName as keyof typeof availableIcons];
    return IconComponent ? <IconComponent className={className} /> : <Settings className={className} />;
  };

  const getVisibleActions = () => actions.filter(action => action.visible);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="w-5 h-5" />
          Quick Action Buttons
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Actions Preview */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Current Quick Actions ({getVisibleActions().length}/{maxActions})</Label>
            <Button
              size="sm"
              onClick={() => setShowAddForm(!showAddForm)}
              disabled={actions.length >= maxActions}
            >
              <Plus className="w-4 h-4 mr-1" />
              Add Action
            </Button>
          </div>
          
          <div className="flex flex-wrap gap-2 p-4 bg-muted/30 rounded-lg min-h-[60px]">
            {getVisibleActions().length === 0 ? (
              <p className="text-sm text-muted-foreground">No quick actions configured</p>
            ) : (
              getVisibleActions().map((action) => (
                <Button
                  key={action.id}
                  size={action.size || 'md'}
                  variant="outline"
                  className="flex items-center gap-2"
                  style={{ borderColor: action.color }}
                >
                  {renderIcon(action.icon, "w-4 h-4")}
                  {action.label}
                </Button>
              ))
            )}
          </div>
        </div>

        {/* Add New Action Form */}
        {showAddForm && (
          <Card className="border-dashed">
            <CardHeader>
              <CardTitle className="text-lg">Add New Quick Action</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="new-label">Label *</Label>
                  <Input
                    id="new-label"
                    value={newAction.label}
                    onChange={(e) => setNewAction({ ...newAction, label: e.target.value })}
                    placeholder="e.g., Settings"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="new-action">Action/URL *</Label>
                  <Input
                    id="new-action"
                    value={newAction.action}
                    onChange={(e) => setNewAction({ ...newAction, action: e.target.value })}
                    placeholder="e.g., /settings or https://..."
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="new-icon">Icon</Label>
                  <select
                    id="new-icon"
                    className="w-full px-3 py-2 border rounded-md bg-background"
                    value={newAction.icon}
                    onChange={(e) => setNewAction({ ...newAction, icon: e.target.value })}
                  >
                    {Object.keys(availableIcons).map((iconName) => (
                      <option key={iconName} value={iconName}>
                        {iconName.charAt(0).toUpperCase() + iconName.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="new-color">Color</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="new-color"
                      type="color"
                      value={newAction.color}
                      onChange={(e) => setNewAction({ ...newAction, color: e.target.value })}
                      className="w-16 h-10 p-1"
                    />
                    <Input
                      type="text"
                      value={newAction.color}
                      onChange={(e) => setNewAction({ ...newAction, color: e.target.value })}
                      className="flex-1 font-mono text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center gap-2">
                  <Switch
                    checked={newAction.visible}
                    onCheckedChange={(checked) => setNewAction({ ...newAction, visible: checked })}
                  />
                  <Label>Visible</Label>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="outline" onClick={() => setShowAddForm(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddAction}>
                    Add Action
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Actions List */}
        <div className="space-y-3">
          <Label>Manage Actions</Label>
          <div className="space-y-2">
            {actions.map((action, index) => (
              <div key={action.id} className="flex items-center gap-3 p-3 border rounded-lg">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  {renderIcon(action.icon, "w-5 h-5")}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium truncate">{action.label}</span>
                      {!action.visible && <Badge variant="secondary">Hidden</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{action.action}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleUpdateAction(action.id, { visible: !action.visible })}
                  >
                    {action.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </Button>

                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleReorderAction(action.id, 'up')}
                    disabled={index === 0}
                  >
                    <Move className="w-4 h-4" />
                  </Button>

                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setEditingAction(editingAction === action.id ? null : action.id)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>

                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDeleteAction(action.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}

            {actions.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Zap className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No quick actions configured yet</p>
                <p className="text-sm">Add some actions to get started</p>
              </div>
            )}
          </div>
        </div>

        {/* Predefined Actions */}
        <div className="space-y-3">
          <Label>Add Predefined Actions</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {predefinedActions
              .filter(predefined => !actions.some(action => action.label === predefined.label))
              .map((predefined) => (
                <div
                  key={predefined.label}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    {renderIcon(predefined.icon, "w-4 h-4")}
                    <span className="text-sm font-medium">{predefined.label}</span>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleAddPredefined(predefined)}
                    disabled={actions.length >= maxActions}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default QuickActionCustomizer;
