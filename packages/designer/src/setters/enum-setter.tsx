import React from 'react';
import { FormItemComponentProps } from '@package/snwit-setting-form';
import { InputKV } from '../components';

export function EnumSetter(props: FormItemComponentProps<string>) {
  return <InputKV {...props} />;
}
