import styled from '@emotion/styled';

const Button = styled.button`
  position: relative;
  font-weight: 600;
  color: rgb(36, 110, 201);
  background-color: #fff;
  border: 3px solid rgb(36, 110, 201);
  border-radius: 0.5rem;
  padding: 0.75rem 1.5rem;
  font-size: 1.1rem;
  line-height: 1.5;
  margin: 0.5rem 0;

  &:hover {
    background-color: rgb(36, 110, 201);
    color: #fff;
  }

  &:focus {
    background-color: rgb(36, 110, 201);
    color: #fff;
    outline: 0;
    box-shadow: 0 0 0 0.0625rem #fce4b3;
  }

  &:disabled {
    background-color: rgba(92, 92, 92, 0.4);
    color:  #fff;
    pointer-events: unset;
    opacity: unset;
  }
`;

interface ResetButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

const ResetButton: React.FC<ResetButtonProps> = ({
  children,
  onClick,
  disabled,
}) => {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </Button>
  );
};

export default ResetButton;
