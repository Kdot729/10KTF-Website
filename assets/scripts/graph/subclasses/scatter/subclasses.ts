import { Base_Graph } from "../../superclass";
import * as interface_casting from "../../../type_casting/interface"
import * as type_casting from "../../../type_casting/type"
import * as d3 from 'd3';

export class Basic_Scatter_Class extends Base_Graph implements interface_casting.Axis_Generator
{
    X_Axis_Generator: d3.ScaleTime<number, number, never>;
    Y_Axis_Generator: d3.ScaleLinear<number, number, never>;
    Number_of_Ticks_X: number;
    
    constructor()
    {
        super();
        this.Key_for_X_Axis = "Date";
        this.Key_for_Y_Axis = "ETH";
        this.Number_of_Ticks_X = 20;
    }


    //Note Scatter "Generate_Values_for_X_Axis"
    Generate_Values_for_X_Axis(): void
    {
        this["X_Axis_Generator"] = d3.scaleTime()

                   
                    .domain([new Date("2021-10-08T00:00"), new Date()])

                    //! Times 0.95 to fit as many dates as possible. Hardcoded it
                    .range([0, this["Graph_Container"]["Width"] * 0.95]);
    }

    //Note Scatter "Generate_X_Axis"
    Generate_X_Axis(): void
    {
        this["X_Axis"] = d3.axisBottom(this["X_Axis_Generator"])
                            .ticks(this["Number_of_Ticks_X"])

                            //Note "tickSize" is the "grid lines"
                            //Important Use this if you want the "Y Grid" line
                            // .tickSize(-this["Graph_Container"]["Height"])

                            //Note Get the "Month-Year"
                            .tickFormat(d3.timeFormat('%b-%y'));

    }
    
    Generate_Values_for_Y_Axis(): void
    {
        this["Y_Axis_Generator"] = d3.scaleLinear()
                    .domain([0, Math.ceil(this["Maximum_Value"] as number + 5)])
                    .range([this["Graph_Container"]["Height"], 0]);
    }

    Generate_Y_Axis(): void
    {
        this["Y_Axis"] = d3.axisLeft(this["Y_Axis_Generator"])
                            .ticks(10)

                            //Important Harded coding the "tickSize"
                            //Note "tickSize" is the "grid lines"
                            .tickSize(-2050);

                            //Important this should remove the y tick line near the number but it's giving an error
                            // .selectAll(".domain, .tickline")
                            // .remove();
    }

    Plot_X_Coordinate(Arrow_X_Values: Function, Array_Index: interface_casting.Basic_Scatter): number
    {
        // console.table(X_Axis_Generator(Arrow_X_Values(Array_Index)))
        return this["X_Axis_Generator"](Arrow_X_Values(Array_Index));
    }

    Plot_Y_Coordinate(Arrow_Y_Values: Function, Array_Index: interface_casting.Basic_Scatter): number
    {
        return this["Y_Axis_Generator"](Arrow_Y_Values(Array_Index));
    }   

    Create_X_Values(Timestamp_Key: string): Function
    {
        return (Array_Index: type_casting.Graph_Speficity): Date => {return new Date(Array_Index[Timestamp_Key])};
    }



    Create_Y_Values(Y_Axis_Key: string): Function
    {
        return (Array_Index: type_casting.Graph_Speficity): number => {return Array_Index[Y_Axis_Key] as number};
    }

    Create_Coordinates(): void
    {
         //Note Create plots
         this["svg"].selectAll("circle")
                    .data(this["Data"])
                    .enter()
                    .append("circle")
                    .attr("cx", (Array_Index: interface_casting.Basic_Scatter) => 
                                                                                    {
                                                                                        console.table(this.Plot_X_Coordinate(this.Create_X_Values(this["Key_for_X_Axis"]), Array_Index))
                                                                                        return this.Plot_X_Coordinate(this.Create_X_Values(this["Key_for_X_Axis"]), Array_Index)
                                                                                    })
                    .attr("cy", (Array_Index: interface_casting.Basic_Scatter) => {
                                                                                        // console.table()
                                                                                        return this.Plot_Y_Coordinate(this.Create_Y_Values(this["Key_for_Y_Axis"]), Array_Index)
                                                                                    })
                    .style("fill", "blue")

                    //Note Determine size of circle
                    .attr("r", 5);
    }



}