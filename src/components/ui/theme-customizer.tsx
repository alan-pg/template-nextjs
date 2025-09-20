'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Settings, Palette, Layout, Type, Globe, RotateCcw, Download, Upload, Sparkles } from 'lucide-react';
import { useTheme } from '@/contexts/theme-context';
import { COLOR_SCHEMES, FONT_FAMILIES, LayoutType, ThemeMode, DEFAULT_THEME_CONFIG } from '@/lib/theme-config';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ColorSchemeEditor } from '@/components/ui/color-picker';

export function ThemeCustomizer() {
  const { config, updateConfig, resetToDefault, isCustomizerOpen, setCustomizerOpen } = useTheme();
  const [activeTab, setActiveTab] = useState<'basic' | 'advanced' | 'presets'>('basic');
  const [customScheme, setCustomScheme] = useState({
    primary: '#3B82F6',
    secondary: '#64748B',
    accent: '#6366F1'
  });

  const exportConfig = () => {
    const configJson = JSON.stringify(config, null, 2);
    const blob = new Blob([configJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'theme-config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importConfig = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedConfig = JSON.parse(e.target?.result as string);
          updateConfig(importedConfig);
        } catch (error) {
          console.error('Erro ao importar configuração:', error);
        }
      };
      reader.readAsText(file);
    }
  };

  const presetThemes = [
    { name: 'Corporativo', config: { ...DEFAULT_THEME_CONFIG, colorScheme: 'default', layout: 'default' } },
    { name: 'Criativo', config: { ...DEFAULT_THEME_CONFIG, colorScheme: 'theme2', layout: 'horizontal', fontFamily: 'poppins' } },
    { name: 'Minimalista', config: { ...DEFAULT_THEME_CONFIG, colorScheme: 'theme6', layout: 'mini', fontFamily: 'public-sans' } },
    { name: 'Vibrante', config: { ...DEFAULT_THEME_CONFIG, colorScheme: 'theme1', mode: 'dark', fontFamily: 'inter' } },
  ];

  if (!isCustomizerOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50"
        onClick={() => setCustomizerOpen(false)}
      >
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 20 }}
          className="absolute right-0 top-0 h-full w-80 bg-white dark:bg-gray-900 shadow-2xl overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-primary-theme" />
              <h3 className="text-lg font-semibold">Theme Customization</h3>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCustomizerOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-border">
            {[
              { id: 'basic', label: 'Básico', icon: Settings },
              { id: 'advanced', label: 'Avançado', icon: Palette },
              { id: 'presets', label: 'Presets', icon: Sparkles }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-primary border-b-2 border-primary bg-primary/5'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6 space-y-6">
            {/* Tab: Básico */}
            {activeTab === 'basic' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Theme Layout */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Layout className="h-4 w-4 text-primary" />
                    <h4 className="font-medium">Layout</h4>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'default', label: 'Default' },
                      { id: 'horizontal', label: 'Horizontal' },
                      { id: 'mini', label: 'Mini' }
                    ].map((layout) => (
                      <Card
                        key={layout.id}
                        className={`p-3 cursor-pointer transition-colors border-2 ${
                          config.layout === layout.id
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-muted-foreground'
                        }`}
                        onClick={() => updateConfig({ layout: layout.id as LayoutType })}
                      >
                        <div className="text-center">
                          <div className="h-6 bg-muted rounded mb-2"></div>
                          <span className="text-xs font-medium">{layout.label}</span>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Theme Mode */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Settings className="h-4 w-4 text-primary" />
                    <h4 className="font-medium">Modo</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'light', label: 'Claro' },
                      { id: 'dark', label: 'Escuro' }
                    ].map((mode) => (
                      <Card
                        key={mode.id}
                        className={`p-3 cursor-pointer transition-colors border-2 ${
                          config.mode === mode.id
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-muted-foreground'
                        }`}
                        onClick={() => updateConfig({ mode: mode.id as ThemeMode })}
                      >
                        <div className="text-center">
                          <div className={`h-6 rounded mb-2 ${
                            mode.id === 'light' ? 'bg-white border' : 'bg-gray-800'
                          }`}></div>
                          <span className="text-xs font-medium">{mode.label}</span>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Color Scheme */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Palette className="h-4 w-4 text-primary" />
                    <h4 className="font-medium">Esquema de Cores</h4>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {COLOR_SCHEMES.map((scheme) => (
                      <Card
                        key={scheme.id}
                        className={`p-3 cursor-pointer transition-colors border-2 ${
                          config.colorScheme === scheme.id
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-muted-foreground'
                        }`}
                        onClick={() => updateConfig({ colorScheme: scheme.id })}
                      >
                        <div className="text-center">
                          <div 
                            className="h-6 rounded mb-2 mx-auto w-full"
                            style={{ backgroundColor: scheme.primary }}
                          ></div>
                          <span className="text-xs font-medium">{scheme.name}</span>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Layout Width */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Layout className="h-4 w-4 text-primary" />
                    <h4 className="font-medium">Largura</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'fluid', label: 'Fluido' },
                      { id: 'container', label: 'Container' }
                    ].map((width) => (
                      <Card
                        key={width.id}
                        className={`p-3 cursor-pointer transition-colors border-2 ${
                          config.width === width.id
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-muted-foreground'
                        }`}
                        onClick={() => updateConfig({ width: width.id as 'fluid' | 'container' })}
                      >
                        <div className="text-center">
                          <div className="h-6 bg-muted rounded mb-2"></div>
                          <span className="text-xs font-medium">{width.label}</span>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Font Family */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Type className="h-4 w-4 text-primary" />
                    <h4 className="font-medium">Fonte</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {FONT_FAMILIES.map((font) => (
                      <Card
                        key={font.id}
                        className={`p-3 cursor-pointer transition-colors border-2 ${
                          config.fontFamily === font.id
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-muted-foreground'
                        }`}
                        onClick={() => updateConfig({ fontFamily: font.id as any })}
                      >
                        <div className="text-center">
                          <div className={`text-lg font-bold mb-1 ${font.class}`}>Aa</div>
                          <span className="text-xs font-medium">{font.name}</span>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab: Avançado */}
            {activeTab === 'advanced' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <ColorSchemeEditor
                  scheme={customScheme}
                  onChange={setCustomScheme}
                />

                {/* Direção do Menu */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Globe className="h-4 w-4 text-primary" />
                    <h4 className="font-medium">Direção</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'ltr', label: 'LTR' },
                      { id: 'rtl', label: 'RTL' }
                    ].map((dir) => (
                      <Card
                        key={dir.id}
                        className={`p-3 cursor-pointer transition-colors border-2 ${
                          config.direction === dir.id
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-muted-foreground'
                        }`}
                        onClick={() => updateConfig({ direction: dir.id as 'ltr' | 'rtl' })}
                      >
                        <div className="text-center">
                          <div className="h-6 bg-muted rounded mb-2"></div>
                          <span className="text-xs font-medium">{dir.label}</span>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab: Presets */}
            {activeTab === 'presets' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div>
                  <h4 className="font-medium mb-4">Temas Predefinidos</h4>
                  <div className="space-y-3">
                    {presetThemes.map((preset) => (
                      <Card
                        key={preset.name}
                        className="p-4 cursor-pointer hover:bg-accent transition-colors"
                        onClick={() => updateConfig(preset.config)}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{preset.name}</span>
                          <Button variant="ghost" size="sm">
                            Aplicar
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Actions */}
            <div className="border-t border-border pt-6 space-y-3">
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetToDefault}
                  className="flex-1"
                >
                  <RotateCcw size={16} className="mr-2" />
                  Reset
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={exportConfig}
                  className="flex-1"
                >
                  <Download size={16} className="mr-2" />
                  Exportar
                </Button>
              </div>
              <div className="relative">
                <input
                  type="file"
                  accept=".json"
                  onChange={importConfig}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <Button variant="outline" size="sm" className="w-full">
                  <Upload size={16} className="mr-2" />
                  Importar Configuração
                </Button>
              </div>
            </div>
          </div>

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}