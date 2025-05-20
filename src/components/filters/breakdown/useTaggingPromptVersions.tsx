import { useFlags } from '@unleash/nextjs';
import { useSearchParams } from 'next/navigation';

export const TAGGING_PROMPT_NAMES = [
  'tagging-suggestions-generate',
  'tagging-suggestions-merge',
  'tagging-dimension-generate-system-message',
  'tagging-dimension-generate-predefined',
  'tagging-dimension-generate-custom',
  'tagging-dimension-merge',
  'predefined-instructions',
  'dimension-schema'
];

export const useTaggingPromptVersions = () => {
  const searchParams = useSearchParams();
  const flags = useFlags() || [];

  const promptsConfig = TAGGING_PROMPT_NAMES.reduce((acc, prompt, i) => {
    const flag = flags.find((flag) => flag.name === `superads.langfuse.prompt.${prompt}`)?.variant
      ?.payload?.value;

    return { ...acc, [prompt]: searchParams.get(prompt) || flag };
  }, {});

  return promptsConfig;
};
