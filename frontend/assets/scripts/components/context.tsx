import { Context } from "react";

export function Context_Provider<JSX_Children extends JSX.Element | JSX.Element[], Context_Type_Alias>({children, Context, Create_Context}: {children: JSX_Children, Context: Context_Type_Alias, Create_Context: Context<any>}): JSX.Element
{
    return  (
                <Create_Context.Provider value={Context}>
                {children}
                </Create_Context.Provider>
            )
}