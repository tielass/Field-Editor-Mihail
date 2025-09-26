import {
  ChoicesPreview as StyledChoicesPreview,
  ChoicesPreviewTitle,
  NoChoices,
  ChoicesList,
} from './ChoicesPreview.styles';
import { ChoiceChip } from '../ChoiceChip/ChoiceChip';

interface ChoicesPreviewProps {
  choices: string[];
  onEditChoice: (index: number, newValue: string) => void;
  onRemoveChoice: (index: number) => void;
}

export const ChoicesPreview: React.FC<ChoicesPreviewProps> = ({
  choices,
  onEditChoice,
  onRemoveChoice,
}) => {
  // Filter out duplicates (case-insensitive) for display
  const uniqueChoices = choices.filter((choice, index) => 
    choices.findIndex(c => c.toLowerCase() === choice.toLowerCase()) === index
  );

  return (
    <StyledChoicesPreview>
      <ChoicesPreviewTitle>Choices Preview ({uniqueChoices.length}/50):</ChoicesPreviewTitle>
      {uniqueChoices.length === 0 ? (
        <NoChoices>No choices added yet</NoChoices>
      ) : (
        <ChoicesList>
          {uniqueChoices.map((choice) => {
            const originalIndex = choices.findIndex(c => c === choice);
            return (
              <ChoiceChip
                key={originalIndex}
                choice={choice}
                index={originalIndex}
                onEdit={onEditChoice}
                onRemove={onRemoveChoice}
              />
            );
          })}
        </ChoicesList>
      )}
    </StyledChoicesPreview>
  );
};
