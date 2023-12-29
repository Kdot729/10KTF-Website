import { Axis_Info } from "../../custom_hooks/graph_context";
import { Scale_Band_X_Axis } from "../graph_UI/superclass/x_axis/scale_band_x_axis";
import { Create_Heatmap } from "../graph_UI/bar/create_heatmap";
import { Scale_Linear_Y_Axis } from "../graph_UI/superclass/y_axis/scale_linear_y_axis";
import { Setup_Axis } from "../graph_UI/superclass/setup_axis";
import { Scale_Time_X_Axis } from "../graph_UI/superclass/x_axis/scale_time_x_axis";
import { Create_Stacked_Bars } from "../graph_UI/bar/create_stacked_bars";
import { Create_Scatter } from "../graph_UI/scatter/coordinates/create_scatter";

export function Graph_Component(): JSX.Element
{
    let Axis_Context = Setup_Axis();
    let { Type } = Axis_Context;

    var Axis_Scale;
    var Graph;

    switch(Type)
    {
        case "basic":
            Axis_Scale =  <Scale_Time_X_Axis />;
            break;
        default: 
            Axis_Scale =  <Scale_Band_X_Axis />;
            break;
    };

    switch(Type)
    {
        case "basic":
            Graph = <Create_Scatter />;
            break;
        case "heatmap": 
            Graph = <Create_Heatmap />;
            break;
        default: 
            Graph = <Create_Stacked_Bars />;
            break;
    };

    return  (
            <Axis_Info.Provider value={Axis_Context}>
                { Axis_Scale }
                <Scale_Linear_Y_Axis />
                { Graph }
            </Axis_Info.Provider>
            );
};
