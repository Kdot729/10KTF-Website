import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { useBackground_Color } from "../../../../custom_hooks/hover_effects";
import { Hover_Info, Get_Hover_Context } from "../../../../custom_hooks/hover_info_context";
import { Text_Info_in_Span } from "./text_info_in_span";
import { Scatter_Columns_Names } from "../../../../type_annotations/graph/scatter";
import { Display_Grid_with_Auto_Rows, Specifing_Columns_and_Templates_Columns} from "../../../../type_annotations/tooltip/tooltip";
import { Emtpy_Dictionary } from "../../../sidebar/nft_images/images_generator";
import { CSSProperties } from "react";

export function Div_of_Each_Hover_Info_Text(): JSX.Element[]
{
    let { Dataset_of_Scatter } = Get_Tooltip_Info();

    let Annotating_Data_Row_Type = Object.entries(Dataset_of_Scatter) as [Scatter_Columns_Names, number | string][];

    return Annotating_Data_Row_Type.map(
        ([Column_Name, Value_of_Column]) =>
        {
            let Info_for_Text = { Column_Name, Value_of_Column };
            
            let Component = <Hover_Info.Provider key={ Column_Name } value={ Info_for_Text }>
                                <Creating_Div_of_Each_Hover_Info_Text />
                            </Hover_Info.Provider>
            let Testing = Column_Name == "Seller" || Column_Name == "Buyer" || Column_Name == "Hash" ? Component : null;

            return Testing;
            // return  (
            //         <Hover_Info.Provider key={ Column_Name } value={ Info_for_Text }>
            //             <Creating_Div_of_Each_Hover_Info_Text />
            //         </Hover_Info.Provider>
            //         );
        });
};

export function Creating_Div_of_Each_Hover_Info_Text(): JSX.Element
{
    let Grid_Attributes: Display_Grid_with_Auto_Rows =  {
                                                            display: "grid",
                                                            gridAutoRows: `30px`,
                                                        };

    let { Column_Name } = Get_Hover_Context();

    let [ Background_Color, { Change_Background_Color, Reset_Background_Color } ] = useBackground_Color("#EDF1F6", "#0456A6");

    let Column_Grid_Attributes = Assign_Amounts_of_Columns(Column_Name);


    let Outline: CSSProperties = { border: "2px solid #20036D" };
    let Background_Color_and_Grid_Attributes: CSSProperties = {   ...Background_Color,  
                                                                                                    ...Grid_Attributes, 
                                                                                                    ...Column_Grid_Attributes,
                                                                                                    ...Outline};

    return  (
            <div id="row-of-data" style={ Background_Color_and_Grid_Attributes } 
                onMouseEnter={ Change_Background_Color } onMouseLeave={ Reset_Background_Color }>
                    <Render_Children>
                        <Text_Info_in_Span />
                        {/* <External_Website_Icons /> */}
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
            Column_Grid_Attributes.gridColumn = `1 / span 9`;
            Column_Grid_Attributes.gridTemplateColumns = "100px 290px repeat(7, 30px)";
            break;
        case "Hash":
            Column_Grid_Attributes.gridColumn = `1 / span 3`;
            Column_Grid_Attributes.gridTemplateColumns = "100px 470px 30px";
            break;
        case "Date":
        case "ETH":
            Column_Grid_Attributes.gridColumn = `1 / span 2`;
            Column_Grid_Attributes.gridTemplateColumns = "100px 500px";
            break;
    };

    return Column_Grid_Attributes as Specifing_Columns_and_Templates_Columns;
}