declare module 'deep-scout-researcher-ui' {
  import React from 'react';

  export interface DeepScoutResearcherProps {
    apiUrl?: string;
    apiKey?: string;
    defaultPrompt?: string;
    onResultsChange?: (results: any) => void;
    theme?: any;
  }

  export const DeepScoutResearcher: React.FC<DeepScoutResearcherProps>;
}