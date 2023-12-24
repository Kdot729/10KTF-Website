import { scaleBand, ScaleBand } from "d3";
import { useFetch_Array_of_Values } from "../../../custom_hooks/custom_hook";
import { Determine_if_Data_Needs_to_be_Sliced } from "../../../data/data_functions";

export function Generate_Y_Axis(): ScaleBand<string>
{

    let Upper_Bound = (innerHeight * 0.1424) - 6.1984;

    let [Y_Axis_Values] = useFetch_Array_of_Values("Y Axis");

    let Key_of_X_Axis = Object.keys(Y_Axis_Values)[0];
    Y_Axis_Values = Determine_if_Data_Needs_to_be_Sliced(Y_Axis_Values[Key_of_X_Axis]);

    return scaleBand()

            //Note Added an array with 0 for when we're still waiting for the data
            .domain(Y_Axis_Values ?? [0])

            //Note Range equation is y = -2.47x + 865.5168 when innerHeight is 960 (zoom level 150%), max range is 123.5056
            //Note Range equation is y = -3.84x + 1344 when innerHeight is 1441 (zoom level 100%), max range is 192
            //Note Range equation is y = -7.91112x + 2779.392 when innerHeight is 2881 (zoom level 50%), max range is 397.056
            //Note The equation will differentiate when the innerHeights changes
            .range([0, Upper_Bound]);
};

export function Create_Y_Axis_for_Heatmap(): JSX.Element
{
    let Y_Axis_Generator = Generate_Y_Axis_for_Heatmap();

    let Rendered_Y_Axis = 
        Y_Axis_Generator
        .domain()
        .map((Y_Tick_Value: string) => 
        {
            let Transforming_and_Translating = `translate(0, ${Y_Axis_Generator(Y_Tick_Value)})`;
            let Key_Attribute_of_Y_Tick = `${Y_Tick_Value}-y-tick`;

            let Text_Transforming_and_Translating = `translate(0, ${Y_Axis_Generator.bandwidth() / 2})`;

            let Line_Indicating_Y_Tick_Label = <line x1={ -5 } x2={ innerWidth } 
                                                transform={ Text_Transforming_and_Translating }
                                                stroke={ "#000000" } strokeWidth={ "1" }/>;

            let Y_Tick_Label = <text style={ { textAnchor: 'end' } } transform={ Text_Transforming_and_Translating } 
                                    x={-5} dy=".32em">{ Y_Tick_Value }</text>;
            
            let Y_Tick_Group =  <> 
                                    { Line_Indicating_Y_Tick_Label }
                                    { Y_Tick_Label }
                                </>;

            return (
                    <g className="y-tick" key={ Key_Attribute_of_Y_Tick } transform={ Transforming_and_Translating }>
                            <line x2={ innerWidth } stroke={ "#000000" } strokeWidth={ "1" }/>
                            { Y_Tick_Group }
                    </g>
                    ); 
        });

    return  (
            //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            <g id="y-tick-container">
            { Rendered_Y_Axis }
            </g>
            );
};