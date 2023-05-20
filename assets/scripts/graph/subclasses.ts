import { Base_Graph } from "./superclass";
import {Create_Basic_Scatter} from "../create/scatter"
class Basic_Scatter extends Base_Graph
{

    constructor(Graph_Name: string, Graph_Specificity: string, Stockroom_Item: string)
    {
        super(Graph_Name, Graph_Specificity, Stockroom_Item);

    }

    Create_Graph(): void 
    {
        // Create_Basic_Scatter();
    }
}