
import * as interface_casting from "../type_casting/interface"
import * as type_casting from "../type_casting/type"
import * as X_Axis from "./axis/x_axis"
import * as Y_Axis from "./axis/y_axis"
import * as Graph_Data from "./graph_data"
import {Page_Container} from "./page_container"
import {Graph_Color_Coordinates} from "./color"
export class Basic_Scatter_Coordinates
{
    X_Axis: any;
    Y_Axis: any;
    Graph_Data: any;
    Page_Container: any;

    constructor()
    {
        this["X_Axis"] =  new X_Axis.Basic_Scatter_X_Axis();
        this["Y_Axis"] = new Y_Axis.Basic_Scatter_Y_Axis();
        this["Graph_Data"] = new Graph_Data.Scatter_Graph_Data();
        this["Page_Container"] = new Page_Container();

        
    }

    Create_X_Coordinates(Array_Index: interface_casting.Basic_Scatter): number
    {

        let Arrow_Function_for_Coordinates = (Array_Index: interface_casting.Basic_Scatter): Date => new Date(Array_Index[this["X_Axis"]["Key_for_X_Axis"]])

        return this["X_Axis"]["X_Axis_Generator"](Arrow_Function_for_Coordinates(Array_Index));
    }

    Create_Y_Coordinates(Array_Index: interface_casting.Basic_Scatter): number
    {
        
        let Arrow_Function_for_Coordinates = (Array_Index: interface_casting.Basic_Scatter): number => Array_Index[this["Y_Axis"]["Key_for_Y_Axis"]] as number;


        return this["Y_Axis"]["Y_Axis_Generator"](Arrow_Function_for_Coordinates(Array_Index));

    }   



    Plot_Coordinates(): void
    {

        let Arrow_Function_Plotting_X = (Array_Index: interface_casting.Basic_Scatter) => 
                                                                                {
                                                                                    return this.Create_X_Coordinates(Array_Index)
                                                                                }

        let Arrow_Function_Plotting_Y = (Array_Index: interface_casting.Basic_Scatter) => {
                                                                                    return this.Create_Y_Coordinates(Array_Index)
                                                                                }
        //Note Create plots
        //Note This loops 
        this["Page_Container"]["svg"].selectAll("circle")
                    .data(this["Graph_Data"]["Data"])
                    .enter()
                    .append("circle")
                    .attr("cx", Arrow_Function_Plotting_X)
                    .attr("cy", Arrow_Function_Plotting_Y)
                    .style("fill", "blue")

                    //Note Determine size of circle
                    .attr("r", 5);
    }
}
//Organization -------------------


export class Monthly_Volume_Bar_Coordinates
{

    X_Axis: any;
    Y_Axis: any;
    Graph_Data: any;
    Page_Container: any;
    Graph_Color_Coordinates: any;

    constructor()
    {
        this["X_Axis"] =  new X_Axis.Monthly_Volume_Bar_X_Axis();
        this["Y_Axis"] = new Y_Axis.Monthly_Volume_Bar_Y_Axis();
        this["Graph_Data"] = new Graph_Data.Monthly_Volume_Graph_Data();
        this["Page_Container"] = new Page_Container();
        this["Graph_Color_Coordinates"] = new Graph_Color_Coordinates();

    }

    Plot_Coordinates(): void
    {

        
        //Note Color is dictionary that holds an array
        //Note The keys for "color" are "1, 2, 3, 4, key ,index"
        let Arrow_Function_for_Fill = (color: Record<string, string>): type_casting.Hex_Color => 
                                        { 
                                            return this["Graph_Color_Coordinates"].Group_Color(color["key"]) as type_casting.Hex_Color; 
                                        }

        let Arrow_Function_for_X_Coordinate = (row: Record<string, string>): number => 
                                                { 
                                                    // console.log(Object.keys(row))
                                                    // console.log(row)
                                                    // console.log(row["0"])
                                                    // console.log(row["data"][0])
                                                    
                                                    //Note Need to cast it to "unknonw" then "interface_casting.Monthly_Volume". Doing this won't cause an error
                                                    let data = row["data"] as unknown as interface_casting.Monthly_Volume

                                                    console.table(data)
                                                    // let date = data["Month Year"];

                                                    
                                                    //Important "row.data["Month Year"]" is referencing the "data" function from ".data((row: any) =>". That's why it's "data"
                                                    return this["X_Axis"]["X_Axis_Generator"](data["Month Year"]); 
                                                }

        let Arrow_Function_for_Y_Coordinate = (row: any): number => 
                                                { 
                                                    // console.table(row["1"])
                                                    // console.table(row[1])
                                                    return this["Y_Axis"]["Y_Axis_Generator"](row[1]); 
                                                }

        let Arrow_Function_for_Height = (row: any): number => 
                                            {
                                            // console.table(row)
                                            // console.table(Y_Axis_Generator(row[0]) - Y_Axis_Generator(row[1]))
                                            return this["Y_Axis"]["Y_Axis_Generator"](row[0]) - this["Y_Axis"]["Y_Axis_Generator"](row[1]); 
                                            }   

    //     //Note Create Bar
        this["Page_Container"]["svg"].append("g")
                    .selectAll("g")
                    // Enter in the stack data = loop key per key = group per group
                    .data(this["Graph_Color_Coordinates"].Stack_Data())
                    .enter()
                    .append("g")

                    //Questionable Confused on what "color" is and how the "attr" "fill" works
                    //TODO Need to understand what "color" is put all arrow functions into variables to make it more readable
                    .attr("fill", Arrow_Function_for_Fill)
                    .selectAll("rect")
                    // enter a second time = loop subgroup per subgroup to add all rectangles
                    .data((row: Record<string, string>[]): Record<string, string>[] => 
                        { 
                            // console.log(row)
                            // console.log(Object.keys(row))
                            return row; 
                        })
                    .enter()
                    .append("rect")

                        //Important not sure what the "type" for "row" is, so used "any"
                        .attr("x", Arrow_Function_for_X_Coordinate)
                        .attr("y", Arrow_Function_for_Y_Coordinate)
                        .attr("height", Arrow_Function_for_Height)
                        .attr("width", this["X_Axis"]["X_Axis_Generator"].bandwidth())

    }
}