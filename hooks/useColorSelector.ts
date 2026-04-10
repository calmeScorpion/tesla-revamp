'use client';

import { useState, useCallback } from 'react';
import { CarColorDto } from '@/types';

export function useColorSelector(colors: CarColorDto[]) {
  const defaultColor = colors.find((c) => c.isDefault) || colors[0];
  const [selectedColorId, setSelectedColorId] = useState<string>(
    defaultColor?.id || ''
  );

  const selectedColor =
    colors.find((c) => c.id === selectedColorId) || defaultColor;

  const selectColor = useCallback((color: CarColorDto) => {
    setSelectedColorId(color.id);
  }, []);

  return {
    selectedColor,
    selectedColorId,
    selectColor,
  };
}
