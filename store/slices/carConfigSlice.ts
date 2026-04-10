import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface BuildConfig {
  variantId: string | null;
  colorId: string | null;
  variantPrice: number;
  colorAddon: number;
  totalPrice: number;
  step: number;
}

const initialState: BuildConfig = {
  variantId: null,
  colorId: null,
  variantPrice: 0,
  colorAddon: 0,
  totalPrice: 0,
  step: 1,
};

export const carConfigSlice = createSlice({
  name: 'carConfig',
  initialState,
  reducers: {
    selectVariant: (
      state,
      action: PayloadAction<{ id: string; price: number }>
    ) => {
      state.variantId = action.payload.id;
      state.variantPrice = action.payload.price;
      state.totalPrice = action.payload.price + state.colorAddon;
    },
    selectColor: (
      state,
      action: PayloadAction<{ id: string; priceAddon: number }>
    ) => {
      state.colorId = action.payload.id;
      state.colorAddon = action.payload.priceAddon;
      state.totalPrice = state.variantPrice + action.payload.priceAddon;
    },
    setStep: (state, action: PayloadAction<number>) => {
      state.step = action.payload;
    },
    resetConfig: () => initialState,
  },
});

export const { selectVariant, selectColor, setStep, resetConfig } =
  carConfigSlice.actions;

export default carConfigSlice.reducer;
