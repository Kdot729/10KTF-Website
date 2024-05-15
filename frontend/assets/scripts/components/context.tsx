import { Context } from "react";

export function Context_Provider<Context_Type_Alias>({children, Context, Create_Context}: {children: JSX.Element[], Context: Context_Type_Alias, Create_Context: Context<any>}): JSX.Element
{
    return  (
                <Create_Context.Provider value={Context}>
                {children}
                </Create_Context.Provider>
            )
}