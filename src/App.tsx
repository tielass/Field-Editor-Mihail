import { FieldEditor } from './components/FieldEditor/FieldEditor';
import { useFieldEditor } from './hooks/useFieldEditor';
import './App.css';

function App() {
  const fieldEditorState = useFieldEditor();

  return (
    <div className="app">
      <FieldEditor
        state={{
          label: fieldEditorState.label,
          choices: fieldEditorState.choices,
          defaultValue: fieldEditorState.defaultValue,
          choicesText: fieldEditorState.choicesText,
          errors: fieldEditorState.errors,
          isValid: fieldEditorState.isValid,
          required: fieldEditorState.required,
        }}
        handlers={{
          setLabel: fieldEditorState.setLabel,
          setChoicesText: fieldEditorState.setChoicesText,
          removeChoice: fieldEditorState.removeChoice,
          setDefaultValue: fieldEditorState.setDefaultValue,
          submit: fieldEditorState.submit,
          reset: fieldEditorState.reset,
          validateField: fieldEditorState.validateField,
          validateAll: fieldEditorState.validateAll,
          setRequired: fieldEditorState.setRequired,
        }}
      />
    </div>
  );
}

export default App;