import { useFetch_Array_of_Values } from "../../../custom_hooks/custom_hook";
import { Get_Axis_Context } from "../../../custom_hooks/graph_context";
import { Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { Get_Axis_Key_and_Values } from "../superclass/axis";
import { Plot_Stacked_Bars } from "./plot_rectangles";
interface Format_of_Heatmap_Data
{
    [key: string]: number | string;
    "Month Year": string;
    "Weekday Name": string;
    "Weekday Total ETH": number;

};

export function Create_Heatmap(): JSX.Element
{
    //TODO Could create a custom hook for fetch "Data to Create Coordinates", "X Axis", "Ordinal Domain", and "Ordinal Domain"
    //TODO Also slice the data
    //TODO Also call Get_Axis_Context
    //TODO Also grab the Minimum_Y_Tick_Value
    let [Heatmap_Data] = useFetch_Array_of_Values("Data to Create Coordinates");
    let [Ordinal_Domain] = useFetch_Array_of_Values("Ordinal Domain");
    let [Ordinal_Range] = useFetch_Array_of_Values("Ordinal Range");

    let { Key_of_Axis } = Get_Axis_Key_and_Values("X Axis");

    Heatmap_Data = Heatmap_Data.slice(0, 20);
    let Skip_Key = ["Month Year", "Weekday Name", "Numbered Day"]
    let { Type, Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right } = Get_Axis_Context();

    //Note Grabbing the second index because the first index will result in a height of 0
    let Number_for_Bar_Height = Function_of_Y_Axis.domain()[1] || 0;
    let Bar_Height = Function_of_Y_Axis(Number_for_Bar_Height) || 0;

    //Note The lowest tick value is the last element because the array is descending
    //Note If value is "falsy" which is when we're still requesting the data then use 0
    let Minimum_Y_Tick_Value = Function_of_Y_Axis.domain().slice(-1)[0] || 0;

    let Heatmap = [];

    let Bars_in_Stacked_Heatmap = ({Data, X_Axis_Key}): JSX.Element[] => 
    {

        //Important D3 renders top-down. So's that why we're passing the y tick value that's at the "Minimum_Y_Tick_Value"
        let Y_Coordinate = Function_of_Y_Axis(Minimum_Y_Tick_Value) || 0;

        let Individual_Bars = [];
    
        for (const Dictionary_Key in Data)
        {
            //Note Could do the inverse. If the type is included in the array then render the bar
            //Note Heatmap wants to render bars that are 0
            if (!Skip_Key.includes(Dictionary_Key))
            {
                let X_Coordinate = Function_of_X_Axis(X_Axis_Key) + Shift_to_the_Right || 0;

                Y_Coordinate -= Bar_Height;
                let Data_to_Pass_to_Provider =  {
                                                    X_Axis_Key, 
                                                    Dictionary_Key,
                                                    Dictionary_Key_Value: Data[Dictionary_Key],
                                                    X_Coordinate,
                                                    Y_Coordinate,
                                                    Width: Function_of_X_Axis.bandwidth(),
                                                    Height: Bar_Height,
                                                    Ordinal_Domain,
                                                    Ordinal_Range,
                                                    Type
                                                };
        
                {/*TODO Need to create an interface for Data_to_Pass_to_Provider for bar graph */}
                Individual_Bars.push(
                                    <Tooltip_Info.Provider key={Dictionary_Key} value={ Data_to_Pass_to_Provider as any }>
                                        <Plot_Stacked_Bars></Plot_Stacked_Bars>
                                    </Tooltip_Info.Provider>
                                )
            }
            // console.log(`${JSON.stringify(Data[Type], null, 1)}`);
        };
    
        return Individual_Bars;
    };

    for (const index in Heatmap_Data)
    {
        Heatmap.push(
                            <g key={index} id={Heatmap_Data[index][Key_of_Axis]}>
                                <Bars_in_Stacked_Heatmap Data={Heatmap_Data[index]} X_Axis_Key={Heatmap_Data[index][Key_of_Axis]} />
                            </g>
                            );
    };
    //Important Reversing the arry because we want to change the rendering ordering of the bars because svg doesn't have a "z-index"
    //Note This allow us to have the hover effect to the right of the bar
    //Note Monday bar gets rendered first, meaning it gets overlapped by everything
    //Note Sunday bar gets rendered last, meaning it will overlap everything
    return <g className="heatmap">{Heatmap.reverse()}</g>;
};