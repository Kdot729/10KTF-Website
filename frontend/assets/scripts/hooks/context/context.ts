import { createContext, useContext, Context } from "react";

export const Use_Context = <Parameter extends Context<any>, Return>(Array: Parameter): Return => {return useContext(Array)}

export const Undefined_Context = createContext(undefined)

export const Array_Context = createContext([]);