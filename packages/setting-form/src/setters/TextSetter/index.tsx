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
  const { detail } = props;
  const [selVar, setSelVar] = useState<string>(detail?.selVar || '');
  const [valueState, setValue] = useState(detail?.value || '');
  const [paramType, setParamType] = useState(detail?.paramType || '');
  const handleChange = (value: string) => {
    setParamType(value);
  };
  console.log(valueProp, props, '@@@@@@@@@@@@@@@@@');

  useEffect(() => {
    setValue(valueProp);
  }, [valueProp]);
  const submitParam = (value: any) => {
    onChange(value, { paramType, value: value, selVar: value });
  };
  return (
    <>
      <Select
        onChange={handleChange}
        style={{ width: 303 }}
        value={paramType}
        placeholder="选择参数类型"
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
          onOk={(path, value) => {
            setSelVar(path);
            submitParam(path);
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
