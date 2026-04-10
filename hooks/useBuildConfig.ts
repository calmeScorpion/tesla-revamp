'use client';

import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import {
  selectVariant,
  selectColor,
  setStep,
  resetConfig,
} from '@/store/slices/carConfigSlice';
import { VariantDto, CarColorDto } from '@/types';

export function useBuildConfig() {
  const dispatch = useAppDispatch();
  const config = useAppSelector((s) => s.carConfig);

  const handleSelectVariant = useCallback(
    (variant: VariantDto) => {
      dispatch(selectVariant({ id: variant.id, price: variant.price }));
    },
    [dispatch]
  );

  const handleSelectColor = useCallback(
    (color: CarColorDto) => {
      dispatch(selectColor({ id: color.id, priceAddon: color.priceAddon }));
    },
    [dispatch]
  );

  const handleSetStep = useCallback(
    (step: number) => {
      dispatch(setStep(step));
    },
    [dispatch]
  );

  const handleReset = useCallback(() => {
    dispatch(resetConfig());
  }, [dispatch]);

  return {
    config,
    handleSelectVariant,
    handleSelectColor,
    handleSetStep,
    handleReset,
  };
}
