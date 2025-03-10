import React, { useState } from 'react';
import { IVariableTreeNode, isFunction, isNil, isString } from '@package/snwit-helpers';
import { InputCode, JsonView, JsonViewProps } from '@package/snwit-ui';
import { Empty } from 'antd';

interface ValuePreviewProps {
  value?: IVariableTreeNode;
  /**
   * 选择预览结点的回调
   */
  onCopy?: JsonViewProps['onCopy'];
}

export function ValuePreview({ value, onCopy }: ValuePreviewProps) {
  const [currentValue, setCurrentValue] = useState(value.raw);
  if (isNil(currentValue)) {
    return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="暂时没有可预览的数据" />;
  }

  if (isFunction(currentValue)) {
    return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="暂不支持预览函数" />;
  }

  if (typeof currentValue === 'object') {
    return <JsonView src={currentValue} enableCopy onCopy={onCopy} />;
  }

  return (
    <InputCode
      shape="inset"
      value={isString(currentValue) ? `${currentValue}` : String(currentValue)}
      editable={false}
    />
  );
}
