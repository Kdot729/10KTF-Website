import { ScaleLinear } from "d3";
import { ETH_Logo } from "../eth_logo";
import { Graph_Classification_Alias } from "../../../../type_aliases/categories";
import { Translate_Alias } from "../../../../type_aliases/css/css";
import { Undefined_Context, Use_Context } from "../../../../hooks/context/context";
import { Abbreviated_Day_of_Week_Dictionary, Numbered_Day_of_Week } from "../../../../type_aliases/date";
import { Undefined_Context_Alias } from "../../../../type_aliases/context";

export type Scale_Linear_Y_Axis_Alias = {Graph_Classification: Graph_Classification_Alias; Function_of_Y_Axis: ScaleLinear<number, number, never>}

export const Scale_Linear_Y_Axis = (): JSX.Element =>
{
    const {Graph_Classification, Function_of_Y_Axis} = Use_Context<Undefined_Context_Alias, Scale_Linear_Y_Axis_Alias>(Undefined_Context)

    const Render_Y_Axis = 
        Function_of_Y_Axis
        .domain()
        .map((Y_Tick_Value: number): JSX.Element => 
        {
            const Last_Value = Function_of_Y_Axis.domain()[0];
            const Y_Coordinate_to_Translate: number = Function_of_Y_Axis(Y_Tick_Value) || 0;
            const Translate_Group_Element: Translate_Alias = `translate(35, ${Y_Coordinate_to_Translate})`;
            
            return  (
                    <g className="y-tick" key={Y_Tick_Value} transform={Translate_Group_Element}>  
                        {
                            Graph_Classification != "heatmap" ? 
                            <>
                                <ETH_Logo />
                                <text style={{textAnchor: 'end'}} x={-5} dy=".32em">{Y_Tick_Value}</text>
                            </> : 
                            Y_Tick_Value != Last_Value ? 
                                <text style={{textAnchor: 'middle'}} x={-5} y={-55} dy=".32em">{Abbreviated_Day_of_Week_Dictionary[String(Y_Tick_Value) as Numbered_Day_of_Week]}</text> : 
                                null 
                        }
                        <line x1={15} x2={innerWidth} stroke={"black"} strokeWidth={"1"}/>
                    </g>
                    );
        });

    return  (
                //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
                <g id="y-tick-container">
                { Render_Y_Axis }
                </g>
            );
};