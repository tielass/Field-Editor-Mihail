import { FormGroup, Label, Required, Input, Textarea, ErrorMessage } from './FormField.styles';

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  type?: 'text' | 'textarea';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  error?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  required,
  type = 'text',
  value,
  onChange,
  placeholder,
  rows,
  error,
}) => {
  return (
    <FormGroup>
      <Label htmlFor={id}>
        {label} {required && <Required>*</Required>}
      </Label>
      {type === 'textarea' ? (
        <Textarea
          id={id}
          value={value}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          hasError={!!error}
        />
      ) : (
        <Input
          id={id}
          type={type}
          value={value}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
          placeholder={placeholder}
          hasError={!!error}
        />
      )}
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </FormGroup>
  );
};
