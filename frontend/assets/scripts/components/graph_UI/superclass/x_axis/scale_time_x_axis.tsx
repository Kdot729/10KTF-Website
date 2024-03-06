import { Get_Axis_Context } from "../../../../custom_hooks/graph_context";
import { Create_X_Tick } from "./x_tick";
import { ScaleTime, scaleTime, timeFormat } from "d3";
import { Determine_Width_of_SVG_Accounting_for_Sidebar } from "../../ulitily";
import { Translate_Alias } from "../../../../type_aliases/graph/categories";

export let Generate_Scale_Time_X_Axis = (): ScaleTime<number, number, never> => 
{
    return scaleTime()
            .domain([new Date("2021-10-08T00:00"), new Date()])
            .range([0, Determine_Width_of_SVG_Accounting_for_Sidebar()])
};


export let Scale_Time_X_Axis = (): JSX.Element =>
{
    let { Function_of_X_Axis, Shift_to_the_Right } = Get_Axis_Context();

    let Render_X_Axis = 
    Function_of_X_Axis
    .ticks()
    .map((X_Tick_Value: Date): JSX.Element => 
    {

        //Note X_Tick_Value needs to be a string instead of date object
        let Month_and_Year_Date = timeFormat("%b-%Y")(X_Tick_Value).toString();

        let Translate_Group_Element: Translate_Alias = `translate(${Function_of_X_Axis(X_Tick_Value) + Shift_to_the_Right}, 70)`;

        return  ( 
                <g className="x-tick" key={Month_and_Year_Date} transform={Translate_Group_Element}>
                    <Create_X_Tick X_Tick_Value={Month_and_Year_Date} />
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