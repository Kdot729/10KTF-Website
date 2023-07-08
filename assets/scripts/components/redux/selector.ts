import { useSelector } from 'react-redux';

export function Selector_for_ClassName_for_Width_of_Sidebar()
{
    let Width_Class_Name = useSelector((state: any): string => 
        {
            return state.Change_All_Sidebar_Classes.Width_Class_Name
        })
    
    return Width_Class_Name
}