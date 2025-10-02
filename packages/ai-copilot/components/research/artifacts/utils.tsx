import { formatValueShort } from '#/packages/model-field/utils/format/formatValueShort';

export interface ParsedArtifact {
  type: 'text' | 'artifact';
  content: string;
  loading?: boolean;
  attrs?: {
    identifier?: string;
    type?: string;
    title?: string;
    props?: any;
  };
}

export function processMessageWithArtifacts(message: string): ParsedArtifact[] {
  const chunks: ParsedArtifact[] = [];

  const regex = /<artifact\b[\s\S]*?\/>/gi;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(message)) !== null) {
    const { index } = match;
    const artifactText = match[0];

    if (index > lastIndex) {
      chunks.push({
        type: 'text',
        content: message.slice(lastIndex, index)
      });
    }

    const attrs = parseArtifactAttributes(artifactText);

    chunks.push({
      type: 'artifact',
      content: artifactText,
      attrs
    });

    lastIndex = regex.lastIndex;
  }

  // Add trailing text or incomplete artifact
  if (lastIndex < message.length) {
    const tail = message.slice(lastIndex);

    const artifactStart = tail.lastIndexOf('<artifact');

    if (artifactStart !== -1) {
      const before = tail.slice(0, artifactStart);
      const artifactText = tail.slice(artifactStart);

      if (before.trim()) {
        chunks.push({ type: 'text', content: before });
      }

      chunks.push({
        type: 'artifact',
        content: artifactText,
        loading: true
      });
    } else {
      chunks.push({ type: 'text', content: tail });
    }
  }

  return chunks;
}

export function parseArtifactAttributes(input: string): Record<string, string | object> {
  const result: Record<string, string | object> = {};

  // Extract props manually
  const propsMatch = input.match(/props=['"]({[\S\s]*})['"]/);

  if (propsMatch) {
    try {
      // Unescape \" → ", \\ → \
      const cleaned = propsMatch[1]
        .replace(/\\"/g, '"')
        .replace(/,\s*}/g, '}')
        .replace(/,\s*]/g, ']');

      result['props'] = JSON.parse(cleaned);
    } catch (e) {
      try {
        // Unescape \" → ", \\ → \
        const cleaned = propsMatch[1].replace(/,\s*}/g, '}').replace(/,\s*]/g, ']');

        result['props'] = JSON.parse(cleaned);
      } catch (e) {
        console.warn('Failed to parse props JSON:', e);
        result['props'] = {};
      }
    }

    // Remove props from input so regex doesn't try to re-parse it
    input = input.replace(propsMatch[0], '');
  }

  const attrRegex = /(\w+)=("((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)')/g;
  let match;
  while ((match = attrRegex.exec(input)) !== null) {
    const key = match[1];
    const rawValue = match[3] || match[4];
    result[key] = rawValue;
  }

  return result;
}

export const getToolltipItems = (props) => {
  const items = props.payload
    .map((item) => {
      const key = Object.entries(item.payload).find((it) => it[1] === item.value)?.[0];

      if (
        !key ||
        (key.endsWith('_prev') && typeof item.payload[key.replace('_prev', '')] !== 'undefined')
      ) {
        return;
      }

      return {
        key,
        value: item.value,
        compareValue: item.payload[`${key}_prev`]
      };
    })
    .filter(Boolean);

  return items;
};
export const formatValue = (value, field) => {
  if (field) {
    return formatValueShort(value, field.renderFormat, 'USD');
  }

  return value || '-';
};
