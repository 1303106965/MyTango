import React, { useEffect, useState } from 'react';
import { Button, Input, Select } from 'antd';
import { FormItemComponentProps } from '../../form-item';
import styles from './style.module.scss';
import { ExpressionPopover } from '../VariablePopover';
const noop = () => {};

export function TextSetter({
  value: valueProp,
  onChange = noop,
  placeholder = '请输入文本',
  ...props
}: FormItemComponentProps<string>) {
  const [selVar, setSelVar] = useState<string>('');
  const [valueState, setValue] = useState(valueProp);
  const [paramType, setParamType] = useState('');
  const handleChange = (value: string) => {
    setParamType(value);
  };
  useEffect(() => {
    setValue(valueProp);
  }, [valueProp]);
  const submitParam = (value: string) => {
    
  };
  return (
    <>
      <Select
        onChange={handleChange}
        style={{ width: 303 }}
        options={[
          { value: 'param', label: '参数' },
          { value: 'value', label: '值' },
        ]}
      />
      <div className={styles.title}>设置参数</div>
      {paramType === 'value' && (
        <Input
          placeholder={placeholder}
          allowClear
          value={valueState}
          onChange={(e) => setValue(e.target.value)}
          onBlur={() => {
            if (valueState !== valueProp) {
              onChange(valueState);
            }
          }}
          {...props}
        />
      )}
      {paramType === 'param' && (
        <ExpressionPopover
          placeholder="选择变量"
          autoCompleteOptions={['']}
          value={selVar}
          onOk={(value) => {
            setSelVar(value);
            submitParam(value);
          }}
        />
      )}
    </>
  );
}

const autoSize = {
  minRows: 2,
  maxRows: 6,
};

export function TextAreaSetter({
  value: valueProp,
  onChange = noop,
  placeholder = '请输入文本',
  ...props
}: FormItemComponentProps<string>) {
  const [valueState, setValue] = useState(valueProp);

  useEffect(() => {
    setValue(valueProp);
  }, [valueProp]);

  return (
    <Input.TextArea
      placeholder={placeholder}
      allowClear
      value={valueState}
      onChange={(e) => setValue(e.target.value)}
      onBlur={() => {
        if (valueState !== valueProp) {
          onChange(valueState);
        }
      }}
      autoSize={autoSize}
      {...props}
    />
  );
}
