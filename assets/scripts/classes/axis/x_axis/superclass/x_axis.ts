import {Page_Container} from "../../../page_container";
import * as d3 from 'd3';
import {Setup_Axis} from "../../../../type_casting/graph_interfaces"
import {Axis_Generator_Type, Data_Type} from "../../../../type_casting/type"
import {Data_Format_of_Basic_Scatter, Data_Format_of_Monthly_Volume} from "../../../../type_casting/interface"
import {Axis} from "../../axis"
export abstract class X_Axis extends Axis
{    
    Number_of_Ticks: number = 15;

    Class_Name_for_Axis: string = "x-axis";
    Second_Parameter_for_Translating_Axis: number;


    constructor()
    {
        super();
        this["Second_Parameter_for_Translating_Axis"] = this["Graph_Container"]["Height"]
    }

    abstract Generate_Values_for_Axis(): void
    
    Generate_Axis<Generic extends d3.AxisScale<d3.AxisDomain>>(): void
    {
        //Questionable Not sure if the generic is useful or not
        this["Generated_Axis"] = d3.axisBottom(this["Axis_Generator"] as unknown as Generic)
                            .ticks(this["Number_of_Ticks"]);

                            //Note "tickSize" is the "grid lines"
                            //Important Use this if you want the "Y Grid" line
                            // .tickSize(-this["Graph_Container"]["Height"])

                            //Note Get the "Month-Year"
                            // .tickFormat(d3.timeFormat('%b-%y'));

    }

    Render_Axis(): void
    {

        //Note Create axes.
        this["svg"].append('g')

                //TODO class need to be a parameter
                .attr('class', this["Class_Name_for_Axis"])

                //Note Position x-axis at the bottom of the graph
                //TODO Second number in "translate" need to be a parameter
                //TODO For "X Axis" parameter is "this["Graph_Container"]["Height"]" as a number
                //TODO For "Y Axis"  parameter is "0" as a number
                // .attr("transform", `translate(0, ${this["Graph_Container"]["Height"]})`)
                .attr("transform", `translate(0, ${this["Second_Parameter_for_Translating_Axis"]})`)
                .call(this["Generated_Axis"]);
    }

    Extra_Functions_to_Modify_Axis(): void
    {
        //Important Without the "any" assertion, there's an error message. Not sure what to do, yet. So just leave it there
        this["svg"].call(<any>this["Generated_Axis"].tickFormat(d3.timeFormat('%b-%y')));

    }
}