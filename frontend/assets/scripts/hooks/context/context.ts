import { createContext, useContext, Context } from "react";

export const Use_Context = <Type extends Context<Type>>(Array: Context<Type>): Context<Type> => {return useContext(Array)}

export const Undefined_Context = createContext(undefined)

export const Array_Context = createContext([]);