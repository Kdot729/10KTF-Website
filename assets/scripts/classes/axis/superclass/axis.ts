import {Page_Container} from "../../page_container";
import * as d3 from 'd3';
import {Data_for_Basic_Scatter, Data_for_Monthly_Volume} from "../../graph_data"
import {Setup_Axis} from "../../../type_casting/graph_interfaces"
import {Axis_Generator_Type, Data_Type} from "../../../type_casting/type"
import {Data_Format_of_Basic_Scatter, Data_Format_of_Monthly_Volume} from "../../../type_casting/interface"
abstract class X_Axis implements Setup_Axis
{    
    abstract Axis_Generator: Axis_Generator_Type;
    Generated_Axis: d3.Axis<d3.AxisDomain>
    Number_of_Ticks: number = 15;

    Graph_Container: Record<string, number>;
    svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>;

    constructor()
    {
        let Container = new Page_Container(); 
        this["Graph_Container"] = Container.Get_Graph_Container
        this["svg"] = Container.Get_svg
    }

    abstract Generate_Values_for_Axis(): void
    abstract Generate_Axis(): void
    
    Render_Axis(): void
    {

        //Note Create axes.
        this["svg"].append('g')

                //TODO class need to be a parameter
                .attr('class', 'x-axis')

                //Note Position x-axis at the bottom of the graph
                //TODO Second number in "translate" need to be a parameter
                //TODO For "X Axis" parameter is "this["Graph_Container"]["Height"]" as a number
                //TODO For "Y Axis"  parameter is "0" as a number
                .attr("transform", `translate(0, ${this["Graph_Container"]["Height"]})`)
                .call(this["Generated_Axis"]);
    }

    public get Get_Axis_Generator(): Axis_Generator_Type
    {
        return this["Axis_Generator"]
    }

    public get Get_Generated_Axis(): d3.Axis<d3.AxisDomain>
    {
        return this["Generated_Axis"]
    }
}