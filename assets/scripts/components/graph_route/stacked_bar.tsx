import { Scale_Linear_Y_Axis } from "../graph_UI/superclass/y_axis/scale_linear_y_axis";
import { Axis_Info } from "../../custom_hooks/graph_context";
import { Create_Stacked_Bars } from "../graph_UI/bar/create_stacked_bars";
import { Setup_Axis } from "../graph_UI/superclass/setup_axis";
import { Scale_Band_X_Axis } from "../graph_UI/superclass/x_axis/scale_band_x_axis";

export function Stacked_Bar(): JSX.Element
{
    let Axis_Context = Setup_Axis();

    return  (
            <Axis_Info.Provider value={Axis_Context}>
                <Scale_Band_X_Axis />
                <Scale_Linear_Y_Axis />
                <Create_Stacked_Bars />
            </Axis_Info.Provider>
            );
};