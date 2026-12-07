'use client';

import { create } from "domain";
import { createContext, useContext, ReactNode, useState } from "react";

type GlobalContextType = {
    username: string;
    setUsername: (name: string) => void;
}

//make public
export const GlobalContext = createContext<GlobalContextType | undefined> (undefined);

//create wrapper to expose to all other components
export function GlobalProvider({ children }: { children: ReactNode}) {
    const [username, setUsername] = useState<string>('');
    return (
        <GlobalContext.Provider value={{ username, setUsername}}>
            {children}
        </GlobalContext.Provider>
    );
}

//allow other components to call or use this context file
export function useGlobalContext() {
    const context = useContext(GlobalContext);
    if (!context) throw new Error('Context needs a Provider');
    return context;
}