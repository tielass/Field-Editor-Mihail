import styled from '@emotion/styled';

export const FormActions = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #e1e5e9;
`;

export const SubmitBtn = styled.button`
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  background: #28a745;
  color: white;

  &:hover {
    background: #218838;
  }
`;

export const ResetBtn = styled.button`
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  background: #6c757d;
  color: white;

  &:hover {
    background: #5a6268;
  }
`;
