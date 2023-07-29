import { useSelector } from 'react-redux';
import { Redux_State } from '../../type_casting/redux';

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