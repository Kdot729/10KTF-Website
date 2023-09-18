import { useState } from "react";

export function Copy_to_Clipboard()
{
    let [Copy, Set_Copy] = useState(null);

    let Copying = async (Text_Being_Copied: string) => 
    {
        try 
        {
            await navigator.clipboard.writeText(Text_Being_Copied);
            Set_Copy('Copied!');
        } 
        catch (error) 
        {
            Set_Copy('Failed to copy!');
        }
    };

    return [Copy];
};
