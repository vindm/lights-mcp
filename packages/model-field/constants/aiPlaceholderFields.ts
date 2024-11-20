import { ModelFieldGroupName } from '../types';

export const PLACEHOLDER_ID_PREFIX = 'placeholderId_';

export const AI_PLACEHOLDER_VALUES = [
  {
    id: 'aiStyle',
    value: 'aiStyle',
    label: 'Visual style',
    tooltip: 'Group together similar styles'
  },
  {
    id: 'aiValueProp',
    value: 'aiValueProp',
    label: 'Value proposition',
    tooltip: 'Group together similar value propositions'
  },
  {
    id: 'aiHookType',
    value: 'aiHookType',
    label: 'Hook type',
    tooltip: 'Group together hooks in the same category'
  },
  {
    id: 'aiPromotedItem',
    value: 'aiPromotedItem',
    label: 'Promoted Item',
    tooltip: 'Group together hooks in the same promoted item'
  },
  {
    id: 'aiIntention',
    value: 'aiIntention',
    label: 'Intentions',
    tooltip: 'Group together hooks in either retention, awareness or conversion'
  },
  {
    id: 'aiEmotion',
    value: 'aiEmotion',
    label: 'Emotion triggers',
    tooltip: 'Group together hooks with same emotion triggers'
  }
].map((field) => ({
  ...field,
  id: `${PLACEHOLDER_ID_PREFIX}${field.id}`,
  value: `${PLACEHOLDER_ID_PREFIX}${field.value}`,
  group: ModelFieldGroupName.AI_DIMENSION,
  collapsible: true
}));
