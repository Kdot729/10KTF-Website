import { ScaleBand, scaleBand } from "d3";
import { Determine_Width_Accounting_for_Sidebar } from "../helper";
import { useFetch_Array_of_Values } from "../../../data/custom_hook";

export function Generate_Function_of_X_Axis_for_Heatmap(): ScaleBand<string>
{
    //TODO Get rid of the collapse and expand sidebar. It's uselss. Instead have a hover effect that tells you what collection it is.
    let Upper_Bound_Accounting_for_Sidebar_Width = Determine_Width_Accounting_for_Sidebar();
    let [Array_of_Values] = useFetch_Array_of_Values("Month Year");



    //TODO Limit the amount of heatmap mess for testing. Delete later
    // Array_of_Values = Array_of_Values.slice(0, 20);

    //Note Minues 100 becaise the sidebar is 50. And the transforming container is 50
    return scaleBand()
            .domain(Array_of_Values)
            .range([0, Upper_Bound_Accounting_for_Sidebar_Width]);

};


export function Create_X_Axis(): JSX.Element
{
    let X_Axis_Generator = Generate_Function_of_X_Axis_for_Heatmap();
    // console.log(X_Axis_Generator.range())
    let Height_of_Grid_Line = innerHeight - 85;

    let Rendered_X_Axis = 
    X_Axis_Generator
    .domain()
    .map((X_Tick_Value: string, index: number): JSX.Element => 
    {


    let Transforming_and_Translating = `translate(${X_Axis_Generator(X_Tick_Value)}, 0)`;
    let Key_Attribute_of_X_Tick = `${X_Tick_Value}-x-tick`;

    let Text_Transforming_and_Translating = `translate(${X_Axis_Generator.bandwidth() / 2}, 0)`; 

    

    let Text = <text style={ { textAnchor: 'middle' } } transform={ Text_Transforming_and_Translating } dy=".71em" y={ Height_of_Grid_Line }>{ X_Tick_Value }</text>
    return (
            <g className="x-tick" key={ Key_Attribute_of_X_Tick } transform={ Transforming_and_Translating }>
                <line y2={ Height_of_Grid_Line - 10} stroke={ "#000000" } strokeWidth={ "1" }/>
                {index % 2 == 0 ? Text : <></>}
            </g>
            )
    })

    return (
            <g className="x-tick-container">
            { Rendered_X_Axis } 
            </g>
            )
}