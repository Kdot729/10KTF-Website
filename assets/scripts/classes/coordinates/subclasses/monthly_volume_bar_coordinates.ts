import {Data_Format_of_Basic_Scatter, Data_Format_of_Monthly_Volume} from "../../../type_casting/interface"
import * as type_casting from "../../../type_casting/type"
import {X_Axis_of_Basic_Scatter} from "../../axis/x_axis/subclasses/basic_scatter_x_axis"
import {X_Axis_of_Monthly_Volume_Bar} from "../../axis/x_axis/subclasses/monthly_volume_bar_x_axis"
import {Y_Axis_of_Basic_Scatter} from "../../axis/y_axis/subclasses/basic_scatter_y_axis"
import {Y_Axis_of_Monthly_Volume_Bar} from "../../axis/y_axis/subclasses/monthly_volume_bar_y_axis"
import * as Graph_Data from "../../graph_data"
import {Page_Container} from "../../page_container"
import {Graph_Color_Coordinates} from "../../color"
import * as d3 from 'd3';

export class Monthly_Volume_Bar_Coordinates
{
    constructor()
    {

    }

    Plot_Coordinates(): void
    {
        let X_Axis_Object = new X_Axis_of_Monthly_Volume_Bar();
        let X_Axis_Generator = X_Axis_Object.Get_Axis_Generator as d3.ScaleBand<string>;

        let Y_Axis_Object = new Y_Axis_of_Monthly_Volume_Bar();
        let Y_Axis_Generator = Y_Axis_Object.Get_Axis_Generator;

        let svg = new Page_Container().Get_svg;

        let Color_Object = new Graph_Color_Coordinates();

        let Color_Palette: d3.ScaleOrdinal<string, unknown, never> = Color_Object.Get_Color_Palette;
        let Stacked_Data = Color_Object.Get_Stack_Data;


        
        //Note Color is dictionary that holds an array
        //Note The keys for "color" are "1, 2, 3, 4, key ,index"
        let Arrow_Function_for_Fill = (color: Record<string, string>): type_casting.Hex_Color => 
                                        { 
                                            return Color_Palette(color["key"]) as type_casting.Hex_Color; 
                                        }

        let Arrow_Function_for_Data = (row: Record<string, string>[]): Record<string, string>[] => 
                                        { 

                                            return row; 
                                        }

        let Arrow_Function_for_X_Coordinate = (row: Record<string, string>): number => 
                                                { 
                                                    
                                                    //Note Need to cast it to "unknonw" then "Monthly_Volume". Doing this won't cause an error
                                                    let data = row["data"] as unknown as Data_Format_of_Monthly_Volume
                                                    
                                                    //Important "row.data["Month Year"]" is referencing the "data" function from ".data((row: any) =>". That's why it's "data"
                                                    return X_Axis_Generator(data["Month Year"]); 
                                                }
        
        //Important Using "any" for "row" because I don't know what the value is                                        
        let Arrow_Function_for_Y_Coordinate = (row: Record<string, any>): number => 
                                                { 

                                                    return Y_Axis_Generator(row[1]); 
                                                }

        //Important Using "any" for "row" because I don't know what the value is  
        let Arrow_Function_for_Height = (row: Record<string, any>): number => 
                                            {
                                            console.log(row)
                                            return Y_Axis_Generator(row[0]) - Y_Axis_Generator(row[1]); 
                                            }   


        //Note Create Bar
        svg.append("g")
                    .selectAll("g")
                    // Enter in the stack data = loop key per key = group per group
                    .data(Stacked_Data)
                    .enter()
                    .append("g")

                    //Questionable Confused on what "color" is and how the "attr" "fill" works
                    //TODO Need to understand what "color" is put all arrow functions into variables to make it more readable
                    .attr("fill", Arrow_Function_for_Fill)
                    .selectAll("rect")
                    // enter a second time = loop subgroup per subgroup to add all rectangles
                    .data(Arrow_Function_for_Data)
                    .enter()
                    .append("rect")


                        .attr("x", Arrow_Function_for_X_Coordinate)
                        .attr("y", Arrow_Function_for_Y_Coordinate)
                        .attr("height", Arrow_Function_for_Height)
                        .attr("width", X_Axis_Generator.bandwidth())

    }
}