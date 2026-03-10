import { useState, useCallback } from "react";

export default function useCustomHook() {
    const [count, setCount] = useState(0);

    const Increment = useCallback(() => {
        setCount(prev => prev + 1);
    }, []);

    const Decrement = useCallback(() => {
        setCount(prev => prev - 1);
    }, []);

    const Reset = useCallback(() => {
        setCount(0);
    }, []);

    return { count, Increment, Decrement, Reset };
}
