import React, { useCallback } from 'react';
import { Radio, RadioProps, Tooltip } from 'antd';
import type { IOptionItem } from '@package/snwit-helpers';
import { FormItemComponentProps } from '@package/snwit-setting-form';
import { IconFont } from '@package/snwit-ui';

interface ChoiceSetterProps {
  options?: IOptionItem[];
}

export function ChoiceSetter({
  options,
  onChange,
  ...props
}: FormItemComponentProps<string> & ChoiceSetterProps) {
  const renderIcon = useCallback((icon: string) => {
    if (!icon) {
      return null;
    }

    if (icon.startsWith('icon-')) {
      return <IconFont type={icon} />;
    }

    return null;
  }, []);

  return (
    <Radio.Group
      optionType="button"
      buttonStyle="solid"
      onChange={(e) => {
        onChange && onChange(e.target.value);
      }}
      {...props}
    >
      {options.map((item) => (
        <RadioButton tip={item.tip} key={item.value} value={item.value}>
          {renderIcon(item.icon)}
          {item.label}
        </RadioButton>
      ))}
    </Radio.Group>
  );
}

function RadioButton({ tip, ...rest }: RadioProps & { tip?: string }) {
  let ret = <Radio.Button {...rest} />;
  if (tip) {
    ret = <Tooltip title={tip}>{ret}</Tooltip>;
  }
  return ret;
}
