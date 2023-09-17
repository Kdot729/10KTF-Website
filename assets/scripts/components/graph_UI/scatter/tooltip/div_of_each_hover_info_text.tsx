import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { useBackground_Color } from "../../../../custom_hooks/hover_effects";
import { Hover_Info, Get_Hover_Context } from "../../../../custom_hooks/hover_info_context";
import { Text_Info_in_Span } from "./text_info_in_span";
import { External_Website_Icons } from "./icon/external_website_icons";
import { Scatter_Columns_Names } from "../../../../type_annotations/graph/scatter";
import { Display_Grid_with_Auto_Rows, Specifing_Columns_and_Templates_Columns, Background_Color_Auto_Rows_and_Template_Columns } from "../../../../type_annotations/tooltip/tooltip";
import { Emtpy_Dictionary } from "../../../sidebar/nft_images/images_generator";
import { Border_Bottom } from "../../../../type_annotations/override_css/css";
export function Div_of_Each_Hover_Info_Text(): JSX.Element[]
{
    let { Dataset_of_Scatter } = Get_Tooltip_Info();

    let Annotating_Data_Row_Type = Object.entries(Dataset_of_Scatter) as [Scatter_Columns_Names, number | string][];

    return Annotating_Data_Row_Type.map(
        ([Column_Name, Value_of_Column]) =>
        {
            let Info_for_Text = { Column_Name, Value_of_Column };
            
            return  (
                    <Hover_Info.Provider key={ Column_Name } value={ Info_for_Text }>
                        <Creating_Div_of_Each_Hover_Info_Text />
                    </Hover_Info.Provider>
                    );
        });
};

export function Creating_Div_of_Each_Hover_Info_Text(): JSX.Element
{
    let Grid_Attributes: Display_Grid_with_Auto_Rows =  {
                                                            display: "grid",
                                                            gridAutoRows: `1 / span 1`,
                                                        };

    let { Column_Name } = Get_Hover_Context();

    let [ Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color("#EDF1F6", "#0456A6");

    let Column_Grid_Attributes = Assign_Amounts_of_Columns(Column_Name);


    let Bottom_Border: Border_Bottom = { borderBottom: "2px solid #B934FB" };
    let Background_Color_and_Grid_Attributes: Background_Color_Auto_Rows_and_Template_Columns = {   ...Background_Color,  
                                                                                                    ...Grid_Attributes, 
                                                                                                    ...Column_Grid_Attributes,
                                                                                                    ...Bottom_Border};

    return  (
            <div id="row-of-data" style={ Background_Color_and_Grid_Attributes } 
                onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
                    <Render_Children>
                        <Text_Info_in_Span />
                        <External_Website_Icons />
                    </Render_Children>
            </div>
            );
};

function Render_Children(properties: any): JSX.Element
{
    return properties.children
};

function Assign_Amounts_of_Columns(Column_Name: Scatter_Columns_Names): Specifing_Columns_and_Templates_Columns
{
    var Column_Grid_Attributes: Emtpy_Dictionary = {};

    switch (Column_Name)
    {
        case "Seller":
        case "Buyer":
            Column_Grid_Attributes.gridColumn = `1 / span 2`;
            Column_Grid_Attributes.gridTemplateColumns = "390px repeat(7, 30px)";
            break;
        case "Hash":
            Column_Grid_Attributes.gridColumn = `1 / span 4`;
            Column_Grid_Attributes.gridTemplateColumns = "570px 30px";
            break;
        case "Date":
        case "ETH":
            Column_Grid_Attributes.gridColumn = `1 / span 1`;
            Column_Grid_Attributes.gridTemplateColumns = "600px";
            break;
    };

    return Column_Grid_Attributes as Specifing_Columns_and_Templates_Columns;
}