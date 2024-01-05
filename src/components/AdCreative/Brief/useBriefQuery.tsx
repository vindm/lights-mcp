import { useCallback } from 'react';
import { adAnalysisPrompt, textInput } from './prompt';

export const useBriefQuery = (props) => {
  const { asset, onBriefGenerated } = props;

  const handleGenerateBrief = useCallback(async () => {
    const response = await fetch('/api/upload_gpt4v', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        file: asset.source,
        prompt: adAnalysisPrompt,
        detail: 'high',
        max_tokens: 2000
      })
    });

    const result = await response.json();
    const extracted = result.analysis.replace(/['"]?```json\n/, '').replace(/\n```['"]?/, '');
    const parsed = JSON.parse(extracted);

    console.log({ result, extracted, parsed });

    onBriefGenerated(parsed);
  }, [asset]);

  return handleGenerateBrief;
};
