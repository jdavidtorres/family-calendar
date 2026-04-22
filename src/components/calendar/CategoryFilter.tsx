import { EventCategory, EVENT_CATEGORIES } from '@/types/event';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Funnel, X } from '@phosphor-icons/react';
import { motion, AnimatePresence } from 'framer-motion';

interface CategoryFilterProps {
  selectedCategories: EventCategory[];
  onToggleCategory: (category: EventCategory) => void;
  onClearFilters: () => void;
  eventCounts: Record<EventCategory, number>;
}

export function CategoryFilter({
  selectedCategories,
  onToggleCategory,
  onClearFilters,
  eventCounts,
}: CategoryFilterProps) {
  const hasActiveFilters = selectedCategories.length > 0;
  const totalEvents = Object.values(eventCounts).reduce((sum, count) => sum + count, 0);

  return (
    <Card className="p-4 md:p-5 shadow-md">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Funnel size={20} weight="bold" className="text-primary" />
          <h3 className="text-lg font-bold">Filter by Category</h3>
        </div>
        
        <AnimatePresence>
          {hasActiveFilters && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearFilters}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={16} weight="bold" />
                Clear
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap gap-2">
        {EVENT_CATEGORIES.map((category) => {
          const isSelected = selectedCategories.includes(category.value);
          const count = eventCounts[category.value] || 0;

          return (
            <motion.div
              key={category.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Badge
                variant={isSelected ? 'default' : 'outline'}
                className={`cursor-pointer px-3 py-2 text-sm font-medium transition-all ${
                  isSelected
                    ? 'shadow-md hover:shadow-lg'
                    : 'hover:shadow-md hover:border-primary/50'
                }`}
                style={{
                  backgroundColor: isSelected ? category.color : 'transparent',
                  borderColor: isSelected ? category.color : 'var(--border)',
                  color: isSelected ? 'white' : 'var(--foreground)',
                }}
                onClick={() => onToggleCategory(category.value)}
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : ''}`}
                    style={{
                      backgroundColor: isSelected ? 'white' : category.color,
                    }}
                  />
                  <span>{category.label}</span>
                  {count > 0 && (
                    <span
                      className={`ml-1 px-1.5 py-0.5 text-xs rounded-full ${
                        isSelected ? 'bg-white/20' : 'bg-muted'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </div>
              </Badge>
            </motion.div>
          );
        })}
      </div>

      {hasActiveFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-4 pt-4 border-t border-border"
        >
          <p className="text-sm text-muted-foreground">
            Showing{' '}
            <span className="font-semibold text-foreground">
              {selectedCategories.length}
            </span>{' '}
            of {EVENT_CATEGORIES.length} categories
          </p>
        </motion.div>
      )}

      {!hasActiveFilters && totalEvents === 0 && (
        <p className="text-sm text-muted-foreground mt-3 text-center">
          No events yet. Add events to see category filters!
        </p>
      )}
    </Card>
  );
}
