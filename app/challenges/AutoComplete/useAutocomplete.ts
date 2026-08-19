import {useState, useEffect, useMemo, useRef} from "react";
import debounce from "./debounce";

const alphabet = "abcdefghijklmnopqrstuvwxyz";

export const useAutocomplete = (query: string) => {
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const controllerRef = useRef<AbortController | null>(null);

    const fetchData = useMemo(() => debounce((query: string) => {
        console.log("Hi");
        controllerRef.current = new AbortController();
        // pass controllerRef.current.signal in fetch
        let result = [];
        for(const char of alphabet){
            result.push(query + char);
        }
        setSuggestions(result);
    }, 500), []);

    useEffect(() => {
        if(query){
            fetchData(query);
        }
        else{
            setSuggestions([]);
        }

        return () => {
            if(controllerRef.current){
                controllerRef.current.abort();
            }
        }
    }, [query]);

    return suggestions;
};