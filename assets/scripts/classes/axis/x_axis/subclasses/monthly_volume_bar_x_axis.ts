import * as d3 from 'd3';
import {Data_for_Monthly_Volume} from "../../../graph_data"
import {Data_Format_of_Monthly_Volume} from "../../../../type_casting/interface"
import {X_Axis} from "../x_axis"

export class X_Axis_of_Monthly_Volume_Bar extends X_Axis
{
    public Axis_Generator: d3.ScaleBand<string>;
    private X_Values: [];

    constructor()
    {
        super();

        let Data_Object = new Data_for_Monthly_Volume();
        this["X_Values"] = Data_Object.Get_Stored_X_Values;

        this.Generate_Values_for_Axis();
        this.Generate_Axis<d3.ScaleBand<string>>();
    }

    Generate_Values_for_Axis(): void
    {

        this["Axis_Generator"] = d3.scaleBand()
                                    .domain(this["X_Values"])
                                    .range([0, this["Graph_Container"]["Width"] * 0.95])
                                    .padding(0.05);

    }

    Extra_Functions_to_Modify_Axis(): void
    {
    }
}