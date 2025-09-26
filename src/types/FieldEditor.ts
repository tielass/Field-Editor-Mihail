export interface ValidationError {
  field: string;
  message: string;
}

export interface FieldEditorState {
  label: string;
  required: boolean;
  choices: string[];
  defaultValue: string;
  choicesText: string; 
  errors: ValidationError[];
  isValid: boolean;
}

export interface FieldEditorHandlers {
  setLabel: (label: string) => void;
  setChoicesText: (choicesText: string) => void;
  removeChoice: (index: number) => void;
  setDefaultValue: (defaultValue: string) => void;
  setRequired: (required: boolean) => void;
  submit: () => Promise<void>;
  reset: () => void;
  validateField: (field: string) => void;
  validateAll: () => boolean;
}

export interface FieldEditorProps {
  state: FieldEditorState;
  handlers: FieldEditorHandlers;
}
