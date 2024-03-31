import { ScaleBand, ScaleLinear, ScaleTime, timeFormat } from "d3";
import { Get_Axis_Context } from "../../../../custom_hooks/graph_context";
import { X_Tick_Alias } from "../../../../type_aliases/graph/axis";
import { Translate_Alias } from "../../../../type_aliases/graph/categories";
import { Create_X_Tick } from "./x_tick";

export let Scale_Band_X_Axis = (): JSX.Element =>
{
    let {Function_of_X_Axis, Shift_to_the_Right} = Get_Axis_Context<ScaleBand<string>, ScaleLinear<number, number, never>>();

    let Render_X_Axis = 
    Function_of_X_Axis
    .domain()
    .map((X_Tick_Value: X_Tick_Alias): JSX.Element => 
    {
        let Half_of_the_Width_of_the_Rectangle: number = Function_of_X_Axis.bandwidth() / 2;
        let Calculated_X_Coordinate: number = Function_of_X_Axis(X_Tick_Value) + Half_of_the_Width_of_the_Rectangle;
        let Translate_X_Coordinate: number = Calculated_X_Coordinate + Shift_to_the_Right;

        let Translate_Group_Element: Translate_Alias = `translate(${Translate_X_Coordinate}, 70)`;

        return  ( 
                <g className="x-tick" key={X_Tick_Value} transform={Translate_Group_Element}>
                    <Create_X_Tick X_Tick_Value={X_Tick_Value} />
                </g>
                );
    });

    return  (
                //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
                <g id="x-tick-container">
                { Render_X_Axis } 
                </g>
            );
};

export let Scale_Time_X_Axis = (): JSX.Element =>
{
    let {Function_of_X_Axis, Shift_to_the_Right} = Get_Axis_Context<ScaleTime<number, number, never>, ScaleLinear<number, number, never>>();

    let Render_X_Axis = 
    Function_of_X_Axis
    .ticks()
    .map((X_Tick_Value: Date): JSX.Element => 
    {
        let Translate_Group_Element: Translate_Alias = `translate(${Function_of_X_Axis(X_Tick_Value) + Shift_to_the_Right}, 70)`;

        //Note X_Tick_Value needs to be a string instead of date object to use timeFormat
        let Month_and_Year_Date = timeFormat("%b-%Y")(X_Tick_Value).toString();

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