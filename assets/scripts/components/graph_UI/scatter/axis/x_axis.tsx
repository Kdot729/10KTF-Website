import { Get_Graph_Context } from "../../../../custom_hooks/graph_context";
import { X_Tick } from "../../superclass/x_axis/x_tick";
import { Calculate_X_Coordinate } from "../../superclass/x_axis/calculate_x_coordinate";
import { ScaleTime, scaleTime, timeFormat } from "d3";
import { Determine_Width_Accounting_for_Sidebar } from "../../sizing_graph";

export let Generate_X_Axis = (): ScaleTime<number, number, never> => 
{
    return scaleTime()
            .domain([new Date("2021-10-08T00:00"), new Date()])
            .range([0, Determine_Width_Accounting_for_Sidebar()])
};


export let Create_X_Axis = (): JSX.Element =>
{
    let { Type, Function_of_X_Axis } = Get_Graph_Context();

    let Ending_Tick_Position = innerHeight - 105;
    let Starting_Tick_Position = Ending_Tick_Position - 11;

    let Render_X_Axis = 
    Function_of_X_Axis
    .ticks()
    .map((X_Tick_Value: string, Index_Number: number): JSX.Element  => 
    {
    //Note X_Tick_Value needs to be a string instead of date object
    let Month_and_Year_Date = timeFormat("%b-%Y")(X_Tick_Value)

    let Translate_Group_Element = `translate(${Function_of_X_Axis(X_Tick_Value)}, 70)`;

    //TODO Index is placeholder for key because it's causing problems for scatter. Some transactions occurred at the same time, meaning the key will be the same
    return  (
            <g className="x-tick" key={Index_Number} transform={Translate_Group_Element}>
                <line y1= {Starting_Tick_Position} y2={Ending_Tick_Position} 
                    stroke={"#4A4A4A"} strokeWidth={"1"}/>
                <text style={{ textAnchor: 'middle' }} dy=".71em" y={ Ending_Tick_Position }>{ Month_and_Year_Date }</text>
            </g>
            );
    });

    return(
            //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            <g id="x-tick-container">
            { Render_X_Axis } 
            </g>
        );
};