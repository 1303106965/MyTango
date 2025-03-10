import React, { useEffect, useState } from 'react';
import { Button, Input, Select } from 'antd';
import { FormItemComponentProps } from '../../form-item';
import styles from './style.module.scss';
import { ExpressionPopover } from '../VariablePopover';
import { useWorkspace } from '@package/snwit-context';
import { useSelector } from 'react-redux';
import { selectComponentById, RootState } from '@package/snwit-core'; // 引入获取事件的 selector和store
import { useMount } from 'ahooks';

const noop = () => {};
export function TextSetter({
  value: valueProp,
  onChange = noop,
  placeholder = '请输入文本',
  modalName,
  groupType,
  detail,
  ...props
}: FormItemComponentProps<string>) {
  const workspace = useWorkspace();
  const { id } = workspace.selectSource.firstNode;
  const [selVar, setSelVar] = useState<string>();
  const [valueState, setValue] = useState<string | number>();
  const [paramType, setParamType] = useState<string>();
  const comState = useSelector((state: RootState) => selectComponentById(state, id));
  useMount(() => {
    if (groupType === 'basic') {
      setParamType(comState.basic[modalName]?.paramType);
      setValue(comState.basic[modalName]?.value);
      setSelVar(comState.basic[modalName]?.selVar);
    }
  });
  const handleChange = (value: string) => {
    setParamType(value);
  };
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
        style={{ width: '100%' }}
        value={paramType}
        placeholder="选择参数类型"
        options={[
          { value: 'param', label: '参数' },
          { value: 'value', label: '值' },
        ]}
      />
      {paramType === 'value' && (
        <>
          <div className={styles.title}>设置参数</div>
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
        </>
      )}
      {paramType === 'param' && (
        <>
          <div className={styles.title}>设置参数</div>
          <ExpressionPopover
            placeholder="选择变量"
            autoCompleteOptions={['']}
            value={selVar}
            title={props.modalTitle}
            onOk={(path, value) => {
              setSelVar(path);
              submitParam(path);
            }}
          />
        </>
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
