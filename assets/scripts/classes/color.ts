
import {Data_for_Monthly_Volume} from "./graph_data"
import * as d3 from 'd3';
import {Data_Format_of_Monthly_Volume} from "../type_casting/interface"
export class Graph_Color_Coordinates
{
    private Group_Color: d3.ScaleOrdinal<string, unknown, never>;
    private stackedData: any;

    //Important Don't know to type cast "Data" because it's giving an error in the function "Stack_Data"
    Data: any;

    constructor()
    {
        this["Data"] = Data_for_Monthly_Volume.Get_Data_from_Script_Tag;
        this.Implement_Color_Palette_for_Bars();



    }
    Implement_Color_Palette_for_Bars(): void
    {
        this.Group_Color = this.Create_Color_Palette();

        //Note Stacking the data
        this.stackedData = this.Stack_Data();
    }

    Create_Color_Palette(): d3.ScaleOrdinal<string, unknown, never>
    {
        return d3.scaleOrdinal()
                .domain(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
                .range(['#F70DD4','#6D05DA','#050FBA', '#03DF22', '#F5F41D', '#EB0707', '#8E053D']);
    }

    //Important "function stack(): d3.Stack<any, {[key: string]: number;}, string>" as a return type is giving error
    //Important Confused  what the return type is. So, using
    Stack_Data(): any
    {

        return d3.stack()
                    .keys(this.Group_Color.domain())
                    (this["Data"]);
    }
}