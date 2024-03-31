import { Axis_Info } from "../../hooks/context/graph_context";
import { Scale_Linear_Y_Axis } from "./axis/y_axis/scale_linear_y_axis";
import { Setup_Axis } from "../../utilities/setup_axis";
import { Stacked_Rectangles } from "./shape/stacked_rectangles";
import { Nonstacked_Rectangles } from "./shape/nonstacked_rectangles";
import { Scale_Time_X_Axis, Scale_Band_X_Axis } from "./axis/x_axis/x_scale";

export function Graph(): JSX.Element
{
    let Axis_Context = Setup_Axis();
    let {Graph_Classification} = Axis_Context;

    var Axis_Scale: JSX.Element;
    var Shape: JSX.Element;

    switch(Graph_Classification)
    {
        case "basic":
            Axis_Scale = <Scale_Time_X_Axis />;
            Shape = <Nonstacked_Rectangles />;
            break;
        default: 
            Axis_Scale = <Scale_Band_X_Axis />;
            Shape = <Stacked_Rectangles />;
            break;
    };

    return  (
            <Axis_Info.Provider value={Axis_Context}>
                {Axis_Scale}
                <Scale_Linear_Y_Axis />
                {Shape}
            </Axis_Info.Provider>
            );
};
