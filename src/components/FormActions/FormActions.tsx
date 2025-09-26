import { FormActions as StyledFormActions } from "./FormActions.styles";
import PrimaryButton from "../../ui/Buttons/PrimaryButton";
import ResetButton from "../../ui/Buttons/ResetButton";

interface FormActionsProps {
  onSubmit: () => void;
  onReset: () => void;
  submitLabel?: string;
  resetLabel?: string;
  submitDisabled?: boolean;
  resetDisabled?: boolean;
}

export const FormActions: React.FC<FormActionsProps> = ({
  onSubmit,
  onReset,
  submitLabel = "Submit",
  resetLabel = "Clear Form",
  submitDisabled,
  resetDisabled,
}) => {
  return (
    <StyledFormActions>
      <PrimaryButton onClick={onSubmit} disabled={submitDisabled}>{submitLabel}</PrimaryButton>
      <ResetButton onClick={onReset} disabled={resetDisabled}>{resetLabel}</ResetButton>
    </StyledFormActions>
  );
};
