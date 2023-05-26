import { Base_Graph } from "./superclass";
import * as interface_casting from "../type_casting/interface"
import * as type_casting from "../type_casting/type"
import * as d3 from 'd3';
export class Basic_Scatter_Class extends Base_Graph
{
    protected X_Axis_Generator: d3.ScaleTime<number, number, never>;
    protected Y_Axis_Generator: type_casting.Y_Axis_Generator_Type;
    
    constructor()
    {
        super();
        this.Index_X_Axis = "Date";
        this.Index_Y_Axis = "ETH";
        this.Number_of_Ticks_X = 20;
    }

    //Note Scatter "Generate_Values_for_X_Axis"
    Generate_Values_for_X_Axis(): void
    {
        this["X_Axis_Generator"] = d3.scaleTime()

                    //TODO Make beginning date dynamic. "2021-10-08" is when tools started trading. Other items started trading on different days
                    .domain([new Date("2021-10-08T00:00"), new Date()])

                    //! Times 0.95 to fit as many dates as possible. Hardcoded it
                    .range([0, this["Graph_Container"]["Width"] * 0.95]) as d3.ScaleTime<number, number, never>;
    }

    //Note Scatter "Generate_X_Axis"
    Generate_X_Axis(): void
    {
        this["X_Axis"] = d3.axisBottom(this["X_Axis_Generator"])
                            .ticks(this["Number_of_Ticks_X"])

                            //Note "tickSize" is the "grid lines"
                            //Important Use this if you want the "Y Grid" line
                            // .tickSize(-this["Graph_Container"]["Height"])

                            //Note Get the "Month-Year"
                            .tickFormat(d3.timeFormat('%b-%y'));

    }
    
    Generate_Values_for_Y_Axis(): void
    {
        this["Y_Axis_Generator"] = d3.scaleLinear()
                    .domain([0, Math.ceil(this["Maximum_Value"] + 5)])
                    .range([this["Graph_Container"]["Height"], 0]);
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

    Plot_X_Coordinate(Arrow_X_Values: Function, Array_Index: interface_casting.Basic_Scatter): number
    {
        // console.table(X_Axis_Generator(Arrow_X_Values(Array_Index)))
        return this["X_Axis_Generator"](Arrow_X_Values(Array_Index));
    }

    Plot_Y_Coordinate(Arrow_Y_Values: Function, Array_Index: interface_casting.Basic_Scatter): number
    {
        return this["Y_Axis_Generator"](Arrow_Y_Values(Array_Index));
    }   

    Create_X_Values(Timestamp_Key: string): Function
    {
        return (Array_Index: type_casting.Graph_Speficity): Date => {return new Date(Array_Index[Timestamp_Key])};
    }



    Create_Y_Values(Y_Axis_Key: string): Function
    {
        return (Array_Index: type_casting.Graph_Speficity): number => {return Array_Index[Y_Axis_Key] as number};
    }

    Create_Coordinates(): void
    {
         //Note Create plots
         this["svg"].selectAll("circle")
                    .data(this["Data"])
                    .enter()
                    .append("circle")
                    .attr("cx", (Array_Index: interface_casting.Basic_Scatter) => this.Plot_X_Coordinate(this.Create_X_Values("Date"), Array_Index))
                    .attr("cy", (Array_Index: interface_casting.Basic_Scatter) => this.Plot_Y_Coordinate(this.Create_Y_Values("ETH"), Array_Index))
                    .style("fill", "blue")

                    //Note Determine size of circle
                    .attr("r", 5);
    }



}

export class Volume_Monthly_Class extends Base_Graph
{
    private Group_Color: d3.ScaleOrdinal<string, unknown, never>;
    private stackedData: any;
    protected X_Axis_Generator: d3.ScaleBand<string>;
    protected Y_Axis_Generator: type_casting.Y_Axis_Generator_Type;

    constructor()
    {
        super();
        this.Index_X_Axis = "Month Year";
        this.Index_Y_Axis = "Total Month Sum";
        this.Number_of_Ticks_X = 20;
    }

    // Note Bar "Generate_Values_for_X_Axis"
    Generate_Values_for_X_Axis(): void
    {
        this["X_Axis_Generator"] = d3.scaleBand()
        
                                    // layout.Create_X_Values("Month Year")
                                    .domain(this["Data"].map((Bar_Data: any) => Bar_Data["Month Year"]))
                                    .range([0, this["Graph_Container"]["Width"] * 0.95])
                                    .padding(0.05);
    }

    // Note Bar "Generate_X_Axis"
    Generate_X_Axis(): void
    {
        this["X_Axis"] = d3.axisBottom(this["X_Axis_Generator"])
                            .ticks(20);          
    }

    Generate_Values_for_Y_Axis(): void
    {
        this["Y_Axis_Generator"] = d3.scaleLinear()
                    //Note Round the number to the nearest hundred
                    .domain([0, Math.ceil(this["Maximum_Value"] /100)*100])
                    .range([this["Graph_Container"]["Height"], 0]);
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

    Check_for_Colors()
    {
        this.Group_Color = this.Create_Color_Palette();

        //Note Stacking the data
        this.stackedData = this.Stack_Data(this.Group_Color, this["Data"]);
    }

    Create_Color_Palette(): d3.ScaleOrdinal<string, unknown, never>
    {
        return d3.scaleOrdinal()
                .domain(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
                .range(['#F70DD4','#6D05DA','#050FBA', '#03DF22', '#F5F41D', '#EB0707', '#8E053D']);
    }

    //Important "function stack(): d3.Stack<any, {[key: string]: number;}, string>" as a return type is giving error
    //Important Confused  what the return type is. So, using
    Stack_Data(Group_Color: d3.ScaleOrdinal<string, unknown, never>, Bar_Data: any): any
    {

        return d3.stack()
                    .keys(Group_Color.domain())(Bar_Data);
    }

    Create_Coordinates(): void
    {

        //Note Create Bar
        this["svg"].append("g")
                    .selectAll("g")
                    // Enter in the stack data = loop key per key = group per group
                    .data(this.stackedData)
                    .enter().append("g")

                    //Questionable Confused on what "color" is and how the "attr" "fill" works
                    .attr("fill", (color: Record<string, string>): type_casting.Hex_Color => 
                        { 
                            // console.table(this.Group_Color(color["key"]))
                            // console.table(Object.keys(color))
                            return this.Group_Color(color["key"]) as type_casting.Hex_Color; 
                        })
                    .selectAll("rect")
                    // enter a second time = loop subgroup per subgroup to add all rectangles
                    .data((row: number[]): number[] => 
                        { 
                            // console.log(row)
                            return row; 
                        })
                    .enter().append("rect")

                        //Important not sure what the "type" for "row" is, so used "any"
                        .attr("x", (row: any): number => 
                            { 
                                // console.log(X_Axis_Generator(row.data["Month Year"]))
                                // console.table(row)
                                // console.table(row["data"])
                                
                                //Important "row.data["Month Year"]" is referencing the "data" function from ".data((row: any) =>". That's why it's "data"
                                return this["X_Axis_Generator"](row["data"]["Month Year"]); 
                            })
                        .attr("y", (row: any): number => 
                            { 
                                // console.table(typeof(row))
                                return this["Y_Axis_Generator"](row[1]); 
                            })
                        .attr("height", (row: any): number => 
                            {
                            // console.table(row)
                            // console.table(Y_Axis_Generator(row[0]) - Y_Axis_Generator(row[1]))
                            return this["Y_Axis_Generator"](row[0]) - this["Y_Axis_Generator"](row[1]); 
                            })
                        .attr("width", this["X_Axis_Generator"].bandwidth())

    }
}



