import { ReactNode } from "react";

interface Properties
{
    children: ReactNode;
};

export default interface Properties_of_Parent_Grid extends Properties
{
    category_of_grid: string;
    
    
};

// export default interface Properties_of_Vertical_Sidebar
// {
//     stockroom_item: string;
//     word_for_span: string;
// };
