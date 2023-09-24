import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Hover_Info } from "../../../../custom_hooks/hover_info_context";
import { Scatter_Columns_Names } from "../../../../type_annotations/graph/scatter";
import { Keccak256 } from "./keccak256/keccak256";

export function Div_of_Each_Hover_Info_Text(): JSX.Element[]
{
    let { Dataset_of_Scatter } = Get_Tooltip_Info();

    let Annotating_Data_Row_Type = Object.entries(Dataset_of_Scatter) as [Scatter_Columns_Names, number | string][];

    return Annotating_Data_Row_Type.map(
        ([Column_Name, Value_of_Column]) =>
        {
            let Info_for_Text = { Column_Name, Value_of_Column };
            
            let Component = <Hover_Info.Provider key={ Column_Name } value={ Info_for_Text }>
                                <Keccak256 />
                            </Hover_Info.Provider>
            let Testing = Column_Name == "Seller" || Column_Name == "Buyer" || Column_Name == "Hash" ? Component : null;

            return Testing;

        });
};

