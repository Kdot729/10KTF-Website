
import {Data_for_Monthly_Volume} from "../graph_data/subclasses/graph_data_montly_volume_bar"
import {Data_for_Transactions_Bar} from "../graph_data/subclasses/graph_data_transactions_bar"
import * as d3 from 'd3';

abstract class Color_for_Legend
{

}

export class Graph_Color_Coordinates
{
    private Color_Palette: d3.ScaleOrdinal<string, unknown, never>;
    private Stacked_Data: any;


    constructor()
    {
        this.Create_Color_Palette();
        this.Stack_Data();
    }

    private Create_Color_Palette(): void
    {
        this["Color_Palette"] = d3.scaleOrdinal()
                .domain(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
                .range(['#F70DD4','#6D05DA','#050FBA', '#03DF22', '#F5F41D', '#EB0707', '#8E053D']);
    }

    //Important "function stack(): d3.Stack<any, {[key: string]: number;}, string>" as a return type is giving error
    //Important Confused  what the return type is. So, using
    private Stack_Data(): void
    {
        let data = Data_for_Monthly_Volume.Get_Data_from_Script_Tag;

        this["Stacked_Data"] = d3.stack()
                    .keys(this["Color_Palette"].domain())
                    (data);
    }

    public get Get_Color_Palette(): d3.ScaleOrdinal<string, unknown, never>
    {
        return this["Color_Palette"]
    }

    public get Get_Stack_Data(): any
    {
        return this["Stacked_Data"]
    }
}

export class Transactions_Bar_Color_Coordinates
{
    private Color_Palette: d3.ScaleOrdinal<string, unknown, never>;
    private Stacked_Data: any;


    constructor()
    {
        this.Create_Color_Palette();
        this.Stack_Data();
    }

    private Create_Color_Palette(): void
    {
        this["Color_Palette"] = d3.scaleOrdinal()
                .domain(["Sold", "Bought"])
                .range(["#F33434","#16F480"]);
    }

    //Important "function stack(): d3.Stack<any, {[key: string]: number;}, string>" as a return type is giving error
    //Important Confused  what the return type is. So, using
    private Stack_Data(): void
    {
        let data = Data_for_Transactions_Bar.Get_Data_from_Script_Tag;

        this["Stacked_Data"] = d3.stack()
                    .keys(this["Color_Palette"].domain())
                    (data);
    }

    public get Get_Color_Palette(): d3.ScaleOrdinal<string, unknown, never>
    {
        return this["Color_Palette"]
    }

    public get Get_Stack_Data(): any
    {
        return this["Stacked_Data"]
    }
}