import { Get_Axis_Context } from "../../../hooks/context/graph_context";
import { Determine_Color_Scale } from "../../../utilities/color_scale";
import { ScaleBand, ScaleLinear } from "d3";
import { useGrid } from "../../../hooks/hover_effects";
import { useFetch_Array_of_Values } from "../../../hooks/fetch";
import { Possible_Ordinal_Domain } from "../../../type_aliases/api/api";
import { Get_Axis_Key_and_Values } from "../../../utilities/axis/axis";
import { Slicing_if_Necessary } from "../../../utilities/data";
import { Stacked_Rectangles_Coordinates_Data, Stacked_Rectangles_Skipped_Keys, Stacked_Rectangles_X_Keys } from "../../../type_aliases/api/stacked_rectangles";

export function Stacked_Rectangles(): JSX.Element
{
    let [{Display_Grid, Hide_Grid}] = useGrid(false);
    let [Stacked_Bar_Data] = useFetch_Array_of_Values<Stacked_Rectangles_Coordinates_Data>("Data to Create Coordinates");
    let [Ordinal_Domain] = useFetch_Array_of_Values<Possible_Ordinal_Domain>("Ordinal Domain");
    let [Skip_Key] = useFetch_Array_of_Values<Stacked_Rectangles_Skipped_Keys>("Skip Key");
    let {Key_of_Axis} = Get_Axis_Key_and_Values<Stacked_Rectangles_X_Keys>("X Axis");

    //Important Reversing the array because we want to change the rendering ordering of the bars since svg doesn't have a "z-index"
    //Note This allow us to have the hover effect to the right of the bar
    //Note Monday bar gets rendered first, meaning it gets overlapped by everything
    //Note Sunday bar gets rendered last, meaning it will overlap everything
    let Sliced_Data = Slicing_if_Necessary(Stacked_Bar_Data).reverse() as Stacked_Rectangles_Coordinates_Data[];


    let {Graph_Classification, Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right} = Get_Axis_Context<ScaleBand<string>, ScaleLinear<number, number, never>>();
    let Minimum_Y_Tick_Value = Function_of_Y_Axis.domain().slice(-1)[0] || 0;
    
    // let Stacked_Bars: JSX.Element[] = [];

    // let Stacking_Rectangles = ({Each_Rectangle}: {Each_Rectangle: Stacked_Rectangles_Coordinates_Data}): JSX.Element[] => 
    // {
    //     //Important D3 renders top-down. So's that why we're passing the y tick value that's at the "Minimum_Y_Tick_Value"
    //     let Y_Coordinate: number = Function_of_Y_Axis(Minimum_Y_Tick_Value) || 0;
    //     let Individual_Bars: JSX.Element[] = [];
    //     let Dictionary_Key;
    //     let Color_Scale = Determine_Color_Scale(Graph_Classification, Ordinal_Domain);
    //     for (Dictionary_Key in Each_Rectangle)
    //     {
    //         if (!Skip_Key.includes(Dictionary_Key))
    //         {
    //             var Key_for_Color_Palette;
    //             var Bar_Height: number;
    //             let X_Coordinate: number = Function_of_X_Axis(Each_Rectangle[Key_of_Axis] as string) + Shift_to_the_Right || 0;

    //             switch (Graph_Classification)
    //             {
    //                 case "heatmap":
    //                     //Note Grabbing the second index because the first index will result in a height of 0
    //                     let Number_for_Bar_Height: number = Function_of_Y_Axis.domain()[1] || 0;
    //                     Bar_Height = Function_of_Y_Axis(Number_for_Bar_Height) || 0;
    //                     Key_for_Color_Palette = Each_Rectangle[Dictionary_Key];
    //                     break;
    //                 default:
    //                     Bar_Height = (Function_of_Y_Axis(Minimum_Y_Tick_Value) - Function_of_Y_Axis(Each_Rectangle[Dictionary_Key] as number)) || 0;
    //                     Key_for_Color_Palette = Dictionary_Key;
    //                     break;
    //             };

    //             Y_Coordinate -= Bar_Height;

    //             let Unique_Key = `${Dictionary_Key}-${Each_Rectangle[Dictionary_Key]}`;

    //             Individual_Bars.push(
    //                                     <rect x={X_Coordinate} y={Y_Coordinate} key={Unique_Key}
    //                                         width={Function_of_X_Axis.bandwidth()} height={Bar_Height} 
    //                                         fill={Color_Scale(Key_for_Color_Palette)}
    //                                         onMouseEnter={ Display_Grid }
    //                                         onMouseLeave={Hide_Grid}>
    //                                     </rect> 
    //                                 );
    //         };

    //     };
    
    //     return Individual_Bars;
    // };

    // for (const index in Sliced_Data)
    // {
    //     let Used_X_Key = Sliced_Data[index][Key_of_Axis] as Stacked_Rectangles_X_Keys;
    //     Stacked_Bars.push(
    //                         <g key={Used_X_Key} id={Used_X_Key}>
    //                             <Stacking_Rectangles Each_Rectangle={Sliced_Data[index]}/>
    //                         </g>
    //                         );
    // };

    let Stacked_Rectangles = Sliced_Data.map(
        (Each_Rectangle: Stacked_Rectangles_Coordinates_Data, index: number): JSX.Element =>
        {
            let Used_X_Key = Sliced_Data[index][Key_of_Axis] as Stacked_Rectangles_X_Keys;

            //Important D3 renders top-down. So's that why we're passing the y tick value that's at the "Minimum_Y_Tick_Value"
            let Y_Coordinate: number = Function_of_Y_Axis(Minimum_Y_Tick_Value) || 0;
            let Color_Scale = Determine_Color_Scale(Graph_Classification, Ordinal_Domain);


            let Actually_Stacking = Object.entries(Each_Rectangle).map(
            (Dictionary_Key: any) =>
            {

                if (!Skip_Key.includes(Dictionary_Key[0]))
                {
                    console.log(Dictionary_Key[0], Dictionary_Key[1])
                    var Key_for_Color_Palette;
                    var Bar_Height: number;
                    let X_Coordinate: number = Function_of_X_Axis(Dictionary_Key[0] as string) + Shift_to_the_Right || 0;
    
                    switch (Graph_Classification)
                    {
                        case "heatmap":
                            //Note Grabbing the second index because the first index will result in a height of 0
                            let Number_for_Bar_Height: number = Function_of_Y_Axis.domain()[1] || 0;
                            Bar_Height = Function_of_Y_Axis(Number_for_Bar_Height) || 0;
                            Key_for_Color_Palette = Dictionary_Key[1]
                            break;
                        default:
                            Bar_Height = (Function_of_Y_Axis(Minimum_Y_Tick_Value) - Function_of_Y_Axis(Dictionary_Key[1] as number)) || 0;
                            Key_for_Color_Palette = Dictionary_Key[0];
                            break;
                    };
                
                    Y_Coordinate -= Bar_Height;
    
                    let Unique_Key = `${Dictionary_Key[0]}-${Dictionary_Key[1]}`;

                    return  (
                                <rect x={X_Coordinate} y={Y_Coordinate} key={Unique_Key}
                                width={Function_of_X_Axis.bandwidth()} height={Bar_Height} 
                                fill={Color_Scale(Key_for_Color_Palette)}
                                onMouseEnter={ Display_Grid }
                                onMouseLeave={Hide_Grid}>
                            </rect> 
                            )
                }}
                )
            
            return  (
                        <g key={index} id={Used_X_Key}>
                            {Actually_Stacking}
                        </g>
                    );
    
        });

    let Class_Name = `${Graph_Classification}-stacked-bars`
    return <g className={Class_Name}>{Stacked_Rectangles}</g>;
};
