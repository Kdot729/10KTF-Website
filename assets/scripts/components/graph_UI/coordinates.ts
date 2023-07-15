import { Data_Format_of_Basic_Scatter } from "../../type_casting/interface";

function Create_X_Coordinates(Array_Index: Data_Format_of_Basic_Scatter): number
{
    let Arrow_Function_for_Coordinates = (Array_Index: Data_Format_of_Basic_Scatter): Date => new Date(Array_Index[this["X_Axis_Keep_to_Loop"]])

    return this["X_Axis_Generator"](Arrow_Function_for_Coordinates(Array_Index));
}

function Create_Y_Coordinates(Array_Index: Data_Format_of_Basic_Scatter): number
{
    let Arrow_Function_for_Coordinates = (Array_Index: Data_Format_of_Basic_Scatter): number => Array_Index[this["Y_Axis_Keep_to_Loop"]] as number;

    return this["Y_Axis_Generator"](Arrow_Function_for_Coordinates(Array_Index));

}   



export function Plot_Coordinates(Group_Selection: any, data: any): void
{

   

    let Arrow_Function_Plotting_X = (Array_Index: Data_Format_of_Basic_Scatter) => 
                                                                            {

                                                                                return Create_X_Coordinates(Array_Index)
                                                                            }

    let Arrow_Function_Plotting_Y = (Array_Index: Data_Format_of_Basic_Scatter) => {
                                                                                return Create_Y_Coordinates(Array_Index)
                                                                            }
                                
    let Circle_Selection = Group_Selection
                            .selectAll("circle")
                            .data(data)
                            .enter()

    Circle_Selection
        .append("circle")
        .attr("cx", Arrow_Function_Plotting_X)
        .attr("cy", Arrow_Function_Plotting_Y)
        .style("fill", "blue")

        //Note Determine size of circle
        .attr("r", 5);
}