import { Use_Grid_and_Background_Color } from "../../../hooks/hover_effects"
import { Single_Column_and_Row_Visible_Grid, Z_Index_Double_Column_and_Single_Row_Visible_Grid } from "../../../type_aliases/css/grid"

export function Background_Grid<JSX_Children extends JSX.Element | JSX.Element[], 
Grid extends Single_Column_and_Row_Visible_Grid | Z_Index_Double_Column_and_Single_Row_Visible_Grid>(
{Class_Name, ID, Grid_Styles, children, Conditional_Component}: 
{
    Class_Name: string, 
    ID: string, 
    Grid_Styles: Grid, 
    children: JSX_Children, 
    Conditional_Component: JSX.Element
}): JSX.Element
{
    const { values: { Boolean_of_Display, Background_Color }, 
    actions: { Display_Grid_and_Change_Background_Color, Hide_Grid_and_Reset_Background_Color } } = Use_Grid_and_Background_Color()
    
    const CSS_Styles = {...Grid_Styles, ...Background_Color} 
    return  (
                <div className={Class_Name} id={ID} 
                    style={CSS_Styles}
                    onMouseEnter={Display_Grid_and_Change_Background_Color} 
                    onMouseLeave={Hide_Grid_and_Reset_Background_Color}>
                    {children}
                    {Boolean_of_Display ? Conditional_Component : null}
                </div>
            )
}