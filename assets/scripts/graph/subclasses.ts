import { Base_Graph } from "./superclass";
import {Create_Basic_Scatter} from "../create/scatter"

export class Basic_Scatter_Class extends Base_Graph
{

    constructor()
    {
        super();
        console.log(`${this.Graph_Name} agdgd`)


    }

    Create_Graph(): void 
    {
        Create_Basic_Scatter(this.Data);
    }
}