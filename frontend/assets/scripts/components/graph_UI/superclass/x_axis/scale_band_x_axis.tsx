import { Get_Axis_Context } from "../../../../custom_hooks/graph_context";
import { Create_X_Tick } from "./x_tick";
import { ScaleBand, scaleBand } from "d3";
import { Determine_Width_of_SVG_Accounting_for_Sidebar } from "../../ulitily";
import { Get_Axis_Key_and_Values } from "../axis";
import { Graph_Classification_Alias, Translate_Alias } from "../../../../type_aliases/graph/categories";
import { X_Tick_Alias } from "../../../../type_aliases/graph/axis";

export let Generate_Scale_Band_X_Axis = (Graph_Classification: Graph_Classification_Alias): ScaleBand<string> =>
{
    let Upper_Bound_of_Range = Determine_Width_of_SVG_Accounting_for_Sidebar();
    let { Axis_Values } = Get_Axis_Key_and_Values("X Axis");

    let Scale_Band = scaleBand()
                    .domain(Axis_Values ?? [0])
                    .range([0, Upper_Bound_of_Range])
                    .paddingInner(0.01);
    switch (Graph_Classification)
    {
        case "transactions":
        case "volume":
            return Scale_Band
                    .paddingInner(0.03)
                    .align(0.5);
    };

    return Scale_Band;
};    

type Scale_Time_Parameters_X_Axis_Deconstructor = {Function_of_X_Axis: ScaleBand<string>; Shift_to_the_Right: number;}

export let Scale_Band_X_Axis = (): JSX.Element =>
{
    let {Function_of_X_Axis, Shift_to_the_Right}: Scale_Time_Parameters_X_Axis_Deconstructor = Get_Axis_Context();

    let Render_X_Axis = 
    Function_of_X_Axis
    .domain()
    .map((X_Tick_Value: X_Tick_Alias): JSX.Element => 
    {
        let Half_of_the_Width_of_the_Rectangle: number = Function_of_X_Axis.bandwidth() / 2;
        let Calculated_X_Coordinate: number = Function_of_X_Axis(X_Tick_Value) + Half_of_the_Width_of_the_Rectangle;
        let Translate_X_Coordinate: number = Calculated_X_Coordinate + Shift_to_the_Right;

        let Translate_Group_Element: Translate_Alias = `translate(${Translate_X_Coordinate}, 70)`;

        //Note For some reason putting the g tag in the "X Tick" component will cause a React error, so g tag is in the "Create X Axis" component
        //Note Error is "Each child in a list should have a unique "key" prop"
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
