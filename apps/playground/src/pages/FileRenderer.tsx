export interface DSLNode {
  type: string; // 比如 "Page", "Section", "Text"
  props?: Record<string, any>;
  children?: DSLNode[] | string[];
}
export function generateTSXFromDSL(dsl: DSLNode): string {
  const { type, props, children } = dsl;
  const propsString = Object.entries(props || {})
    .map(([key, value]) => `${key}={${JSON.stringify(value)}}`)
    .join(' ');

  const childrenTSX = (children || [])
    .filter((c): c is DSLNode => typeof c === 'object' && c !== null && 'type' in c)
    .map((child) => generateTSXFromDSL(child))
    .join('\n');

  return `<${type} ${propsString}>${childrenTSX}</${type}>`;
}
