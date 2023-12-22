import { Get_Axis_Context } from "../../../../custom_hooks/graph_context";
import { X_Tick } from "../../superclass/x_axis/x_tick";
import { ScaleBand, scaleBand } from "d3";
import { useFetch_Array_of_Values } from "../../../../custom_hooks/custom_hook";
import { Determine_if_Data_Needs_to_be_Sliced } from "../../../../data/data_functions";
import { Determine_Width_Accounting_for_Sidebar } from "../../sizing_graph";

export let Generate_X_Axis = (): ScaleBand<string> =>
{
    let Upper_Bound_of_Range = Determine_Width_Accounting_for_Sidebar();
    let [X_Axis_Values] = useFetch_Array_of_Values("X Axis");

    let Key_of_X_Axis = Object.keys(X_Axis_Values)[0];
    X_Axis_Values = Determine_if_Data_Needs_to_be_Sliced(X_Axis_Values[Key_of_X_Axis]);

    return scaleBand()
            .domain(X_Axis_Values ?? [0])
            .range([0, Upper_Bound_of_Range])
            .paddingInner(0.03)
            .align(0.5);
};    

export let Create_X_Axis = (): JSX.Element =>
{
    let { Type, Function_of_X_Axis, Shift_to_the_Right } = Get_Axis_Context();

    console.log(    Function_of_X_Axis
        .domain())
    let Render_X_Axis = 
    Function_of_X_Axis
    .domain()
    .map((X_Tick_Value: string): JSX.Element  => 
    {
        let Half_of_the_Width_of_the_Rectangle = Function_of_X_Axis.bandwidth() / 2;
        let Calculated_X_Coordinate = Function_of_X_Axis(X_Tick_Value) + Half_of_the_Width_of_the_Rectangle;
        let Translate_X_Coordinate = Calculated_X_Coordinate + Shift_to_the_Right;

        let Translate_Group_Element = `translate(${Translate_X_Coordinate}, 70)`;

        //Note For some reason putting the g tag in the "X Tick" component will cause a React error, so g tag is in the "Create X Axis" component
        //Note Error is "Each child in a list should have a unique "key" prop"
        return  ( 
                <g id={X_Tick_Value} className="x-tick" key={X_Tick_Value} transform={Translate_Group_Element}>
                    <X_Tick X_Tick_Value={X_Tick_Value} Translate_Group_Element={Translate_Group_Element}/>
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
