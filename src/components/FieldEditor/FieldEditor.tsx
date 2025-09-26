import type { FieldEditorProps } from '../../types/FieldEditor';
import { FieldEditorContainer, Title } from './FieldEditor.styles';
import { FormField } from '../FormField/FormField';
import { ChoicesPreview } from '../ChoicesPreview/ChoicesPreview';
import { FormActions } from '../FormActions/FormActions';

export const FieldEditor: React.FC<FieldEditorProps> = ({ state, handlers }) => {
  const {
    label,
    required = true,
    choices,
    defaultValue,
    choicesText,
    errors,
    isValid,
  } = state;

  const {
    setLabel,
    setChoicesText,
    removeChoice,
    setDefaultValue,
    submit,
    reset,
  } = handlers;

  const handleEditChoice = (index: number, newValue: string) => {
    const newChoices = [...choices];
    newChoices[index] = newValue;
    const newChoicesText = newChoices.join('\n');
    setChoicesText(newChoicesText);
  };

  const getFieldError = (field: string): string | undefined => {
    return errors?.find(error => error.field === field)?.message;
  };

  // Debug logging
  // console.log('FieldEditor - errors:', errors);
  // console.log('FieldEditor - isValid:', isValid);
  // console.log('FieldEditor - choices error:', getFieldError('choices'));

  return (
    <FieldEditorContainer>
      <Title>Multiple Choice Field Editor</Title>
      <FormField
        id="field-label"
        label="Label"
        required={required}
        value={label}
        onChange={setLabel}
        placeholder="Enter field label"
        error={getFieldError('label')}
      />

      <FormField
        id="field-choices"
        label="Choices (one per line)"
        type="textarea"
        value={choicesText}
        onChange={setChoicesText}
        placeholder="Enter choices, one per line"
        rows={6}
        error={getFieldError('choices')}
      />
      
      <ChoicesPreview
        choices={choices}
        onEditChoice={handleEditChoice}
        onRemoveChoice={removeChoice}
      />

      <FormField
        id="field-default"
        label="Default Value"
        value={defaultValue}  
        onChange={setDefaultValue}
        placeholder="Enter default value"
        error={getFieldError('defaultValue')}
      />

      <FormActions
        onSubmit={submit}
        onReset={reset}
        submitDisabled={!isValid}
      />
    </FieldEditorContainer>
  );
};
