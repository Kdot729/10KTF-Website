import {Page_Container} from "../../../page_container";
import * as d3 from 'd3';
import {Data_for_Basic_Scatter, Data_for_Monthly_Volume} from "../../../graph_data"
import {Setup_Axis} from "../../../../type_casting/graph_interfaces"
import {Axis_Generator_Type, Data_Type} from "../../../../type_casting/type"
import {Data_Format_of_Basic_Scatter, Data_Format_of_Monthly_Volume} from "../../../../type_casting/interface"

export abstract class Y_Axis implements Setup_Axis
{    
    abstract Axis_Generator: Axis_Generator_Type;
    Generated_Axis: d3.Axis<d3.AxisDomain>
    Number_of_Ticks: number = 15;

    Graph_Container: Record<string, number>;
    svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>;

    abstract Generate_Values_for_Axis(): void
    abstract Generate_Axis(): void

    constructor()
    {
        let Container = new Page_Container(); 
        this["Graph_Container"] = Container.Get_Graph_Container
        this["svg"] = Container.Get_svg
    }

    Render_Axis(): void
    {
        this["svg"].append('g')
                    .attr('class', 'y-axis')
                    .attr("transform", `translate(0, 0)`)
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