import { createContext, useContext, Context } from "react";

export const Use_Context = () => {return useContext(Undefined_Context)}

export const Use_Context_Array = (Array) => {return useContext(Array)}

export const Undefined_Context = createContext(undefined)

export const Array_Context = createContext([]);

export function Context_Provider<Context_Type_Alias>({children, Context, Create_Context}: {children: JSX.Element[], Context: Context_Type_Alias, Create_Context: Context<any>}): JSX.Element
{
    return  (
                <Create_Context.Provider value={Context}>
                {children}
                </Create_Context.Provider>
            )
}