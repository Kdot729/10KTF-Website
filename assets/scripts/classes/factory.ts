import {Basic_Scatter_X_Axis, Monthly_Volume_Bar_X_Axis} from "../classes/axis/x_axis"
import {Basic_Scatter_Y_Axis, Monthly_Volume_Bar_Y_Axis} from "../classes/axis/y_axis"
export class Basic_Scatter
{
    constructor()
    {
        let ScatterX = new Basic_Scatter_X_Axis();
        ScatterX.Generate_Values_for_X_Axis();
        ScatterX.Generate_X_Axis();
        ScatterX.Render_X_Axis();

        let ScatterY = new Basic_Scatter_Y_Axis();
        ScatterY.Generate_Values_for_Y_Axis();
        ScatterY.Generate_Y_Axis();
        ScatterY.Render_Y_Axis();

    }
}

export class Montly_Volume_Bar
{

    constructor()
    {
        let BarX = new Monthly_Volume_Bar_X_Axis();
        BarX.Generate_Values_for_X_Axis();
        BarX.Generate_X_Axis();
        BarX.Render_X_Axis();

        let BarY = new Monthly_Volume_Bar_Y_Axis();
        BarY.Generate_Values_for_Y_Axis();
        BarY.Generate_Y_Axis();
        BarY.Render_Y_Axis();
    }

}