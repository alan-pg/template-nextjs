'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Settings, Palette, Layout, Type, Globe } from 'lucide-react';
import { useTheme } from '@/contexts/theme-context';
import { COLOR_SCHEMES, FONT_FAMILIES, LayoutType, ThemeMode } from '@/lib/theme-config';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function ThemeCustomizer() {
  const { config, updateConfig, isCustomizerOpen, setCustomizerOpen } = useTheme();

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

          <div className="p-6 space-y-8">
            {/* Theme Layout */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Layout className="h-4 w-4 text-primary-theme" />
                <h4 className="font-medium">Theme Layout</h4>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Choose your layout
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { 
                    id: 'default', 
                    label: 'Default',
                    preview: (
                      <div className="flex h-8 gap-1">
                        <div className="w-3 bg-gray-400 dark:bg-gray-500 rounded"></div>
                        <div className="flex-1 bg-gray-300 dark:bg-gray-600 rounded"></div>
                      </div>
                    )
                  },
                  { 
                    id: 'horizontal', 
                    label: 'Horizontal',
                    preview: (
                      <div className="space-y-1">
                        <div className="h-2 bg-gray-400 dark:bg-gray-500 rounded"></div>
                        <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded"></div>
                      </div>
                    )
                  },
                  { 
                    id: 'mini', 
                    label: 'Mini Drawer',
                    preview: (
                      <div className="flex h-8 gap-1">
                        <div className="w-1.5 bg-gray-400 dark:bg-gray-500 rounded"></div>
                        <div className="flex-1 bg-gray-300 dark:bg-gray-600 rounded"></div>
                      </div>
                    )
                  }
                ].map((layout) => (
                  <Card
                    key={layout.id}
                    className={`p-3 cursor-pointer transition-colors border-2 ${
                      config.layout === layout.id
                        ? 'border-primary-theme bg-blue-50 dark:bg-blue-950'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                    }`}
                    onClick={() => updateConfig({ layout: layout.id as LayoutType })}
                  >
                    <div className="text-center">
                      <div className="mb-2">
                        {layout.preview}
                      </div>
                      <span className="text-xs font-medium">{layout.label}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Menu Direction */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Globe className="h-4 w-4 text-primary-theme" />
                <h4 className="font-medium">Menu Direction</h4>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Choose RTL or LTR menu direction
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'ltr', label: 'LTR' },
                  { id: 'rtl', label: 'RTL' }
                ].map((dir) => (
                  <Card
                    key={dir.id}
                    className={`p-3 cursor-pointer transition-colors border-2 ${
                      config.direction === dir.id
                        ? 'border-primary-theme bg-blue-50 dark:bg-blue-950'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                    }`}
                    onClick={() => updateConfig({ direction: dir.id as 'ltr' | 'rtl' })}
                  >
                    <div className="text-center">
                      <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
                      <span className="text-xs font-medium">{dir.label}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Theme Mode */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Settings className="h-4 w-4 text-primary-theme" />
                <h4 className="font-medium">Theme Mode</h4>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Choose light or dark mode
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'light', label: 'Light' },
                  { id: 'dark', label: 'Dark' }
                ].map((mode) => (
                  <Card
                    key={mode.id}
                    className={`p-3 cursor-pointer transition-colors border-2 ${
                      config.mode === mode.id
                        ? 'border-primary-theme bg-blue-50 dark:bg-blue-950'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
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
                <Palette className="h-4 w-4 text-primary-theme" />
                <h4 className="font-medium">Color Scheme</h4>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Choose your primary theme color
              </p>
              <div className="grid grid-cols-3 gap-3">
                {COLOR_SCHEMES.map((scheme) => (
                  <Card
                    key={scheme.id}
                    className={`p-3 cursor-pointer transition-colors border-2 ${
                      config.colorScheme === scheme.id
                        ? 'border-primary-theme bg-blue-50 dark:bg-blue-950'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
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
                <Layout className="h-4 w-4 text-primary-theme" />
                <h4 className="font-medium">Layout Width</h4>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Choose fluid or container layout
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'fluid', label: 'Fluid' },
                  { id: 'container', label: 'Container' }
                ].map((width) => (
                  <Card
                    key={width.id}
                    className={`p-3 cursor-pointer transition-colors border-2 ${
                      config.width === width.id
                        ? 'border-primary-theme bg-blue-50 dark:bg-blue-950'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                    }`}
                    onClick={() => updateConfig({ width: width.id as 'fluid' | 'container' })}
                  >
                    <div className="text-center">
                      <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
                      <span className="text-xs font-medium">{width.label}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Font Family */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Type className="h-4 w-4 text-primary-theme" />
                <h4 className="font-medium">Font Family</h4>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Choose your font family
              </p>
              <div className="grid grid-cols-2 gap-3">
                {FONT_FAMILIES.map((font) => (
                  <Card
                    key={font.id}
                    className={`p-3 cursor-pointer transition-colors border-2 ${
                      config.fontFamily === font.id
                        ? 'border-primary-theme bg-blue-50 dark:bg-blue-950'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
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
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}