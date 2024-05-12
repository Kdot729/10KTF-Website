import { createContext, useContext } from "react";

export const Use_Context =  () => {return useContext(Undefined_Context)}

export const Undefined_Context = createContext(undefined);

export const Context_Provider = ({children, Context}: any) => 
{
    return  (
                <Undefined_Context.Provider value={Context}>
                {children}
                </Undefined_Context.Provider>
            )
};