import { CSSProperties } from "react"
import { Keccak256 } from "./keccak256/keccak256";
import { Hover_Info } from "../../../../custom_hooks/hover_info_context";
import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Scatter_Columns_Names } from "../../../../type_annotations/graph/scatter";
import { Non_Keccak256 } from "./non_keccak256/non_keccak256";

export function Tooltip_Container()
{
    let CSS_Style: CSSProperties =  {
                                        display: "grid",
                                        gridColumn: "1 / span 1",
                                        gridRow: "1 / span 5",
                                        gridTemplateColumns: "300",
                                        gridTemplateRows: "repeat(5, 30px)",
                                        // gridColumn: "1 / span 4",
                                        // gridRow: "1 / span 4",
                                        // gridTemplateColumns: "repeat(4, 150px)",
                                        // gridTemplateRows: "repeat(4, 30px)",
                                        backgroundColor: "orange"
                                    };

    let { Dataset_of_Scatter } = Get_Tooltip_Info();

    let Annotating_Data_Row_Type = Object.entries(Dataset_of_Scatter) as [Scatter_Columns_Names, number | string][];

    let Testing =  Annotating_Data_Row_Type.map(
        ([Column_Name, Value_of_Column]) =>
        {
            let Info_for_Text = { Column_Name, Value_of_Column };
            
            let Keccak256_Component =   <Hover_Info.Provider key={ Column_Name } value={ Info_for_Text }>
                                            <Keccak256 />
                                        </Hover_Info.Provider>

            let Non_Keccak256_Component =   <Hover_Info.Provider key={ Column_Name } value={ Info_for_Text }>
                                                <Non_Keccak256 />
                                            </Hover_Info.Provider>

            let Testing = Column_Name == "Seller" || Column_Name == "Buyer" || Column_Name == "Hash" ? Keccak256_Component : Non_Keccak256_Component;
            
            return Testing;

        });
    return  (
            <div id="tooltip-container" style={ CSS_Style }>
                { Testing }
            </div>
            )
};