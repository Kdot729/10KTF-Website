import { createContext, useContext } from "react";

export const Use_Context = () => {return useContext(Undefined_Context)}

export const Undefined_Context = createContext(undefined)

export function Context_Provider<Context_Type_Alias>({children, Context}: {children: JSX.Element[], Context: Context_Type_Alias}): JSX.Element
{
    return  (
                <Undefined_Context.Provider value={Context}>
                {children}
                </Undefined_Context.Provider>
            )
}