import { Context, createContext, useContext } from 'react';
import { AdBreakdownSpecs } from '../types/AdBreakdownModel';

export const AdBreakdownSpecsContext: Context<AdBreakdownSpecs | null> = createContext(null);

export const AdBreakdownSpecsProvider = ({
  value,
  children
}: {
  value: AdBreakdownSpecs;
  children: React.ReactNode;
}) => {
  return (
    <AdBreakdownSpecsContext.Provider value={value}>{children}</AdBreakdownSpecsContext.Provider>
  );
};

export const useAdBreakdownSpecsContext = () => {
  return useContext(AdBreakdownSpecsContext);
};
