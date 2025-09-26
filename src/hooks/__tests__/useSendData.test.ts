import { renderHook, act } from '@testing-library/react';
import { useSendData } from '../useSendData';

const mockFetch = jest.fn();
global.fetch = mockFetch;

describe('useSendData', () => {
  beforeEach(() => {
    mockFetch.mockClear();
  });

  it('should start with loading false and no error', () => {
    const { result } = renderHook(() => useSendData());
    
    expect(result.current.error).toBe(null);
    expect(result.current.success).toBe(false);
  });

  it('should work when API returns data', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      text: jest.fn().mockResolvedValue(JSON.stringify({
        label: "animal",
        required: true,
        defaultValue: "rabbit",
        choices: ["cat", "dog", "bear", "pigeon", "rabbit"],
      })),
    });

    const { result } = renderHook(() => useSendData());
    
    let response: { success: boolean; data?: string; error?: string } | undefined;
    await act(async () => {
      response = await result.current.sendData('https://jsonplaceholder.typicode.com/posts', { 
        label: 'animal', 
        required: true, 
        defaultValue: 'rabbit', 
        choices: ['cat', 'dog', 'bear', 'pigeon', 'rabbit'] 
      });
    });

    expect(response?.success).toBe(true);
    expect(result.current.success).toBe(true);
  });

  it('should handle network errors', async () => {
    mockFetch.mockRejectedValue(new Error('fetch failed'));

    const { result } = renderHook(() => useSendData());
    
    let response: { success: boolean; data?: string; error?: string } | undefined;
    await act(async () => {
      response = await result.current.sendData('https://jsonplaceholder.typicode.com/posts', { 
        label: 'animal', 
        required: true, 
        defaultValue: 'rabbit', 
        choices: ['cat', 'dog', 'bear', 'pigeon', 'rabbit'] 
      });
    });

    expect(response?.success).toBe(false);
    expect(result.current.error).toBe('fetch failed');
  });

});