import styled from '@emotion/styled';

export const ChoiceChip = styled.li`
  display: inline-flex;
  align-items: center;
  background: #f8f9fa;
  border: 1px solid #e1e5e9;
  border-radius: 16px;
  padding: 6px 12px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;

  &:hover {
    background: #e9ecef;
    border-color: #adb5bd;
  }
`;

export const ChipText = styled.span`
  flex: 1;
  font-size: 14px;
  color: #333;
  min-width: 0;
`;

export const ChipInput = styled.input`
  background: transparent;
  border: none;
  outline: none;
  font-size: 14px;
  color: #333;
  min-width: 60px;
  max-width: 120px;
  padding: 0;
  margin: 0;
`;

export const RemoveChipBtn = styled.button`
  background: #6c757d;
  color: white;
  border: none;
  border-radius: 50%;
  width: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 12px;
  line-height: 1;
  margin-left: 0.5rem;
  transition: background-color 0.2s ease;

  &:hover {
    background:rgb(65, 71, 75);
  }
`;


export const HighlightedText = styled.span`
  color: #dc3545;
  font-weight: bold;
  background-color: #f8d7da;
  padding: 1px 2px;
  border-radius: 2px;
`;