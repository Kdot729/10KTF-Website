import * as d3 from 'd3';
import {Data_for_Transactions_Bar} from "../../../graph_data/subclasses/transactions_bar"
import {X_Axis} from "../x_axis"

export class X_Axis_of_Transactions_Bar extends X_Axis
{
    public Axis_Generator: d3.ScaleBand<string>;
    private X_Values: [];

    constructor()
    {
        super();

        let Data_Object = new Data_for_Transactions_Bar();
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

        //Important Without the "any" assertion, there's an error message. Not sure what to do, yet. So just leave it there
        this["svg"].selectAll("text")  
        .style("text-anchor", "end")
        .attr("dx", "-.8em")
        .attr("dy", ".15em")
        .attr("transform", "rotate(-65)");

    



    }
}