import { Axis_Info } from "../../custom_hooks/graph_context";
import { Scale_Band_X_Axis } from "../graph_UI/superclass/x_axis/scale_band_x_axis";
import { Scale_Linear_Y_Axis } from "../graph_UI/superclass/y_axis/scale_linear_y_axis";
import { Setup_Axis } from "../graph_UI/superclass/setup_axis";
import { Scale_Time_X_Axis } from "../graph_UI/superclass/x_axis/scale_time_x_axis";
import { Stacked_Rectangles } from "../graph_UI/bar/stacked_rectangles";
import { Rectangles } from "../graph_UI/scatter/coordinates/rectangles";

export function Graph_Component(): JSX.Element
{
    let Axis_Context = Setup_Axis();
    let { Graph_Classification } = Axis_Context;

    var Axis_Scale: JSX.Element;
    var Graph_Component: JSX.Element;

    switch(Graph_Classification)
    {
        case "basic":
            Axis_Scale = <Scale_Time_X_Axis />;
            Graph_Component = <Rectangles />;
            break;
        default: 
            Axis_Scale = <Scale_Band_X_Axis />;
            Graph_Component = <Stacked_Rectangles />;
            break;
    };

    return  (
            <Axis_Info.Provider value={Axis_Context}>
                { Axis_Scale }
                <Scale_Linear_Y_Axis />
                { Graph_Component }
            </Axis_Info.Provider>
            );
};
