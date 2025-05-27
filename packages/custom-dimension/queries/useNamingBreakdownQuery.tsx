import { useQuery } from '@tanstack/react-query';
import { format } from 'date-fns';
import { useMemo } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import {
  CustomDimension,
  CustomDimensionType,
  DimensionFilterExpression
} from '#/packages/custom-dimension/types/CustomDimension';
import { Breakdown } from '#/packages/model-field';
import { firstLetterUp } from '#/packages/ui';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';
import {
  NAMING_CONVENTION_TAGS,
  NAMING_CONVENTION_TAG_LABELS
} from '#/src/app/(dashboard)/adgen/adNamingTags/enums';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

export type Suggestion = {
  name: string;
  description: string;
  expressions: DimensionFilterExpression[];
};
export type AccountParams = {
  id: AdsAccount['id'];
  name: AdsAccount['adsAccountName'];
  type: AdsAccount['type'];
};
export const processNamingBreakdownResult = (
  data: Suggestion,
  { tag, adAccountIds }: { tag: string | NAMING_CONVENTION_TAGS; adAccountIds: AdsAccount['id'][] }
): Partial<CustomDimension> | null => {
  if (!data) return null;

  const baseName = data.name || NAMING_CONVENTION_TAG_LABELS[tag];

  return {
    ...data,
    name: baseName,
    propertyName: `customAi${firstLetterUp(
      baseName.toLowerCase().replace(/[^a-z0-9]/g, '')
    )}` as Breakdown,
    breakdownType: CustomDimensionType.SIMPLIFIED_EXPRESSION,
    expressions: data?.expressions.map((expression) => ({
      ...expression,
      type: CustomDimensionType.SIMPLIFIED_EXPRESSION,
      rules: expression.rules.map((rule) => ({
        ...rule,
        adAccountIds
      }))
    })),
    tag
  };
};
export const buildQueryFn = (
  queryKey,
  user,
  workspace,
  promptsConfig
): Promise<Partial<CustomDimension> | null> => {
  return httpClient
    .post(getNamingBreakdownQueryUrl(), {
      prompt: queryKey[1],
      ads_accounts: queryKey[2],
      user: {
        id: user?.user.id,
        name: [user?.user.firstName, user?.user.lastName].join(' '),
        email: user?.user.email
      },
      workspace: {
        id: workspace?.id,
        name: workspace?.name
      },
      prompt_versions: promptsConfig
    })
    .then((res) =>
      processNamingBreakdownResult(res, {
        tag: queryKey[1],
        adAccountIds: queryKey[2].map((acc) => acc.id)
      })
    );
};
export const getNamingBreakdownQueryKey = (
  tag: string,
  adsAccountParams: AccountParams[]
): [string, string, AccountParams[], string] => [
  'generate-dimension',
  tag,
  adsAccountParams,
  format(new Date(), 'yyyy-MM-dd')
];
export const getNamingBreakdownQueryUrl = () => `/adgen/generate-dimension`;

export const useNamingBreakdownQuery = (prompt, adsAccounts) => {
  const { data: user } = useUserQuery();
  const workspace = useWorkspace()?.[0];

  const adsAccountParams = useMemo(
    () => adsAccounts.map(({ id, adsAccountName: name, type }) => ({ id, name, type })),
    [adsAccounts]
  );

  return useQuery({
    queryKey: getNamingBreakdownQueryKey(prompt || '', adsAccountParams),
    queryFn: ({ queryKey }) => buildQueryFn(queryKey, user, workspace),
    enabled: Boolean(user && workspace && prompt)
  });
};
