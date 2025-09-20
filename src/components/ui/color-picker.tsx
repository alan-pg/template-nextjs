'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Palette } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
  label?: string;
  className?: string;
}

const PRESET_COLORS = [
  '#EF4444', '#F97316', '#F59E0B', '#EAB308',
  '#84CC16', '#22C55E', '#10B981', '#14B8A6',
  '#06B6D4', '#0EA5E9', '#3B82F6', '#6366F1',
  '#8B5CF6', '#A855F7', '#D946EF', '#EC4899',
  '#F43F5E', '#64748B', '#374151', '#111827'
];

export function ColorPicker({ value, onChange, label, className }: ColorPickerProps) {
  const [customColor, setCustomColor] = useState(value);
  const [showCustom, setShowCustom] = useState(false);

  const handlePresetClick = (color: string) => {
    onChange(color);
    setCustomColor(color);
    setShowCustom(false);
  };

  const handleCustomSubmit = () => {
    if (customColor && /^#[0-9A-F]{6}$/i.test(customColor)) {
      onChange(customColor);
      setShowCustom(false);
    }
  };

  return (
    <div className={cn('space-y-3', className)}>
      {label && (
        <label className="text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      
      {/* Cores preset */}
      <div className="grid grid-cols-5 gap-2">
        {PRESET_COLORS.map((color) => (
          <button
            key={color}
            onClick={() => handlePresetClick(color)}
            className={cn(
              'w-8 h-8 rounded-lg border-2 transition-all duration-200 hover:scale-110',
              value === color 
                ? 'border-foreground ring-2 ring-ring ring-offset-2' 
                : 'border-border hover:border-foreground'
            )}
            style={{ backgroundColor: color }}
            title={color}
          >
            {value === color && (
              <Check size={16} className="text-white drop-shadow-lg mx-auto" />
            )}
          </button>
        ))}
      </div>

      {/* Botão para cor customizada */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setShowCustom(!showCustom)}
        className="w-full"
      >
        <Palette size={16} className="mr-2" />
        Cor Personalizada
      </Button>

      {/* Input de cor customizada */}
      {showCustom && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="space-y-3"
        >
          <div className="flex gap-2">
            <div className="flex-1 space-y-2">
              <Input
                type="text"
                placeholder="#3B82F6"
                value={customColor}
                onChange={(e) => setCustomColor(e.target.value)}
                className="font-mono"
              />
              <Input
                type="color"
                value={customColor}
                onChange={(e) => setCustomColor(e.target.value)}
                className="h-8 w-full"
              />
            </div>
            <Button onClick={handleCustomSubmit} size="sm">
              <Check size={16} />
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// Componente para múltiplas cores
interface ColorSchemeEditorProps {
  scheme: {
    primary: string;
    secondary: string;
    accent: string;
  };
  onChange: (scheme: { primary: string; secondary: string; accent: string }) => void;
  className?: string;
}

export function ColorSchemeEditor({ scheme, onChange, className }: ColorSchemeEditorProps) {
  const updateColor = (key: keyof typeof scheme, color: string) => {
    onChange({
      ...scheme,
      [key]: color
    });
  };

  return (
    <Card className={cn('p-4 space-y-4', className)}>
      <div className="flex items-center gap-2 mb-4">
        <Palette className="h-4 w-4 text-primary" />
        <h4 className="font-medium">Editor de Cores</h4>
      </div>

      <ColorPicker
        label="Cor Primária"
        value={scheme.primary}
        onChange={(color) => updateColor('primary', color)}
      />

      <ColorPicker
        label="Cor Secundária"
        value={scheme.secondary}
        onChange={(color) => updateColor('secondary', color)}
      />

      <ColorPicker
        label="Cor de Destaque"
        value={scheme.accent}
        onChange={(color) => updateColor('accent', color)}
      />

      {/* Preview */}
      <div className="mt-4 p-3 border border-border rounded-lg">
        <p className="text-xs text-muted-foreground mb-2">Preview:</p>
        <div className="flex gap-2">
          <div 
            className="w-6 h-6 rounded"
            style={{ backgroundColor: scheme.primary }}
            title="Primária"
          />
          <div 
            className="w-6 h-6 rounded"
            style={{ backgroundColor: scheme.secondary }}
            title="Secundária"
          />
          <div 
            className="w-6 h-6 rounded"
            style={{ backgroundColor: scheme.accent }}
            title="Destaque"
          />
        </div>
      </div>
    </Card>
  );
}