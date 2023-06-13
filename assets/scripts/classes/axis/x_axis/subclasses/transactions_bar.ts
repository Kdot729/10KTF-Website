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

    // Extra_Functions_to_Modify_Axis(): void
    // {

    //     //Important Without the "any" assertion, there's an error message. Not sure what to do, yet. So just leave it there
    //     this["svg"].selectAll("text")  
    //     .style("text-anchor", "end")
    //     .attr("x", "-.8em")
    //     .attr("y", ".15em")
    //     .attr("transform", "rotate(-65)");
    // }

    Extra_Functions_to_Modify_Axis(): void
    {
        console.log("moifdy")

        let Y_Axis_Object = new Y_Axis_of_Transactions_Bar();
        let Y_Axis_Generator = Y_Axis_Object.Get_Axis_Generator;
        let data = Graph_Data_of_Basic_Scatter.Get_Data_from_Script_Tag
        //Important Without the "any" assertion, there's an error message. Not sure what to do, yet. So just leave it there
        
        this["svg"].selectAll(".text")
                    .data(data)
                    .enter()  
                    .append("text")
                    .attr("x", (data: any) => {
                        console.log("x", this["Axis_Generator"](data["Address"]))
                        return this["Axis_Generator"](data["Address"]);
                    })
                    .attr("y", (data: any) => {
                        console.log("y",Y_Axis_Generator(data["Total Transactions"]))
                        return Y_Axis_Generator(data["Total Transactions"]);
                    })

                    //Note "dx" and "dy" are relative to "x" and "y", respectively
                    .attr("dx", 2)
                    .attr("dy", 13)
                    // .attr("text-anchor", "middle")
                    .text(function(data: any) {
                        return data["Address"].substring(0,5);
                    })
                    .attr("transform", (data: any) => {
                        //Note Second number is "x". Third number is "y"
                        return `rotate(-90, ${this["Axis_Generator"](data["Address"])}, ${Y_Axis_Generator(data["Total Transactions"])})`
                    })



        // //! Testing
        // this["svg"].append("g")
        //             .call(<any>this["Generated_Axis"])
        //             .selectAll(".domain")
        //             .remove()
    }

    Render_Axis(): void
    {
        this["svg"].append('g')

        .attr('class', this["Class_Name_for_Axis"])

        //Note Position x-axis at the bottom of the graph
        .attr("transform", `translate(0, ${this["Second_Parameter_for_Translating_Axis"]})`)
        .call(this["Generated_Axis"])
        .selectAll(".tick text")
        .remove();   
    }

}

