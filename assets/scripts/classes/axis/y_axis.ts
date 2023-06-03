import {Page_Container} from "../page_container";
import * as d3 from 'd3';
import {Data_for_Basic_Scatter, Data_for_Monthly_Volume} from "../graph_data"
import {Setup_Axis} from "../../type_casting/graph_interfaces"
import {Axis_Generator_Type, Data_Type} from "../../type_casting/type"
import {Data_Format_of_Basic_Scatter, Data_Format_of_Monthly_Volume} from "../../type_casting/interface"
abstract class Y_Axis implements Setup_Axis
{    
    abstract Axis_Generator: Axis_Generator_Type;
    Generated_Axis: d3.Axis<d3.AxisDomain>
    Key_to_Loop_Axis: string;
    Number_of_Ticks: number = 15;
    Data: Data_Type;

    Graph_Container: Record<string, number>;
    svg: d3.Selection<d3.BaseType, unknown, HTMLElement, any>;
    // protected readonly Page_Container: any;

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
                    // .attr("transform", `translate(20, 0)`)
                    .call(this["Generated_Axis"]);
    }

    public get Get_Axis_Generator()
    {
        return this["Axis_Generator"]
    }

    public get Get_Generated_Axis(): d3.Axis<d3.AxisDomain>
    {
        return this["Generated_Axis"]
    }


}

export class Y_Axis_of_Basic_Scatter extends Y_Axis
{
    Axis_Generator: d3.ScaleLinear<number, number, never>;
    Data: Data_Format_of_Basic_Scatter;
    Maximum_Value: number;

    constructor()
    {
        super();

        this["Data"] = Data_for_Basic_Scatter.Get_Data_from_Script_Tag;

        let Data_Object = new Data_for_Basic_Scatter();
        this["Maximum_Value"] = Data_Object.Get_Maximum_Value;
        this["Key_to_Loop_Axis"] = Data_Object.Get_Key_to_Loop_Y_Axis;

        this.Generate_Values_for_Axis();
        this.Generate_Axis();
        this.Render_Axis();
    }

    Generate_Values_for_Axis(): void
    {
        let Upper_Bound_of_Domain = Math.ceil(this["Maximum_Value"] + 5)

        this["Axis_Generator"] = d3.scaleLinear()
                    .domain([0, Upper_Bound_of_Domain])
                    .range([this["Graph_Container"]["Height"], 0]);


    }

    Generate_Axis(): void
    {
        this["Generated_Axis"] = d3.axisLeft(this["Axis_Generator"])
                            .ticks(10)

                            //Important Harded coding the "tickSize"
                            //Note "tickSize" is the "grid lines"
                            .tickSize(-2050);

                            //Important this should remove the y tick line near the number but it's giving an error
                            // .selectAll(".domain, .tickline")
                            // .remove();

    }
}

export class Y_Axis_of_Monthly_Volume_Bar extends Y_Axis
{
    Axis_Generator: d3.ScaleLinear<number, number, never>;
    Maximum_Value: number
    constructor()
    {
        
        super();
        this["Data"] = Data_for_Monthly_Volume.Get_Data_from_Script_Tag;

        let Data_Object = new Data_for_Monthly_Volume();
        this["Maximum_Value"] = Data_Object.Get_Maximum_Value;
        this["Key_to_Loop_Axis"] = Data_Object.Get_Key_to_Loop_Y_Axis;

        this.Generate_Values_for_Axis();
        this.Generate_Axis();
        this.Render_Axis();
    }

    Generate_Values_for_Axis(): void
    {
        let Upper_Bound_of_Domain = Math.ceil(this["Maximum_Value"] /100)*100

        this["Axis_Generator"] = d3.scaleLinear()
                    //Note Round the number to the nearest hundred
                    .domain([0, Upper_Bound_of_Domain])
                    .range([this["Graph_Container"]["Height"], 0]);
    }


    Generate_Axis(): void
    {
        this["Generated_Axis"] = d3.axisLeft(this["Axis_Generator"])
                            .ticks(10)

                            //Important Harded coding the "tickSize"
                            //Note "tickSize" is the "grid lines"
                            .tickSize(-2050);
                            
                            //Important this should remove the y tick line near the number but it's giving an error
                            // .selectAll(".domain, .tickline")
                            // .remove();
    }
    
}