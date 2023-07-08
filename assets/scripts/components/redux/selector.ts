import { useSelector } from 'react-redux';

export let Class_Name = useSelector((state: any): string => 
{
    return state.Change_All_Sidebar_Classes.Class_Name
})