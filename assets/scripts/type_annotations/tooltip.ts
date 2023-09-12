import { Grid_with_Background_Color_and_Border_Radius_and_No_Template_Columns } from "./sidebar/grid_css";
import { Two_Columns_in_Pixels } from "./sidebar/grid_css";
import { Using_Pixels } from "./css";

export interface CSS_of_Tooltip_Container extends Grid_with_Background_Color_and_Border_Radius_and_No_Template_Columns
{
    "gridTemplateColumns": Two_Columns_in_Pixels;
    "borderRadius": Using_Pixels;
    "backgroundColor": "transparent";
};