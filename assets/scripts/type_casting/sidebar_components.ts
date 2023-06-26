import { ReactNode } from "react";

interface Properties
{
    children: ReactNode;
}

export default interface Properties_of_Parent_Grid extends Properties
{
    grid_type: string;
};