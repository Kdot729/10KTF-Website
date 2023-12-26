import { Get_Axis_Context } from "../../../../custom_hooks/graph_context";
import { ETH_Logo } from "../../scatter/tooltip/icons_for_text/eth_icon";

export let Scale_Linear_Y_Axis = (): JSX.Element =>
{
    let { Type, Function_of_Y_Axis } = Get_Axis_Context();

    let Render_Y_Axis = 
        Function_of_Y_Axis
        .domain()
        .map((Y_Tick_Value: number): JSX.Element => 
        {
            let Y_Coordinate_to_Translate = Function_of_Y_Axis(Y_Tick_Value) || 0;
            let Translate_Group_Element = `translate(35, ${Y_Coordinate_to_Translate})`;
            
            return  (
                    <g className="y-tick" key={Y_Tick_Value} 
                            transform={Translate_Group_Element}>  
                        <line x1={15} x2={innerWidth} stroke={"#4A4A4A"} strokeWidth={"1"}/>
                        <Scale_Linear_Text Type={Type} Function_of_Y_Axis={Function_of_Y_Axis} Y_Tick_Value={Y_Tick_Value} />
                        {/* <ETH_Logo X_Coordinate_to_Translate={-10} Y_Coordinate_to_Translate={-13} />
                        <text style={{textAnchor: 'end'}} 
                            x={-5} dy=".32em">{Y_Tick_Value}</text> */}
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


let Scale_Linear_Text = ({Type, Function_of_Y_Axis, Y_Tick_Value}): JSX.Element =>
{
    switch (Type)
    {
        case "heatmap":
            let Last_Value = Function_of_Y_Axis.domain()[0];
            return Y_Tick_Value  != Last_Value ? <Name_of_Day_of_Week Y_Tick_Value={Y_Tick_Value} /> : null;
        default:
            return  (
                    <>
                        <ETH_Logo X_Coordinate_to_Translate={-10} Y_Coordinate_to_Translate={-13} />
                                    <text style={{textAnchor: 'end'}} 
                                        x={-5} dy=".32em">{Y_Tick_Value}</text>
                    </>
                    );
    };
};

interface Deconstruct_Y_Tick
{
    Y_Tick_Value: number;
};

let Name_of_Day_of_Week = ({Y_Tick_Value}: Deconstruct_Y_Tick): JSX.Element =>
{
    let Names_of_Weekday = {1: "Mon", 2: "Tues", 3: "Wed", 4: "Thurs", 5: "Fri", 6: "Sat", 7: "Sun"};
    return <text style={{textAnchor: 'middle'}} x={-5} y={-55} dy=".32em">{Names_of_Weekday[Y_Tick_Value]}</text>;
};