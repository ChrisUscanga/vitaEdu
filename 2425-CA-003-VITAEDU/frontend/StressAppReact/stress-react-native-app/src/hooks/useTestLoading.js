import { useState, useCallback } from 'react';

export const useTestLoading = () => {
  const [loadingTest, setLoadingTest] = useState(false);
  const [loadingTests, setLoadingTests] = useState(false);

  const startTestLoading = useCallback(() => {
    setLoadingTest(true);
  }, []);

  const stopTestLoading = useCallback(() => {
    setLoadingTest(false);
  }, []);

  const startTestsLoading = useCallback(() => {
    setLoadingTests(true);
  }, []);

  const stopTestsLoading = useCallback(() => {
    setLoadingTests(false);
  }, []);

  return {
    loadingTest,
    loadingTests,
    startTestLoading,
    stopTestLoading,
    startTestsLoading,
    stopTestsLoading,
  };
}; 