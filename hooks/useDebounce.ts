'use client'

import { useCallback, useEffect, useRef } from "react";

export function useDebounce(callback: () => void | Promise<void>, delay: number) {
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const debounced = useCallback(() => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => { void callback(); }, delay);
    }, [callback, delay]);
    // Clear on unmount
    useEffect(() => {
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    return debounced;
}