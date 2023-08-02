import { useContext, createContext } from "react";

export let Graph_Info = createContext(undefined);

export function Getting_Context() {
    let Info = useContext(Graph_Info);
  
    if (Info === undefined) {
      throw new Error('Error');
    }
  
    return Info;
  }

