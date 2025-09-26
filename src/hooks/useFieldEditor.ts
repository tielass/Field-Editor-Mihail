import type {
  FieldEditorState,
  FieldEditorHandlers,
  ValidationError,
} from "../types/FieldEditor";
import { useLocalStorage } from "./useLocalStorage";
import { useSendData } from "./useSendData";

const STORAGE_KEY = "fieldEditorState";
const MAX_CHOICES = 50;

const initialState: FieldEditorState = {
  label: "",
  required: true,
  choices: [],
  defaultValue: "",
  choicesText: "",
  errors: [],
  isValid: false,
};

export const useFieldEditor = (): FieldEditorState & FieldEditorHandlers => {
  const [state, setState, , clearSavedState] =
    useLocalStorage<FieldEditorState>(STORAGE_KEY, initialState);
  const { sendData } = useSendData();

  // Label is reqiured or not
  const validateLabel = (label: string): ValidationError[] => {
    const errors: ValidationError[] = [];
    if (state.required && !label.trim()) {
      errors.push({ field: "label", message: "Label is required" });
    }
    return errors;
  };

  const validateChoices = (choices: string[]): ValidationError[] => {
    const errors: ValidationError[] = [];

    // Check for duplicates choices
    const duplicates = choices.filter(
      (choice, index) =>
        choices.findIndex((c) => c.toLowerCase() === choice.toLowerCase()) !==
        index
    );

    if (duplicates.length > 0) {
      errors.push({
        field: "choices",
        message: `Duplicate choices found: ${duplicates.join(", ")}`,
      });
    }

    // Check for maximum choices limit
    if (choices.length > MAX_CHOICES) {
      errors.push({
        field: "choices",
        message: `Cannot have more than ${MAX_CHOICES} choices. Currently have ${choices.length}`,
      });
    }

    return errors;
  };

  const validateDefaultValue = (
    defaultValue: string,
    choices: string[]
  ): ValidationError[] => {
    const errors: ValidationError[] = [];

    if (
      defaultValue.trim() &&
      !choices.includes(defaultValue.trim()) &&
      choices.length >= MAX_CHOICES
    ) {
      errors.push({
        field: "defaultValue",
        message: `Cannot add default value: exceeds maximum of ${MAX_CHOICES} choices`,
      });
    }

    return errors;
  };

  const validateAll = (): boolean => {
    const allErrors: ValidationError[] = [
      ...validateLabel(state.label),
      ...validateChoices(state.choices),
      ...validateDefaultValue(state.defaultValue, state.choices),
    ];
    // console.log('Errors array:', allErrors);

    setState((prev) => ({
      ...prev,
      errors: allErrors,
      isValid: allErrors.length === 0,
    }));

    return allErrors.length === 0;
  };

  const validateField = () => {
    validateAll();
  };

  const setLabel = (label: string) => {
    setState((prev) => ({ ...prev, label }));
    validateAll();
  };

  const setChoicesText = (choicesText: string) => {
    const choices = choicesText
      .split("\n")
      .map((choice) => choice.trim())
      .filter((choice) => choice.length > 0);

    setState((prev) => ({
      ...prev,
      choicesText,
      choices,
    }));

    validateField();
  };

  const removeChoice = (index: number) => {
    setState((prev) => {
      const newChoices = prev.choices.filter((_, i) => i !== index);
      return {
        ...prev,
        choices: newChoices,
        choicesText: newChoices.join("\n"),
      };
    });

    validateField();
  };

  const setDefaultValue = (defaultValue: string) => {
    setState((prev) => ({ ...prev, defaultValue }));
  };

  const setRequired = (required: boolean) => {
    setState((prev) => ({ ...prev, required }));
  };

  const submit = async () => {
    if (!validateAll()) {
      console.log("Form has validation errors:", state.errors);
      return;
    }

    const finalChoices = [...state.choices];
    if (
      state.defaultValue.trim() &&
      !finalChoices.includes(state.defaultValue.trim()) &&
      finalChoices.length < MAX_CHOICES
    ) {
      finalChoices.push(state.defaultValue.trim());
    }

    const payload = {
      label: state.label,
      required: state.required,
      defaultValue: state.defaultValue,
      choices: finalChoices,
    };

    console.log("Submitting form with payload:", payload);

    // Use the useSendData hook to post to webhook
    // const webhookUrl = 'https://webhook.site/7a1e1f13-d311-4655-9fd8-14cbeb39386a';
    const webhookUrl = "https://jsonplaceholder.typicode.com/posts ";
    await sendData(webhookUrl, payload);
  };

  const reset = () => {
    clearSavedState();
  };

  return {
    ...state,
    setLabel,
    setChoicesText,
    removeChoice,
    setDefaultValue,
    setRequired,
    submit,
    reset,
    validateField,
    validateAll,
  };
};
