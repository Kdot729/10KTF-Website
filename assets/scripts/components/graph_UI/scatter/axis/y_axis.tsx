import { Generate_Function_of_Y_Axis } from "../../superclass/y_axis/generate_y_axis";
import { ETH_Logo } from "../tooltip/icons_for_text/eth_icon";

export function Create_Y_Axis(): JSX.Element
{
    let Function_of_Y_Axis = Generate_Function_of_Y_Axis();

    let Render_Y_Axis = 
        Function_of_Y_Axis
        .domain()
        .map(Y_Tick_Value => 
        {
            let Y_Coordinate_to_Translate = Function_of_Y_Axis(Y_Tick_Value) || 0;
            let Translate_Group_Element = `translate(35, ${Y_Coordinate_to_Translate})`;

            return  (
                <g className="y-tick" key={Y_Tick_Value} 
                        transform={Translate_Group_Element}>  
                    <line x1={15} x2={innerWidth} stroke={"#4A4A4A"} strokeWidth={"1"}/>
                    <ETH_Logo X_Coordinate_to_Translate={-10} Y_Coordinate_to_Translate={-13} />
                    <text style={{textAnchor: 'end'}} 
                        x={-5} dy=".32em">{Y_Tick_Value}</text>
                </g>
                );
        });

    return(
            //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            <g id="y-tick-container">
            { Render_Y_Axis }
            </g>
            );
};

function Function_of_Y_Axis(Y_Tick_Value: number) {
    throw new Error("Function not implemented.");
}
