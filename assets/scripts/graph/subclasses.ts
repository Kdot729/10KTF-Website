import { Base_Graph } from "./superclass";
import {Create_Basic_Scatter} from "../create/scatter"
import { Create_Volume_Bar_Graph } from "../create/bar"
import {Basic_Scatter} from "../type_casting/interface"
import {Monthly_Volume} from "../type_casting/interface"
export class Basic_Scatter_Class extends Base_Graph
{

    constructor()
    {
        super();

        console.table(this.Data)
    }

    Create_Graph(): void 
    {
        Create_Basic_Scatter(this.Data as Basic_Scatter[]);
    }
}

export class Volume_Monthly_Class extends Base_Graph
{

    constructor()
    {
        super();
    }

    Create_Graph(): void 
    {
        Create_Volume_Bar_Graph(this.Data as Monthly_Volume[]);
    }
}
