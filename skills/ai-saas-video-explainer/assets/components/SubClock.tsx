import React, { createContext, useContext } from "react";

const RealBlurContext = createContext(false);
export const useRealBlur = () => useContext(RealBlurContext);
export const RealBlurProvider: React.FC<{ value: boolean; children: React.ReactNode }> = ({
  value,
  children,
}) => <RealBlurContext.Provider value={value}>{children}</RealBlurContext.Provider>;
