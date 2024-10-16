import { FormItemComponentProps } from '@package/snwit-setting-form';
import { ClassNameInput } from '@package/snwit-ui';
import React from 'react';

export function ClassNameSetter({ value, onChange }: FormItemComponentProps<string>) {
  return <ClassNameInput value={value} onChange={onChange} />;
}
