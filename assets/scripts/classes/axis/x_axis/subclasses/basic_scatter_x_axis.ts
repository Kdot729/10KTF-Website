import * as d3 from 'd3';
import {Data_for_Basic_Scatter} from "../../../graph_data"
import {Data_Format_of_Basic_Scatter} from "../../../../type_casting/interface"
import {X_Axis} from "../x_axis"
export class X_Axis_of_Basic_Scatter extends X_Axis
{
    public Axis_Generator: d3.ScaleTime<number, number, never>;

    constructor()
    {
        super();
        this.Generate_Values_for_Axis();
        this.Generate_Axis<d3.ScaleTime<number, number, never>>();

    }
    
    Generate_Values_for_Axis(): void
    {
        this["Axis_Generator"] = d3.scaleTime()

                    
                    .domain([new Date("2021-10-08T00:00"), new Date()])

                    //! Times 0.95 to fit as many dates as possible. Hardcoded it
                    .range([0, this["Graph_Container"]["Width"] * 0.95]);
   
    }

    Extra_Functions_to_Modify_Axis(): void
    {
        //Important Without the "any" assertion, there's an error message. Not sure what to do, yet. So just leave it there
        this["svg"].call(<any>this["Generated_Axis"].tickFormat(d3.timeFormat('%b-%y')));

    }
}