import { useSelector } from 'react-redux';

interface Redux_State
{
    Active_NFT: Record<string, string>;
    Change_Width_of_Sidebar: Record<string, string>;
}

export function Selector_for_ClassName_for_Width_of_Sidebar(): string
{
    let Width_Class_Name = useSelector(
                                        (state: Redux_State): string => 
                                        {
                                            return state.Change_Width_of_Sidebar.Width_Class_Name
                                        });
    
    return Width_Class_Name
}

export function Selector_for_Current_Hovered_NFT(): string
{
    let Hovered_NFT = useSelector(
                                    (state: Redux_State): string => 
                                    {
                                        return state.Active_NFT.NFT
                                    });

    return Hovered_NFT
}