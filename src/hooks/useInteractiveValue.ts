import { useState, useCallback, useMemo } from 'react';

/**
 * Hook for managing interactive values with bounds and snapping
 */
export function useInteractiveValue(
  initialValue: number,
  options: {
    min?: number;
    max?: number;
    step?: number;
    snapPoints?: number[];
  } = {}
) {
  const { min = 0, max = 1, step, snapPoints } = options;
  const [value, setValue] = useState(initialValue);

  const clamp = useCallback(
    (v: number) => Math.max(min, Math.min(max, v)),
    [min, max]
  );

  const snap = useCallback(
    (v: number) => {
      if (snapPoints && snapPoints.length > 0) {
        const closest = snapPoints.reduce((prev, curr) =>
          Math.abs(curr - v) < Math.abs(prev - v) ? curr : prev
        );
        if (Math.abs(closest - v) < 0.05) return closest;
      }
      if (step) {
        return Math.round(v / step) * step;
      }
      return v;
    },
    [snapPoints, step]
  );

  const set = useCallback(
    (newValue: number) => {
      setValue(clamp(snap(newValue)));
    },
    [clamp, snap]
  );

  const increment = useCallback(
    (amount: number = step || 0.1) => {
      setValue((prev) => clamp(snap(prev + amount)));
    },
    [clamp, snap, step]
  );

  const decrement = useCallback(
    (amount: number = step || 0.1) => {
      setValue((prev) => clamp(snap(prev - amount)));
    },
    [clamp, snap, step]
  );

  const reset = useCallback(() => {
    setValue(initialValue);
  }, [initialValue]);

  const percentage = useMemo(
    () => ((value - min) / (max - min)) * 100,
    [value, min, max]
  );

  return {
    value,
    set,
    increment,
    decrement,
    reset,
    percentage,
    min,
    max,
  };
}

/**
 * Hook for managing a distribution (array of probabilities)
 */
export function useDistribution(initialProbs: number[]) {
  const [probs, setProbs] = useState(initialProbs);

  const normalize = useCallback((values: number[]) => {
    const sum = values.reduce((a, b) => a + b, 0);
    if (sum === 0) return values.map(() => 1 / values.length);
    return values.map((v) => v / sum);
  }, []);

  const setProb = useCallback(
    (index: number, value: number) => {
      setProbs((prev) => {
        const newProbs = [...prev];
        newProbs[index] = Math.max(0, value);
        return normalize(newProbs);
      });
    },
    [normalize]
  );

  const setAll = useCallback(
    (newProbs: number[]) => {
      setProbs(normalize(newProbs));
    },
    [normalize]
  );

  const reset = useCallback(() => {
    setProbs(initialProbs);
  }, [initialProbs]);

  const makeUniform = useCallback(() => {
    setProbs(new Array(probs.length).fill(1 / probs.length));
  }, [probs.length]);

  return {
    probs,
    setProb,
    setAll,
    reset,
    makeUniform,
  };
}

/**
 * Hook for managing history of values (e.g., coin flips)
 */
export function useHistory<T>(maxLength: number = 100) {
  const [history, setHistory] = useState<T[]>([]);

  const add = useCallback(
    (item: T) => {
      setHistory((prev) => {
        const next = [...prev, item];
        return next.slice(-maxLength);
      });
    },
    [maxLength]
  );

  const clear = useCallback(() => {
    setHistory([]);
  }, []);

  const counts = useMemo(() => {
    const map = new Map<T, number>();
    for (const item of history) {
      map.set(item, (map.get(item) || 0) + 1);
    }
    return map;
  }, [history]);

  return {
    history,
    add,
    clear,
    counts,
    length: history.length,
  };
}
