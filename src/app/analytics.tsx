'use client'

import amplifyConfig from "#/src/config/amplifyConfig";
import React, { useEffect } from 'react';
import { Amplify } from "aws-amplify";
import { AnalyticsBrowser } from "@segment/analytics-next";

Amplify.configure({Auth: amplifyConfig, ssr: true})


const AnalyticsContext = React.createContext<AnalyticsBrowser>(undefined!);

type Props = {
  writeKey: string | undefined;
  children: React.ReactNode;
};
export const AnalyticsProvider = ({children, writeKey}: Props) => {
  const analytics = React.useMemo(
    () => {
      return AnalyticsBrowser.load({writeKey})
    },

    [writeKey]
  );

  useEffect(() => {
    console.log(children);
    analytics?.page()
  })

  return (
    <AnalyticsContext.Provider value={analytics}>
      {children}
    </AnalyticsContext.Provider>
  );
};

// Create an analytics hook that we can use with other components.
export const useAnalytics = () => {
  const result = React.useContext(AnalyticsContext);
  if (!result) {
    throw new Error("Context used outside of its Provider!");
  }
  return result;
};

