import * as d3 from 'd3';
import {Data_for_Transactions_Bar} from "../../../graph_data/subclasses/transactions_bar"
import {X_Axis} from "../x_axis"
import {Graph_Data_of_Basic_Scatter} from '../../../graph_data/subclasses/basic_scatter';

import {Y_Axis_of_Transactions_Bar} from "../../../axis/y_axis/subclasses/transactions_bar"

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

    //Important Ovverting the "axis" class, function "Render_Axis"
    Extra_Functions_to_Modify_Axis(): void
    {
        this["svg"]

        //Note Get rid of the text because we're going to put the text above the bar
        .selectAll(".tick text")
        .remove();

        this.Move_X_Lables()
    }
    
    Move_X_Lables(): void
    {

        let Y_Axis_Object = new Y_Axis_of_Transactions_Bar();
        let Y_Axis_Generator = Y_Axis_Object.Get_Axis_Generator;
        let data = Graph_Data_of_Basic_Scatter.Get_Data_from_Script_Tag

        let Arrow_Function_for_Class_Name = (data: any) => 
                                                {
                                                    return `Address-${data["Address"].substring(0,5)}`
                                                }

        let Arrow_Function_for_Plotting_X_Coordinates = (data: any) => 
                                                        {
                                                            // console.log("x", this["Axis_Generator"](data["Address"]))
                                                            return this["Axis_Generator"](data["Address"]);
                                                        }

        let Arrow_Function_for_Plotting_Y_Coordinates = (data: any) => 
                                                        {
                                                            // console.log("y",Y_Axis_Generator(data["Total Transactions"]))
                                                            return Y_Axis_Generator(data["Total Transactions"]);
                                                        }

        let Arrow_Function_for_Text_Labels = (data: any) => 
                                                {
                                                    return data["Address"].substring(0,5)
                                                }

        let Arrow_Function_to_Rotate_Text = (data: any) => 
                                            {
                                                //Note First number is rotation. Second number is "x". Third number is "y"
                                                return `rotate(-90, ${this["Axis_Generator"](data["Address"])}, ${Y_Axis_Generator(data["Total Transactions"])})`
                                            }
    
        console.log(this["svg"].selectAll(".text"))
        this["svg"].selectAll(".text")
                    .data(data)
                    .enter()  
                    .append("text")
                    .attr("class", Arrow_Function_for_Class_Name)
                    .attr("x", Arrow_Function_for_Plotting_X_Coordinates)
                    .attr("y", Arrow_Function_for_Plotting_Y_Coordinates)

                    //Note "dx" and "dy" are relative to "x" and "y", respectively
                    .attr("dx", 2)
                    .attr("dy", 13)
                    
                    .text(Arrow_Function_for_Text_Labels)
                    .attr("transform", Arrow_Function_to_Rotate_Text)
                    // .attr("font-size", "10px")

    }

}

