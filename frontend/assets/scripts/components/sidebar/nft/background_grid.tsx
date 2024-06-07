import { Use_Grid_and_Background_Color } from "../../../hooks/hover_effects"

export const Background_Grid = ({Class_Name, ID, Grid_Styles, children, Conditional_Component}): JSX.Element =>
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