import { useSelector } from 'react-redux';

export function Selector_for_ClassName_for_Width_of_Sidebar()
{
    let Class_Name = useSelector((state: any): string => 
        {
            return state.Change_All_Sidebar_Classes.Class_Name
        })
    
    return Class_Name
}