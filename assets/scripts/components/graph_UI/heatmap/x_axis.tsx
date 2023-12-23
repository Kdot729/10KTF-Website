import { ScaleBand, scaleBand } from "d3";
import { Determine_Width_Accounting_for_Sidebar } from "../sizing_graph";
import { useFetch_Array_of_Values } from "../../../custom_hooks/custom_hook";
import { Determine_if_Data_Needs_to_be_Sliced } from "../../../data/data_functions";

export let Generate_X_Axis = (): ScaleBand<string> =>
{
    let Upper_Bound_of_Range = Determine_Width_Accounting_for_Sidebar();
    let [X_Axis_Values] = useFetch_Array_of_Values("Month Year");

    let Key_of_X_Axis = Object.keys(X_Axis_Values)[0];
    X_Axis_Values = Determine_if_Data_Needs_to_be_Sliced(X_Axis_Values[Key_of_X_Axis]);

    return scaleBand()
            .domain(X_Axis_Values ?? [0])
            .range([0, Upper_Bound_of_Range]);
};


export let Create_X_Axis = (): JSX.Element =>
{
    let X_Axis_Generator = Generate_Function_of_X_Axis_for_Heatmap();
    
    let Height_of_Grid_Line = innerHeight - 85;

    let Rendered_X_Axis = 
    X_Axis_Generator
    .domain()
    .map((X_Tick_Value: string, index: number): JSX.Element => 
    {
        let Transforming_and_Translating = `translate(${X_Axis_Generator(X_Tick_Value)}, 0)`;
        let Key_Attribute_of_X_Tick = `${X_Tick_Value}-x-tick`;

        let Text_Transforming_and_Translating = `translate(${X_Axis_Generator.bandwidth() / 2}, 0)`; 

        let Line_Indicating_X_Tick_Label = <line y1={Height_of_Grid_Line - 10 } y2={ Height_of_Grid_Line } 
                                                stroke={ "#4A4A4A" } strokeWidth={ "1" } 
                                                transform={ Text_Transforming_and_Translating }/>;

        let X_Tick_Label =  <text fontSize={"13px"} textAnchor={'middle'} 
                                transform={ Text_Transforming_and_Translating } dy=".71em" 
                                y={ Height_of_Grid_Line }> { X_Tick_Value }
                            </text>;

        let X_Tick_Group =  <> 
                            { Line_Indicating_X_Tick_Label }
                            { X_Tick_Label }
                            </>;
        return (
                <g className="x-tick" key={ Key_Attribute_of_X_Tick } transform={ Transforming_and_Translating }>
                    <line y2={ Height_of_Grid_Line - 10} stroke={ "#000000" } strokeWidth={ "1" }/>
                    {index % 2 == 0 ? X_Tick_Group : null}
                </g>
                );
    });

    return (
            //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            <g id="x-tick-container">
            { Rendered_X_Axis } 
            </g>
            );
};