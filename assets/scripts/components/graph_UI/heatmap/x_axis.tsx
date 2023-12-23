import { ScaleBand, scaleBand } from "d3";
import { Determine_Width_Accounting_for_Sidebar } from "../sizing_graph";
import { useFetch_Array_of_Values } from "../../../custom_hooks/custom_hook";
import { Determine_if_Data_Needs_to_be_Sliced } from "../../../data/data_functions";
import { Get_Axis_Context } from "../../../custom_hooks/graph_context";
import { X_Tick } from "../superclass/x_axis/x_tick";

export let Generate_X_Axis = (): ScaleBand<string> =>
{
    let Upper_Bound_of_Range = Determine_Width_Accounting_for_Sidebar();
    let [X_Axis_Values] = useFetch_Array_of_Values("X Axis");

    let Key_of_X_Axis = Object.keys(X_Axis_Values)[0];
    X_Axis_Values = Determine_if_Data_Needs_to_be_Sliced(X_Axis_Values[Key_of_X_Axis]);

    return scaleBand()
            .domain(X_Axis_Values ?? [0])
            .range([0, Upper_Bound_of_Range]);
};


export let Create_X_Axis = (): JSX.Element =>
{
    let { Function_of_X_Axis, Shift_to_the_Right } = Get_Axis_Context();
    
    let Render_X_Axis = 
    Function_of_X_Axis
    .domain()
    .map((X_Tick_Value: string): JSX.Element => 
    {
        // let Transforming_and_Translating = `translate(${Function_of_X_Axis(X_Tick_Value)}, 0)`;
        // let Key_Attribute_of_X_Tick = `${X_Tick_Value}-x-tick`;

        let Half_of_the_Width_of_the_Rectangle = Function_of_X_Axis.bandwidth() / 2;
        let Calculated_X_Coordinate = Function_of_X_Axis(X_Tick_Value) + Half_of_the_Width_of_the_Rectangle;
        let Translate_X_Coordinate = Calculated_X_Coordinate + Shift_to_the_Right;
        
        let Translate_Group_Element = `translate(${Translate_X_Coordinate}, 70)`; 

        return  ( 
                <g className="x-tick" key={X_Tick_Value} transform={Translate_Group_Element}>
                    <X_Tick X_Tick_Value={X_Tick_Value} />
                </g>
                );
        // let Line_Indicating_X_Tick_Label = <line y1={Height_of_Grid_Line - 10 } y2={ Height_of_Grid_Line } 
        //                                         stroke={ "#4A4A4A" } strokeWidth={ "1" } 
        //                                         transform={ Translate_Group_Element }/>;

        // let X_Tick_Label =  <text fontSize={"13px"} textAnchor={'middle'} 
        //                         transform={ Translate_Group_Element } dy=".71em" 
        //                         y={ Height_of_Grid_Line }> { X_Tick_Value }
        //                     </text>;

        // let X_Tick_Group =  <> 
        //                     { Line_Indicating_X_Tick_Label }
        //                     { X_Tick_Label }
        //                     </>;
        // return (
        //         <g className="x-tick" key={ Key_Attribute_of_X_Tick } transform={ Transforming_and_Translating }>
        //             <line y2={ Height_of_Grid_Line - 10} stroke={ "#000000" } strokeWidth={ "1" }/>
        //             {index % 2 == 0 ? X_Tick_Group : null}
        //         </g>
        //         );
    });

    return (
            //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            <g id="x-tick-container">
            { Render_X_Axis } 
            </g>
            );
};