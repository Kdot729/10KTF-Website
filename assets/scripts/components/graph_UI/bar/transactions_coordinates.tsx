import { useFetch_Array_of_Values } from "../../../custom_hooks/custom_hook";
import { Get_Graph_Context } from "../../../custom_hooks/graph_context";
import { Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { Determine_if_Data_Needs_to_be_Sliced } from "../../../data/data_functions";
import { Plot_Coordinates } from "./plot";
export function Create_Transactions_Stacked_Bar(): JSX.Element
{
    //Note Need to clean up .slice(0, 20)
    let [Stacked_Bar_Data] = useFetch_Array_of_Values("Data to Create Coordinates");
    
    Stacked_Bar_Data = Stacked_Bar_Data.slice(0, 20);
    // Stacked_Bar_Data = Object.fromEntries(Object.entries(Stacked_Bar_Data).slice(0, 20))
    // console.log(Stacked_Bar_Data)
    let { Type, Function_of_X_Axis, Function_of_Y_Axis } = Get_Graph_Context();

    let First_X_Tick = Function_of_X_Axis.domain()[0];
    //Note Minus 50 because of the sidebar
    let Shift_Right = innerWidth - (innerWidth - 50 - Function_of_X_Axis(First_X_Tick));

    let Address_Bars = [];

    let Create_Bars_for_Address = ({Data, Address}): JSX.Element[] => 
    {

        // console.log(Data)
        // //Note The lowest tick value is the last element because the array is descending
        // //Note If value is "falsy" which is when we're still requesting the data then use 0
        let Minimum_Y_Tick_Value = Function_of_Y_Axis.domain().slice(-1)[0] || 0;
    
        //Important D3 renders top-down. So's that why we're passing the y tick value that's at the "Minimum_Y_Tick_Value"
        let Y_Coordinate = Function_of_Y_Axis(Minimum_Y_Tick_Value) || 0;
        let Type_Bars = [];
    
        for (const Type in Data)
        {
            console.log(Type)
            if ((Type != "Total Transactions") && (Type != "Address"))
            {
                // console.log(Type, Data[Type]);
                let X_Coordinate = Function_of_X_Axis(Address) + Shift_Right || 0;

                let Bar_Height = (Function_of_Y_Axis(Minimum_Y_Tick_Value) - Function_of_Y_Axis(Data[Type])) || 0;
                Y_Coordinate -= Bar_Height;
        
                let Data_to_Pass_to_Provider =  {
                                                    Address, 
                                                    Type,
                                                    "Type_Value": Data[Type],
                                                    X_Coordinate,
                                                    Y_Coordinate,
                                                    Width: Function_of_X_Axis.bandwidth(),
                                                    Height: Bar_Height
                                                };
        
                {/*TODO Need to create an interface for Data_to_Pass_to_Provider for bar graph */}
                Type_Bars.push(
                                    <Tooltip_Info.Provider key={Type} value={ Data_to_Pass_to_Provider as any }>
                                        <Plot_Coordinates></Plot_Coordinates>
                                    </Tooltip_Info.Provider>
                                )
            }
            // console.log(`${JSON.stringify(Data[Type], null, 1)}`);
        };
    
        return Type_Bars;
    };

    for (const index in Stacked_Bar_Data)
    {
        // console.log(Stacked_Bar_Data[index]["Address"])
        Address_Bars.push(
                            <g key={index} id={Stacked_Bar_Data[index]["Address"]}>
                                <Create_Bars_for_Address Data={Stacked_Bar_Data[index]} Address={Stacked_Bar_Data[index]["Address"]} />
                            </g>
                            );
    };
    //Important Reversing the arry because we want to change the rendering ordering of the bars because svg doesn't have a "z-index"
    //Note This allow us to have the hover effect to the right of the bar
    //Note Monday bar gets rendered first, meaning it gets overlapped by everything
    //Note Sunday bar gets rendered last, meaning it will overlap everything
    return <g className="transactions-bars">{Address_Bars.reverse()}</g>;
};
