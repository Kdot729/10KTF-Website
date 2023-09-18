import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Hover_Info_Associated_with_Plot } from "./hover_info_associated_with_plot";
import { Transparent_Grid_with_Border_Radius } from "../../../../type_annotations/tooltip/tooltip";

//Important This tooltip only works on scatter becasuse scatter has hash, seller, and buyer which means a bigger box than the other graphs tooltips
export function Tooltip_Container(): JSX.Element
{    
    let { X_Coordinate, Y_Coordinate, Amount_of_Rows_for_Tooltip } = Get_Tooltip_Info();

    //Note Plus 5 to the "X_Coordinate" because the rectangle's width is 5
    let Translating_Rectangle_Element = `translate(${X_Coordinate + 5}, ${Y_Coordinate - 80})`
    
    let Individual_Row_Height = 30;

    //Note boxSizing: "border-box" doesn't work on the foreginObject. Need to add 1 to account for the border 1px for the div
    let Height_of_Foreign_Object = (Amount_of_Rows_for_Tooltip * Individual_Row_Height) + 1;

    //Note Plus 10 because radius of scatter is 5. Diameter is therefore, 10. Adding 10 more for extra room
    //Note "Plot" will have is own column with the width of 10px
    let Accounting_for_Scatter_Plot_Width = 20;
    let Width_of_Foreign_Object = 600 + Accounting_for_Scatter_Plot_Width;
    let Width_of_Visible_Div_of_Tooltip = 600;

    // let CSS_of_Invisible_Div_of_Tooltip: Transparent_Grid_with_Border_Radius =  {
    //                                                                                 display: "grid",
    //                                                                                 gridColumn: `1 / span 2`,
    //                                                                                 gridRow: `1 / span ${Amount_of_Rows_for_Tooltip}`,
    //                                                                                 gridTemplateRows: `repeat(${Amount_of_Rows_for_Tooltip}, ${Individual_Row_Height}px)`,
    //                                                                                 gridTemplateColumns: `${Accounting_for_Scatter_Plot_Width}px ${Width_of_Visible_Div_of_Tooltip}px`,
    //                                                                                 borderRadius: "15px",
    //                                                                                 backgroundColor: "black"
    //                                                                             };

    return  (
            <foreignObject id="tooltip-foreign-object" display={ "grid"} transform={ Translating_Rectangle_Element }
                    width={ Width_of_Foreign_Object } height={ Height_of_Foreign_Object}>
                        {/* <div id="tooltip-whole-div" style={ CSS_of_Invisible_Div_of_Tooltip }> */}
                            <Hover_Info_Associated_with_Plot Width_of_Visible_Div_of_Tooltip={ Width_of_Visible_Div_of_Tooltip } 
                                Individual_Row_Height={ Individual_Row_Height }/>
                        {/* </div> */}
            </foreignObject>
            );
};
