import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { CSSProperties } from "react";
import { useBackground_Color } from "../../../../custom_hooks/hover_effects";
import { Hover_Info } from "../../../../custom_hooks/hover_info_context";
import { Text_Info_in_Span } from "./text_info_in_span";
import { External_Website_Icons } from "./icon/external_website_icons";
import { Scatter_Columns_Names } from "../../../../type_casting/scatter";

export function Text_in_Tooltip(): JSX.Element[]
{
    let { Data_Row } = Get_Tooltip_Info();

    let All_Text_Labels = [];
    for (let [Column_Name, Value_of_Column] of Object.entries(Data_Row)) 
    {
        All_Text_Labels.push(<Row_of_Data key={ Column_Name } Column_Name={ Column_Name } Value_of_Column={ Value_of_Column }/>);
    };

    return All_Text_Labels;
};

export function Row_of_Data(properties: any): JSX.Element
{
    let Grid_Attributes: CSSProperties =    {
                                                display: "grid",
                                                gridAutoRows: `1 / span 1`,
                                            };

    let { Column_Name, Value_of_Column }: { Column_Name: Scatter_Columns_Names, Value_of_Column: string | number } = properties;
    
    //TODO Need to fix useBackground_Color so it accepts the default color and the color to chnage to
    let [ Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color("green");

    switch (Column_Name)
    {
        case "Seller":
        case "Buyer":
            Grid_Attributes.gridColumn = `1 / span 2`;
            Grid_Attributes.gridTemplateColumns = "390px repeat(7, 30px)";
            break;
        case "Hash":
            Grid_Attributes.gridColumn = `1 / span 4`;
            Grid_Attributes.gridTemplateColumns = "570px 30px";
            break;
        case "Date":
        case "ETH":
            Grid_Attributes.gridColumn = `1 / span 1`;
            Grid_Attributes.gridTemplateColumns = "600px";
            break;
    };

    let Background_Color_and_Grid_Attributes = { ...Background_Color,  ...Grid_Attributes};

    let Info_for_Text = { Column_Name, Value_of_Column };

    return  (
            <div id="row-of-data" style={ Background_Color_and_Grid_Attributes } 
                onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
                    <Hover_Info.Provider value={ Info_for_Text }>
                        <Text_Info_in_Span />
                        <External_Website_Icons />
                    </Hover_Info.Provider>
            </div>
            );
};