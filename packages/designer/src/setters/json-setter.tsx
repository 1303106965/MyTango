import React, { useState } from 'react';
import { Box } from 'coral-system';
import { SingleMonacoEditor } from '@package/snwit-ui';
import { FormItemComponentProps } from '@package/snwit-setting-form';

/**
 * JSON Setter
 */
export function JSONSetter({ value: valueProp, onChange }: FormItemComponentProps) {
  const [value, setValue] = useState(valueProp || '');
  return (
    <Box height="120px" border="solid" borderColor="line.normal" borderRadius="s">
      <SingleMonacoEditor
        defaultValue={value}
        onChange={(newValue) => {
          setValue(newValue);
        }}
        onBlur={(newValue) => {
          if (newValue !== value) {
            onChange(newValue);
          }
        }}
        language="json"
        options={{
          lineNumbers: 'off',
          minimap: {
            enabled: false,
          },
        }}
      />
    </Box>
  );
}
