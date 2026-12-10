import { Input, Select, Textarea } from '@/components/ui';

import { FormField } from './FormField.jsx';
/** @param {{field: object, id:string, error?:string, control?:object, hint?:React.ReactNode}} props */
export function FieldControl({ field, id, error, control = {}, hint }) {
  const { label, options, multiline, placeholder, ...attrs } = field;
  const props = {
    ...attrs,
    ...control,
    id,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? id + '-error' : undefined,
  };
  return (
    <FormField name={id} label={label} error={error} hint={hint}>
      {options ? (
        <div className="relative">
          <Select {...props}>
            <option value="" disabled>
              {placeholder}
            </option>
            {options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </Select>
          <span aria-hidden="true" className="select-mark">
            +
          </span>
        </div>
      ) : multiline ? (
        <Textarea {...props} placeholder={placeholder} />
      ) : (
        <Input {...props} placeholder={placeholder} />
      )}
    </FormField>
  );
}
