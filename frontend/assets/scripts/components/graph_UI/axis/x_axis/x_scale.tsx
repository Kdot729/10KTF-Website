import { ScaleBand, ScaleTime, timeFormat } from "d3";
import { Translate_Alias } from "../../../../type_aliases/css/css";
import { Create_X_Tick } from "./x_tick";
import { X_Scale_Band } from "../../../../type_aliases/api/api";
import { Undefined_Context, Use_Context } from "../../../../hooks/context/context";
import { Month_Year_Format } from "../../../../type_aliases/date";
import { Undefined_Context_Alias } from "../../../../type_aliases/context";

export const Scale_Band_X_Axis = (): JSX.Element =>
{
    const {Function_of_X_Axis, Shift_to_the_Right} = Use_Context<Undefined_Context_Alias, {Function_of_X_Axis: ScaleBand<Month_Year_Format | string>, Shift_to_the_Right: number}>(Undefined_Context)

    const Render_X_Axis = 
    Function_of_X_Axis
    .domain()
    .map((X_Tick_Value: X_Scale_Band): JSX.Element => 
    {
        
        const Half_of_the_Width_of_the_Rectangle: number = Function_of_X_Axis.bandwidth() / 2;
        const Calculated_X_Coordinate: number = Function_of_X_Axis(X_Tick_Value) + Half_of_the_Width_of_the_Rectangle;
        const Translate_X_Coordinate: number = Calculated_X_Coordinate + Shift_to_the_Right;

        const Translate_Group_Element: Translate_Alias = `translate(${Translate_X_Coordinate}, 70)`;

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

export const Scale_Time_X_Axis = (): JSX.Element =>
{
    const {Function_of_X_Axis, Shift_to_the_Right} = Use_Context<Undefined_Context_Alias, {Function_of_X_Axis: ScaleTime<number, number>, Shift_to_the_Right: number}>(Undefined_Context)

    const Render_X_Axis = 
    Function_of_X_Axis
    .ticks()
    .map((X_Tick_Value: Date): JSX.Element => 
    {
        const Translate_Group_Element: Translate_Alias = `translate(${Function_of_X_Axis(X_Tick_Value) + Shift_to_the_Right}, 70)`;

        //Note X_Tick_Value needs to be a string instead of date object to use timeFormat
        const Month_and_Year_Date = timeFormat("%b-%Y")(X_Tick_Value).toString();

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