import * as d3 from 'd3';
import {Data_for_Transactions_Bar} from "../../../graph_data/subclasses/graph_data_transactions_bar"
import {Y_Axis} from "../y_axis"

export class Y_Axis_of_Transactions_Bar extends Y_Axis
{
    public Axis_Generator: d3.ScaleLinear<number, number, never>;
    private Maximum_Value: number
    
    constructor()
    {
        
        super();

        let Data_Object = new Data_for_Transactions_Bar();
        this["Maximum_Value"] = Data_Object.Get_Maximum_Value;

        this.Generate_Values_for_Axis();
        this.Generate_Axis<d3.ScaleLinear<number, number, never>>();
    }

    Generate_Values_for_Axis(): void
    {
        let Upper_Bound_of_Domain = Math.ceil(this["Maximum_Value"] + 5)

        this["Axis_Generator"] = d3.scaleLinear()
                    //Note Round the number to the nearest hundred
                    .domain([0, Upper_Bound_of_Domain])
                    .range([this["Graph_Container"]["Height"], 0]);
    }

    
}