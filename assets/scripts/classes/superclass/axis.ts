
import {Axis_Generator_Type} from "../../type_casting/type"
// import {Page_Container} from "../page_container";

export abstract class Axis
{
    protected Axis_Generator: Axis_Generator_Type;
    protected Generated_Axis: d3.Axis<d3.AxisDomain>
    abstract Class_Name_for_Axis: string;
    abstract Second_Parameter_for_Translating_Axis: number;
    protected Graph_Container: Record<string, number>;
    protected svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>;

    constructor()
    {
        // let Container = new Page_Container(); 
        // this["Graph_Container"] = Container.Get_Graph_Container;
        // this["svg"] = Container.Get_svg;
        
    }

    Render_Axis(): void
    {

        //Note Create axes.
        this["svg"].append('g')

                .attr('class', this["Class_Name_for_Axis"])

                //Note Position x-axis at the bottom of the graph
                .attr("transform", `translate(0, ${this["Second_Parameter_for_Translating_Axis"]})`)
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