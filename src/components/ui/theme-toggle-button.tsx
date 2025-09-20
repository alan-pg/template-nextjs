'use client';

import { Settings } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '@/contexts/theme-context';
import { Button } from '@/components/ui/button';

export function ThemeToggleButton() {
  const { setCustomizerOpen } = useTheme();

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.5 }}
      className="fixed bottom-6 right-6 z-40"
    >
      <Button
        onClick={() => setCustomizerOpen(true)}
        size="lg"
        className="h-14 w-14 rounded-full shadow-lg bg-primary-theme hover:bg-primary-theme/90 text-white"
      >
        <Settings className="h-6 w-6" />
      </Button>
    </motion.div>
  );
}