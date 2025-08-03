import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Palette, Eye, Check, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  border: string;
}

interface ThemeColorPickerProps {
  colors: ThemeColors;
  onColorsChange: (colors: ThemeColors) => void;
  onPreview: (colors: ThemeColors) => void;
  onResetToDefault: () => void;
}

const defaultColors: ThemeColors = {
  primary: '#3b82f6',
  secondary: '#64748b',
  accent: '#8b5cf6',
  background: '#ffffff',
  foreground: '#0f172a',
  muted: '#f1f5f9',
  border: '#e2e8f0'
};

const presetThemes = [
  {
    name: 'Ocean Blue',
    colors: {
      primary: '#0ea5e9',
      secondary: '#0284c7',
      accent: '#06b6d4',
      background: '#f8fafc',
      foreground: '#0f172a',
      muted: '#f1f5f9',
      border: '#cbd5e1'
    }
  },
  {
    name: 'Forest Green',
    colors: {
      primary: '#059669',
      secondary: '#047857',
      accent: '#10b981',
      background: '#f9fafb',
      foreground: '#111827',
      muted: '#f3f4f6',
      border: '#d1d5db'
    }
  },
  {
    name: 'Sunset Orange',
    colors: {
      primary: '#ea580c',
      secondary: '#dc2626',
      accent: '#f59e0b',
      background: '#fefefe',
      foreground: '#1f2937',
      muted: '#f9fafb',
      border: '#e5e7eb'
    }
  },
  {
    name: 'Royal Purple',
    colors: {
      primary: '#7c3aed',
      secondary: '#6d28d9',
      accent: '#a855f7',
      background: '#fefefe',
      foreground: '#1f2937',
      muted: '#f9fafb',
      border: '#e5e7eb'
    }
  },
  {
    name: 'Midnight Dark',
    colors: {
      primary: '#3b82f6',
      secondary: '#6366f1',
      accent: '#8b5cf6',
      background: '#0f172a',
      foreground: '#f8fafc',
      muted: '#1e293b',
      border: '#334155'
    }
  }
];

const ThemeColorPicker: React.FC<ThemeColorPickerProps> = ({
  colors,
  onColorsChange,
  onPreview,
  onResetToDefault
}) => {
  const [previewMode, setPreviewMode] = useState(false);
  const [originalColors, setOriginalColors] = useState<ThemeColors>(colors);

  useEffect(() => {
    setOriginalColors(colors);
  }, [colors]);

  const handleColorChange = (colorKey: keyof ThemeColors, value: string) => {
    const newColors = { ...colors, [colorKey]: value };
    onColorsChange(newColors);
  };

  const handlePreview = () => {
    if (previewMode) {
      // Exit preview mode - restore original colors
      onColorsChange(originalColors);
      setPreviewMode(false);
      toast.info('Preview ended - restored original colors');
    } else {
      // Enter preview mode
      setPreviewMode(true);
      onPreview(colors);
      toast.success('Preview mode activated - changes applied temporarily');
    }
  };

  const handleApplyPreset = (preset: typeof presetThemes[0]) => {
    onColorsChange(preset.colors);
    toast.success(`Applied ${preset.name} theme`);
  };

  const handleReset = () => {
    onResetToDefault();
    setPreviewMode(false);
    toast.success('Colors reset to default');
  };

  const generateColorPreview = (themeColors: ThemeColors) => (
    <div className="w-full h-24 rounded-lg border overflow-hidden grid grid-cols-7 gap-0">
      {Object.entries(themeColors).map(([key, color]) => (
        <div
          key={key}
          className="flex-1 h-full"
          style={{ backgroundColor: color }}
          title={`${key}: ${color}`}
        />
      ))}
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Palette className="w-5 h-5" />
          Theme Color Picker
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Theme Preview */}
        <div className="space-y-2">
          <Label>Current Theme Preview</Label>
          {generateColorPreview(colors)}
        </div>

        {/* Color Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(colors).map(([colorKey, colorValue]) => (
            <div key={colorKey} className="space-y-2">
              <Label htmlFor={colorKey} className="capitalize">
                {colorKey.replace(/([A-Z])/g, ' $1').trim()}
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  id={colorKey}
                  type="color"
                  value={colorValue}
                  onChange={(e) => handleColorChange(colorKey as keyof ThemeColors, e.target.value)}
                  className="w-16 h-10 p-1 rounded cursor-pointer"
                />
                <Input
                  type="text"
                  value={colorValue}
                  onChange={(e) => handleColorChange(colorKey as keyof ThemeColors, e.target.value)}
                  placeholder="#000000"
                  className="flex-1 font-mono text-sm"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Preset Themes */}
        <div className="space-y-3">
          <Label>Preset Themes</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {presetThemes.map((preset) => (
              <div
                key={preset.name}
                className="space-y-2 p-3 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                onClick={() => handleApplyPreset(preset)}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{preset.name}</span>
                  <Button size="sm" variant="ghost" className="h-6 px-2">
                    <Check className="w-3 h-3" />
                  </Button>
                </div>
                {generateColorPreview(preset.colors)}
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t">
          <Button
            variant="outline"
            onClick={handleReset}
            className="flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset to Default
          </Button>
          
          <div className="flex items-center gap-2">
            <Button
              variant={previewMode ? "destructive" : "secondary"}
              onClick={handlePreview}
              className="flex items-center gap-2"
            >
              <Eye className="w-4 h-4" />
              {previewMode ? 'Exit Preview' : 'Preview Changes'}
            </Button>
          </div>
        </div>

        {previewMode && (
          <div className="p-3 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <p className="text-sm text-blue-700 dark:text-blue-300">
              <Eye className="w-4 h-4 inline mr-1" />
              Preview mode is active. Colors are applied temporarily. Click "Exit Preview" to restore original colors or save to make changes permanent.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ThemeColorPicker;
