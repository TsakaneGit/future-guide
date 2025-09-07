import { useState, useEffect } from "react";

/**
 * Custom hook for using localStorage with React state
 */
export const useLocalStorage = <T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void] => {
  // State to store our value
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      // Get from local storage by key
      const item = window.localStorage.getItem(key);
      // Parse stored json or return initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // Allow value to be a function so we have same API as useState
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      // Save state
      setStoredValue(valueToStore);
      // Save to local storage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  // Update localStorage when the key changes
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key) {
        setStoredValue(e.newValue ? JSON.parse(e.newValue) : initialValue);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [key, initialValue]);

  return [storedValue, setValue];
};

/**
 * Specialized hook for career favorites
 */
export const useFavoriteCareers = () => {
  const [favorites, setFavorites] = useLocalStorage<number[]>("favoriteCareers", []);

  const addFavorite = (careerId: number) => {
    if (!favorites.includes(careerId)) {
      setFavorites([...favorites, careerId]);
    }
  };

  const removeFavorite = (careerId: number) => {
    setFavorites(favorites.filter((id) => id !== careerId));
  };

  const isFavorite = (careerId: number) => favorites.includes(careerId);

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    toggleFavorite: (careerId: number) => {
      if (isFavorite(careerId)) {
        removeFavorite(careerId);
      } else {
        addFavorite(careerId);
      }
    },
  };
};

/**
 * Hook for storing quiz results
 */
export const useQuizResults = () => {
  const [quizResults, setQuizResults] = useLocalStorage<Record<string, any>>(
    "careerQuizResults",
    {}
  );

  const saveResults = (userId: string, results: any) => {
    setQuizResults({
      ...quizResults,
      [userId]: results,
    });
  };

  const getResults = (userId: string) => {
    return quizResults[userId];
  };

  return {
    saveResults,
    getResults,
  };
};