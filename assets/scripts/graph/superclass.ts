import * as interface_casting from "../type_casting/interface"
import * as type_casting from "../type_casting/type"
import * as generic_functions from "../generic/generic_functions";
import { Check_Screen_Size } from "../sidebar/screen";
import * as $ from "jquery";
import * as d3 from 'd3';

export abstract class Base_Graph
{



    //Note "protected" means all subclasses can access the variable
    protected Key_for_X_Axis: string;
    protected Key_for_Y_Axis: string;

    protected svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>;


    protected X_Axis: d3.Axis<d3.AxisDomain>
    protected Y_Axis: d3.Axis<d3.AxisDomain>




    constructor() 
    {

    }


    Create_SVG_Graph(): void
    {

        this["svg"] = d3.select("svg")
                    .attr('width', this["SVG_Container"]["Width"])
                    .attr('height', this["SVG_Container"]["Height"])
                    .append('g')
                    .attr("transform", `translate(${this["Margin_Dictionary"]["Left"]}, ${this["Margin_Dictionary"]["Top"]})`);
    }


    abstract Generate_Values_for_X_Axis(): void
    abstract Generate_Values_for_Y_Axis(): void

    abstract Generate_Y_Axis(): void
    abstract Generate_Y_Axis(): void


    Render_X_Axis(): void
    {
        //Note Create axes.
        this["svg"].append('g')
                    .attr('class', 'x-axis')

                    //Note Position x-axis at the bottom of the graph
                    .attr("transform", `translate(0, ${this["Graph_Container"]["Height"]})`)
                    .call(this["X_Axis"]);
    }

    Render_Y_Axis(): void
    {
        this["svg"].append('g')
                    .attr('class', 'y-axis')
                    // .attr("transform", `translate(20, 0)`)
                    .call(this["Y_Axis"]);
    }

    //Important "Check_for_Colors" is empty because not every graph needs it, but it's getting called for every graph
    Check_for_Colors(){}


}