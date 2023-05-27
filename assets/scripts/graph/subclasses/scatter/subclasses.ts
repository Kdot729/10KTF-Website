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

    Plot_X_Coordinate(Array_Index: any): number
    {

        console.table(this["Data"].map(row => row["Date"]))

        let Arrow_Function = (Array_Index: interface_casting.Basic_Scatter): Date => new Date(Array_Index[this["Key_for_X_Axis"]])

        console.table(Arrow_Function)
        console.table(Array_Index)
        return this["X_Axis_Generator"](Arrow_Function(Array_Index));
    }

    Plot_Y_Coordinate(Array_Index: interface_casting.Basic_Scatter): number
    {
        
        let Arrow_Function = (Array_Index: interface_casting.Basic_Scatter): number => Array_Index[this["Key_for_Y_Axis"]] as number;
        return this["Y_Axis_Generator"](Arrow_Function(Array_Index));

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
                                                                                      
                                                                                       // console.table(Array_Index)
                                                                                        // console.table(this.Plot_X_Coordinate(this.Create_X_Values(), Array_Index))
                                                                                        return this.Plot_X_Coordinate(Array_Index)
                                                                                    })
                    .attr("cy", (Array_Index: interface_casting.Basic_Scatter) => {
                                                                                        // console.table()
                                                                                        return this.Plot_Y_Coordinate(Array_Index)
                                                                                    })
                    .style("fill", "blue")

                    //Note Determine size of circle
                    .attr("r", 5);
    }



}