import { Scale_Linear_Y_Axis } from "./axis/y_axis/scale_linear_y_axis";
import { Stacked_Rectangles } from "./shape/stacked_rectangles";
import { Nonstacked_Rectangles } from "./shape/nonstacked_rectangles";
import { Scale_Time_X_Axis, Scale_Band_X_Axis } from "./axis/x_axis/x_scale";
import { Undefined_Context } from "../../hooks/context/context";
import { ScaleTime, ScaleBand } from "d3";
import { useParams } from "react-router-dom";
import { Graph_Classification_Parmas } from "../../type_aliases/categories";
import { Generate_Scale_Time_X_Axis, Generate_Scale_Band_X_Axis } from "../../utilities/axis/generate_x_scale";
import { Generate_Scale_Linear_Y_Axis } from "../../utilities/axis/generate_y_axis";
import { Context_Provider } from "../context";

export const Graph = (): JSX.Element =>
{
    const Graph_Classification = useParams<Graph_Classification_Parmas>()["Graph_Classification"];

    var Function_of_X_Axis
    const Function_of_Y_Axis = Generate_Scale_Linear_Y_Axis()

    var Shift_to_the_Right: number
    var X_Axis_Scale: JSX.Element
    var Shape: JSX.Element

    switch (Graph_Classification)
    {
        case "basic":
            Function_of_X_Axis = Generate_Scale_Time_X_Axis() as ScaleTime<number, number, never>
            Shift_to_the_Right = 51

            X_Axis_Scale = <Scale_Time_X_Axis />
            Shape = <Nonstacked_Rectangles />
            break
        default: 
            Function_of_X_Axis = Generate_Scale_Band_X_Axis(Graph_Classification) as ScaleBand<string>
            const First_X_Tick = Function_of_X_Axis.domain()[0]

            //Note Minus 50 because of the sidebar
            Shift_to_the_Right =  innerWidth - (innerWidth - 50 - Function_of_X_Axis(First_X_Tick))

            X_Axis_Scale = <Scale_Band_X_Axis />
            Shape = <Stacked_Rectangles />
            break
    }

    const Context_Data = {Graph_Classification, Shift_to_the_Right, Function_of_X_Axis, Function_of_Y_Axis}
    
    return (
            <Context_Provider Context={Context_Data} Create_Context={Undefined_Context}>
                {X_Axis_Scale}
                <Scale_Linear_Y_Axis />
                {Shape}
            </Context_Provider>
            )
}