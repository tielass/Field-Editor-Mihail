import { useState } from 'react';
import { ChoiceChip as StyledChoiceChip, ChipText, ChipInput, RemoveChipBtn, HighlightedText } from './ChoiceChip.styles';

interface ChoiceChipProps {
  choice: string;
  index: number;
  onEdit: (index: number, newValue: string) => void;
  onRemove: (index: number) => void;
}

export const ChoiceChip: React.FC<ChoiceChipProps> = ({
  choice,
  index,
  onEdit,
  onRemove,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingValue, setEditingValue] = useState(choice);
  const MAX_CHARACTERS = 40;

  const startEditing = () => {
    setIsEditing(true);
    setEditingValue(choice);
  };

  const saveEdit = () => {
    if (editingValue.trim() && editingValue !== choice) {
      onEdit(index, editingValue.trim());
    }
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setEditingValue(choice);
    setIsEditing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      saveEdit();
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onRemove(index);
  };

  const handleMaxCharacterLimit = (text: string) => {
    if (text.length <= MAX_CHARACTERS) {
      return <ChipText onClick={startEditing}>{text}</ChipText>;
    }

    const validPart = text.substring(0, MAX_CHARACTERS);
    const excessPart = text.substring(MAX_CHARACTERS);

    return (
      <ChipText onClick={startEditing}>
        {validPart}
        <HighlightedText>{excessPart}</HighlightedText>
      </ChipText>
    );
  };

  return (
    <StyledChoiceChip>
      {isEditing ? (
        <ChipInput
          value={editingValue}
          onChange={(e) => setEditingValue(e.target.value)}
          onBlur={saveEdit}
          onKeyDown={handleKeyPress}
          autoFocus
        />
      ) : (
        handleMaxCharacterLimit(choice)
      )}
      <RemoveChipBtn
        type="button"
        onClick={handleRemove}
        aria-label={`Remove choice: ${choice}`}
      >
        ×
      </RemoveChipBtn>
    </StyledChoiceChip>
  );
};
