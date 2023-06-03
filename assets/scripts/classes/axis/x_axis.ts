import {Page_Container} from "../page_container";
import * as d3 from 'd3';
import {Data_for_Basic_Scatter, Data_for_Monthly_Volume} from "../graph_data"
import {Setup_Axis} from "../../type_casting/graph_interfaces"
import {Axis_Generator_Type, Data_Type} from "../../type_casting/type"
import {Data_Format_of_Basic_Scatter, Data_Format_of_Monthly_Volume} from "../../type_casting/interface"
abstract class X_Axis implements Setup_Axis
{    
    abstract Axis_Generator: Axis_Generator_Type;
    Generated_Axis: d3.Axis<d3.AxisDomain>
    Key_to_Loop_Axis: string;
    Number_of_Ticks: number = 15;
    Data: Data_Type;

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
                    .attr('class', 'x-axis')

                     //Note Position x-axis at the bottom of the graph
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

export class X_Axis_of_Basic_Scatter extends X_Axis
{
    Axis_Generator: d3.ScaleTime<number, number, never>;
    Data: Data_Format_of_Basic_Scatter;

    constructor()
    {
        super();

        this["Data"] = Data_for_Basic_Scatter.Get_Data_from_Script_Tag;

        let Data_Object = new Data_for_Basic_Scatter();
        this["Key_to_Loop_Axis"] = Data_Object.Get_Key_to_Loop_X_Axis;

        this.Generate_Values_for_Axis();
        this.Generate_Axis();
        this.Render_Axis();
    }
    
    Generate_Values_for_Axis(): void
    {
        this["Axis_Generator"] = d3.scaleTime()

                    
                    .domain([new Date("2021-10-08T00:00"), new Date()])

                    //! Times 0.95 to fit as many dates as possible. Hardcoded it
                    .range([0, this["Graph_Container"]["Width"] * 0.95]);
   
    }

    //Note Scatter "Generate_X_Axis"
    Generate_Axis(): void
    {
        this["Generated_Axis"] = d3.axisBottom(this["Axis_Generator"])
                            .ticks(this["Number_of_Ticks"])

                            //Note "tickSize" is the "grid lines"
                            //Important Use this if you want the "Y Grid" line
                            // .tickSize(-this["Graph_Container"]["Height"])

                            //Note Get the "Month-Year"
                            .tickFormat(d3.timeFormat('%b-%y'));

    }
}

export class X_Axis_of_Monthly_Volume_Bar extends X_Axis
{
    Axis_Generator: d3.ScaleBand<string>;
    Data: Data_Format_of_Monthly_Volume;
    X_Values: [];

    constructor()
    {
        super();

        let Data_Object = new Data_for_Monthly_Volume();

        this["Data"] =  Data_for_Monthly_Volume.Get_Data_from_Script_Tag;
        this["X_Values"] = Data_Object.Get_Stored_X_Values;
        this["Key_to_Loop_Axis"] = Data_Object.Get_Key_to_Loop_X_Axis;

        this.Generate_Values_for_Axis();
        this.Generate_Axis();
        this.Render_Axis();
    }

    Generate_Values_for_Axis(): void
    {

        this["Axis_Generator"] = d3.scaleBand()
        
                                    .domain(this["X_Values"])
                                    .range([0, this["Graph_Container"]["Width"] * 0.95])
                                    .padding(0.05);

    }

    // Note Bar "Generate_X_Axis"
    Generate_Axis(): void
    {
        this["Generated_Axis"] = d3.axisBottom(this["Axis_Generator"])
                            // .tickSize(-this["Graph_Container"]["Height"])
                            .ticks(20);          
    }
}