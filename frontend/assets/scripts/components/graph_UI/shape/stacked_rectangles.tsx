import { Get_Axis_Context } from "../../../hooks/context/graph_context";
import { Determine_Color_Scale } from "../../../utilities/color_scale";
import { ScaleBand, ScaleLinear } from "d3";
import { useGrid } from "../../../hooks/hover_effects";
import { useFetch_Array_of_Values } from "../../../hooks/fetch";
import { Possible_Ordinal_Domain } from "../../../type_aliases/api/api";
import { Get_Axis_Key_and_Values } from "../../../utilities/axis/axis";
import { Slicing_if_Necessary } from "../../../utilities/data";
import { Skipped_Stacked_Rectangles_Key, Stacked_Rectangles_Coordinates_Data, Stacked_Rectangles_Coordinates_X_Keys, Stacked_Rectangles_Skipped_Keys, Stacked_Rectangles_X_Keys } from "../../../type_aliases/api/stacked_rectangles";

function Array_Includes<Superset_Array extends Subset_Array, Subset_Array>(Array: ReadonlyArray<Superset_Array>, Element_in_Array: Subset_Array): Element_in_Array is Superset_Array 
{
    return Array.includes(Element_in_Array as Superset_Array);
};

export function Stacked_Rectangles(): JSX.Element
{
    let [{Display_Grid, Hide_Grid}] = useGrid(false);
    let [Stacked_Bar_Data] = useFetch_Array_of_Values<Stacked_Rectangles_Coordinates_Data>("Data to Create Coordinates");
    let [Ordinal_Domain] = useFetch_Array_of_Values<Possible_Ordinal_Domain>("Ordinal Domain");
    const [Skip_Key] = useFetch_Array_of_Values<Stacked_Rectangles_Skipped_Keys>("Skip Key");
    let {Key_of_Axis} = Get_Axis_Key_and_Values<Stacked_Rectangles_X_Keys>("X Axis");

    //Important Reversing the array because we want to change the rendering ordering of the bars since svg doesn't have a "z-index"
    //Note This allow us to have the hover effect to the right of the bar
    //Note Monday bar gets rendered first, meaning it gets overlapped by everything
    //Note Sunday bar gets rendered last, meaning it will overlap everything
    let Sliced_Data = Slicing_if_Necessary(Stacked_Bar_Data) as Stacked_Rectangles_Coordinates_Data[];
    let Reversed_Data: Stacked_Rectangles_Coordinates_Data[] = Sliced_Data.reverse()

    let {Graph_Classification, Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right} = Get_Axis_Context<ScaleBand<string>, ScaleLinear<number, number, never>>();
    let Minimum_Y_Tick_Value = Function_of_Y_Axis.domain().slice(-1)[0] || 0;
    
    //Important D3 renders top-down. So's that why we're passing the y tick value that's at the "Minimum_Y_Tick_Value"
    let Starting_Y_Coordinate = Function_of_Y_Axis(Minimum_Y_Tick_Value);

    let Stacked_Rectangles = Reversed_Data.map(
        (Each_Rectangle: Stacked_Rectangles_Coordinates_Data, index: number): JSX.Element =>
        {
            let Current_Y_Coordinate: number = Starting_Y_Coordinate || 0;
            let Color_Scale = Determine_Color_Scale(Graph_Classification, Ordinal_Domain);

            let X_Coordinate: number = Function_of_X_Axis(Each_Rectangle[Key_of_Axis] as string);
            let Shifted_Right_X_Coordinate: number = X_Coordinate + Shift_to_the_Right || 0;
            
            let Actually_Stacking = Object.entries(Each_Rectangle).map(
            (Tuple_Values: [Stacked_Rectangles_Coordinates_X_Keys, number]) =>
            {
                //TODO Look at https://fettblog.eu/typescript-array-includes/
                //TODO Could change the way the api works by nesting a dictioanry called "Keys to use" inside "Data to Create Coordinates", allowing us to avoid having an condition to check if array includes
                if (!Array_Includes(Skipped_Stacked_Rectangles_Key, Tuple_Values[0]))
                {
                    var Key_for_Color_Palette;
                    var Bar_Height: number;
                    switch (Graph_Classification)
                    {
                        case "heatmap":
                            //Note Grabbing the second index because the first index will result in a height of 0
                            let Number_for_Bar_Height: number = Function_of_Y_Axis.domain()[1] || 0;
                            Bar_Height = Function_of_Y_Axis(Number_for_Bar_Height) || 0;
                            Key_for_Color_Palette = Tuple_Values[1]
                            break;
                        default:
                            Bar_Height = Starting_Y_Coordinate - Function_of_Y_Axis(Tuple_Values[1]) || 0;
                            Key_for_Color_Palette = Tuple_Values[0];
                            break;
                    };
                
                    Current_Y_Coordinate -= Bar_Height;
    
                    let Element_Key = `${Tuple_Values[0]}-${Tuple_Values[1]}`;

                    return  (
                                <rect x={Shifted_Right_X_Coordinate} y={Current_Y_Coordinate} key={Element_Key}
                                width={Function_of_X_Axis.bandwidth()} height={Bar_Height} 
                                fill={Color_Scale(Key_for_Color_Palette)}
                                onMouseEnter={ Display_Grid }
                                onMouseLeave={Hide_Grid}>
                            </rect> 
                            )
                }}
                )
            
            return  (
                        <g key={index}>
                            {Actually_Stacking}
                        </g>
                    );
    
        });

    let Class_Name = `${Graph_Classification}-stacked-bars`
    return <g className={Class_Name}>{Stacked_Rectangles}</g>;
};
