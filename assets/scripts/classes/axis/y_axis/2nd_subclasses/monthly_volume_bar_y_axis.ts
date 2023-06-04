import * as d3 from 'd3';
import {Data_for_Monthly_Volume} from "../../../graph_data"
import {Data_Format_of_Monthly_Volume} from "../../../../type_casting/interface"
import {Y_Axis} from "../1st_subclass/y_axis"

export class Y_Axis_of_Monthly_Volume_Bar extends Y_Axis
{
    Axis_Generator: d3.ScaleLinear<number, number, never>;
    Maximum_Value: number
    constructor()
    {
        
        super();

        let Data_Object = new Data_for_Monthly_Volume();
        this["Maximum_Value"] = Data_Object.Get_Maximum_Value;

        this.Generate_Values_for_Axis();
        this.Generate_Axis<d3.ScaleLinear<number, number, never>>();
        this.Render_Axis();
    }

    Generate_Values_for_Axis(): void
    {
        let Upper_Bound_of_Domain = Math.ceil(this["Maximum_Value"] /100)*100

        this["Axis_Generator"] = d3.scaleLinear()
                    //Note Round the number to the nearest hundred
                    .domain([0, Upper_Bound_of_Domain])
                    .range([this["Graph_Container"]["Height"], 0]);
    }

    
}