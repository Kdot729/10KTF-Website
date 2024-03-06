import { ScaleLinear } from "d3";
import { Get_Axis_Context } from "../../../../custom_hooks/graph_context";
import { ETH_Logo } from "../../scatter/tooltip/icons_for_text/eth_icon";
import { Graph_Classification_Alias, Translate_Alias } from "../../../../type_aliases/graph/categories";
import { Abbreviated_Day_of_Week_Alias } from "../../../../type_aliases/date";

type Scale_Linear_Y_Axis_Alias = {Graph_Classification: Graph_Classification_Alias; Function_of_Y_Axis: ScaleLinear<number, number, never>;};

export let Scale_Linear_Y_Axis = (): JSX.Element =>
{
    let {Graph_Classification, Function_of_Y_Axis}: Scale_Linear_Y_Axis_Alias = Get_Axis_Context();

    let Render_Y_Axis = 
        Function_of_Y_Axis
        .domain()
        .map((Y_Tick_Value: number): JSX.Element => 
        {
            let Y_Coordinate_to_Translate: number = Function_of_Y_Axis(Y_Tick_Value) || 0;
            let Translate_Group_Element: Translate_Alias = `translate(35, ${Y_Coordinate_to_Translate})`;
            
            return  (
                    <g className="y-tick" key={Y_Tick_Value} transform={Translate_Group_Element}>  
                        <Scale_Linear_Text Graph_Classification={Graph_Classification} Function_of_Y_Axis={Function_of_Y_Axis} Y_Tick_Value={Y_Tick_Value} />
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


interface Linear_Text
{
    Graph_Classification: Graph_Classification_Alias;
    Function_of_Y_Axis: ScaleLinear<number, number, never>;
    Y_Tick_Value: number;
}

let Scale_Linear_Text = ({Graph_Classification, Function_of_Y_Axis, Y_Tick_Value}: Linear_Text): JSX.Element =>
{
    switch (Graph_Classification)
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
type Y_Tick_Alias = Pick<Linear_Text, "Y_Tick_Value">;

let Name_of_Day_of_Week = ({Y_Tick_Value}: Y_Tick_Alias): JSX.Element =>
{
    let Names_of_Day_of_Week: Abbreviated_Day_of_Week_Alias = {1: "Mon", 2: "Tues", 3: "Wed", 4: "Thurs", 5: "Fri", 6: "Sat", 7: "Sun"};
    return <text style={{textAnchor: 'middle'}} x={-5} y={-55} dy=".32em">{Names_of_Day_of_Week[Y_Tick_Value]}</text>;
};