import {Page_Container} from "../page_container";
import * as d3 from 'd3';
import {Scatter_Graph_Data, Monthly_Volume_Graph_Data} from "../graph_data"
import {Setup_Axis} from "../../type_casting/graph_interfaces"
import {Axis_Generator_Type, Data_Type} from "../../type_casting/type"
import {Data_Format_of_Basic_Scatter, Data_Format_of_Monthly_Volume} from "../../type_casting/interface"
abstract class X_Axis implements Setup_Axis
{    
    abstract Axis_Generator: Axis_Generator_Type;
    Generated_Axis: d3.Axis<d3.AxisDomain>
    Key_for_Axis: string;
    Number_of_Ticks: number = 15;
    Graph_Data: Data_Type;
    
    protected readonly Page_Container: any;

    constructor()
    {
        this["Page_Container"] = new Page_Container();
        // this["Graph_Data"] = new Graph_Data();
  
    }

    abstract Generate_Values_for_Axis(): void
    abstract Generate_Axis(): void
    
    Render_Axis(): void
    {
         //Note Create axes.
         this["Page_Container"]["svg"].append('g')
                    .attr('class', 'x-axis')

                     //Note Position x-axis at the bottom of the graph
                    .attr("transform", `translate(0, ${this["Page_Container"]["Graph_Container"]["Height"]})`)
                    .call(this["Generated_Axis"]);
    }


}

export class Basic_Scatter_X_Axis extends X_Axis
{
    Axis_Generator: d3.ScaleTime<number, number, never>;
    Key_for_Axis = "Date";
    Data: Data_Format_of_Basic_Scatter;

    constructor()
    {
        super();
        this["Data"] = new Scatter_Graph_Data()["Data"];
        this.Generate_Values_for_Axis();
        this.Generate_Axis();
        this.Render_Axis();
    }
    
    Generate_Values_for_Axis(): void
    {
        this["Axis_Generator"] = d3.scaleTime()

                    
                    .domain([new Date("2021-10-08T00:00"), new Date()])

                    //! Times 0.95 to fit as many dates as possible. Hardcoded it
                    .range([0, this["Page_Container"]["Graph_Container"]["Width"] * 0.95]);
   
    }

    //Note Scatter "Generate_X_Axis"
    Generate_Axis(): void
    {
        this["Generated_Axis"] = d3.axisBottom(this["Axis_Generator"])
                            .ticks(this["Number_of_Ticks"])

                            //Note "tickSize" is the "grid lines"
                            //Important Use this if you want the "Y Grid" line
                            // .tickSize(-this["Page_Container"]["Graph_Container"]["Height"])

                            //Note Get the "Month-Year"
                            .tickFormat(d3.timeFormat('%b-%y'));

    }
}

export class Monthly_Volume_Bar_X_Axis extends X_Axis
{
    Axis_Generator: d3.ScaleBand<string>;
    Key_for_Axis = "Month Year";
    Data: Data_Format_of_Monthly_Volume;
    Values: [];

    constructor()
    {
        super();
        this["Data"] = new Monthly_Volume_Graph_Data()["Data"];
        this["Values"] = new Monthly_Volume_Graph_Data()["Loop_Values"]

        this.Generate_Values_for_Axis();
        this.Generate_Axis();
        this.Render_Axis();
    }

    Generate_Values_for_Axis(): void
    {
        // let X_Values = this["Graph_Data"].Loop_Through_Values<string>(this.Key_for_Axis)
        this["Axis_Generator"] = d3.scaleBand()
        

                                    // layout.Create_X_Values("Month Year")
                                    .domain(this["Values"])
                                    .range([0, this["Page_Container"]["Graph_Container"]["Width"] * 0.95])
                                    .padding(0.05);

    }

    // Note Bar "Generate_X_Axis"
    Generate_Axis(): void
    {
        this["Generated_Axis"] = d3.axisBottom(this["Axis_Generator"])
                            // .tickSize(-this["Page_Container"]["Graph_Container"]["Height"])
                            .ticks(20);          
    }
}