import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import filterReducer from './slices/filterSlice';
import carConfigReducer from './slices/carConfigSlice';
import { carsApi } from './api/carsApi';

export const makeStore = () => {
  return configureStore({
    reducer: {
      filter: filterReducer,
      carConfig: carConfigReducer,
      [carsApi.reducerPath]: carsApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(carsApi.middleware),
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
