import {Page_Container} from "../page_container";
import * as d3 from 'd3';
import {Data_for_Basic_Scatter, Data_for_Monthly_Volume} from "../graph_data"

abstract class Y_Axis
{    
    Y_Axis_Generator: any;
    Number_of_Ticks_Y: number;
    Y_Axis: d3.Axis<d3.AxisDomain>
    Key_for_Y_Axis: string;
    readonly Page_Container: any;
    Graph_Data: any;

    abstract Generate_Values_for_Y_Axis(): void
    abstract Generate_Y_Axis(): void

    constructor()
    {
        this["Page_Container"] = new Page_Container();


        this.Number_of_Ticks_Y = 15;   
    }

    Render_Y_Axis(): void
    {
        this["Page_Container"]["svg"].append('g')
                    .attr('class', 'y-axis')
                    // .attr("transform", `translate(20, 0)`)
                    .call(this["Y_Axis"]);
    }


}

export class Basic_Scatter_Y_Axis extends Y_Axis
{
    constructor()
    {
        super();
        this.Key_for_Y_Axis = "ETH";
        this["Graph_Data"] = new Data_for_Basic_Scatter();
        this.Generate_Values_for_Y_Axis();
        this.Generate_Y_Axis();
        this.Render_Y_Axis();
    }

    Generate_Values_for_Y_Axis(): void
    {
        let Upper_Bound_of_Domain = Math.ceil(this["Graph_Data"]["Maximum_Value"] as number + 5)

        this["Y_Axis_Generator"] = d3.scaleLinear()
                    .domain([0, Upper_Bound_of_Domain])
                    .range([this["Page_Container"]["Graph_Container"]["Height"], 0]);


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
}

export class Monthly_Volume_Bar_Y_Axis extends Y_Axis
{

    constructor()
    {
        
        super();
        this["Graph_Data"] = new Data_for_Monthly_Volume();
        this.Key_for_Y_Axis = "Total Month Sum";
        this.Generate_Values_for_Y_Axis();
        this.Generate_Y_Axis();
        this.Render_Y_Axis();
    }

    Generate_Values_for_Y_Axis(): void
    {
        let Upper_Bound_of_Domain = Math.ceil(this["Graph_Data"]["Maximum_Value"] as number /100)*100

        this["Y_Axis_Generator"] = d3.scaleLinear()
                    //Note Round the number to the nearest hundred
                    .domain([0, Upper_Bound_of_Domain])
                    .range([this["Page_Container"]["Graph_Container"]["Height"], 0]);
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
    
}