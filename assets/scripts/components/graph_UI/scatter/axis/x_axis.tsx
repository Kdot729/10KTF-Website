import { Get_Graph_Context } from "../../../../custom_hooks/graph_context";
import { X_Tick } from "../../superclass/x_axis/x_tick";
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
    .map((X_Tick_Value: string): JSX.Element  => 
    {

    //Note X_Tick_Value needs to be a string instead of date object
    let Month_and_Year_Date = timeFormat("%b-%Y")(X_Tick_Value);
    
    //Note Plus 51 because sidebar is 50 and 1 is to align the x axis with y axis
    let Translate_Group_Element = `translate(${Function_of_X_Axis(X_Tick_Value) + 51}, 70)`;

    return  (
                <X_Tick X_Tick_Value={Month_and_Year_Date}
                    Starting_Tick_Position={Starting_Tick_Position} Ending_Tick_Position={Ending_Tick_Position}
                    Translate_Group_Element={Translate_Group_Element}/>
            );
    });

    return(
            //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            <g id="x-tick-container">
            { Render_X_Axis } 
            </g>
        );
};