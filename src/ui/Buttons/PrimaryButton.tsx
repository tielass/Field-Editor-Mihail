import styled from '@emotion/styled';

const Button = styled.button`
  position: relative;
  font-weight: 600;
  color: #fff;
  background:rgb(36, 110, 201);
  border: none;
  border-radius: 0.5rem;
  padding: 0.75rem 1.5rem;
  font-size: 1.1rem;
  line-height: 1.5;
  margin: 0.5rem 0;

  &:hover {
    background-color: rgb(29, 45, 115);
    color: #fff;
  }

  &:focus {
    background-color: #fbd690;
    color: rgb(29, 45, 115);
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

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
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

export default PrimaryButton;
