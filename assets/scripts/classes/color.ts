
import * as Graph_Data from "./graph_data"
import * as d3 from 'd3';

export class Graph_Color_Coordinates
{
    private Group_Color: d3.ScaleOrdinal<string, unknown, never>;
    private stackedData: any;

    Graph_Data: any;

    constructor()
    {
        this["Graph_Data"] = new Graph_Data.Graph_Data();

    }
    Check_for_Colors(): void
    {
        this.Group_Color = this.Create_Color_Palette();

        //Note Stacking the data
        this.stackedData = this.Stack_Data(this.Group_Color, this["Graph_Data"]["Data"]);
    }

    Create_Color_Palette(): d3.ScaleOrdinal<string, unknown, never>
    {
        return d3.scaleOrdinal()
                .domain(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
                .range(['#F70DD4','#6D05DA','#050FBA', '#03DF22', '#F5F41D', '#EB0707', '#8E053D']);
    }

    //Important "function stack(): d3.Stack<any, {[key: string]: number;}, string>" as a return type is giving error
    //Important Confused  what the return type is. So, using
    Stack_Data(Group_Color: d3.ScaleOrdinal<string, unknown, never>, Bar_Data: any): any
    {

        return d3.stack()
                    .keys(Group_Color.domain())(Bar_Data);
    }
}