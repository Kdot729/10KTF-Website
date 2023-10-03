import { CSSProperties } from "react"
import { Keccak256 } from "./keccak256/keccak256";
import { Hover_Info } from "../../../../custom_hooks/hover_info_context";
import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Scatter_Columns_Names } from "../../../../type_annotations/graph/scatter";
import { Non_Keccak256 } from "./non_keccak256/non_keccak256";
import { Hash } from "./keccak256/hash";

export function Tooltip_Container()
{
    let CSS_Style: CSSProperties =  {
                                        display: "grid",
                                        gridColumn: "1 / span 1",
                                        gridRow: "1 / span 5",
                                        gridTemplateColumns: "270px",
                                        gridTemplateRows: "repeat(5, 30px)",
                                        backgroundColor: "orange",
                                        overflow: "visible"
                                    };

    let { Dataset_of_Scatter } = Get_Tooltip_Info();

    let Annotating_Data_Row_Type = Object.entries(Dataset_of_Scatter) as [Scatter_Columns_Names, number | string][];

    let Tooltip_Info = Annotating_Data_Row_Type.map(
        ([Column_Name, Value_of_Column]) =>
        {
            let Info_for_Text = { Column_Name, Value_of_Column };
            
            let Keccak256_Component =   <Hover_Info.Provider key={ Column_Name } value={ Info_for_Text }>
                                            <Keccak256 />
                                        </Hover_Info.Provider>
            let Hash_Component = <Hover_Info.Provider key={ Column_Name } value={ Info_for_Text }>
                                    <Hash />
                                </Hover_Info.Provider>

            let Non_Keccak256_Component =   <Hover_Info.Provider key={ Column_Name } value={ Info_for_Text }>
                                                <Non_Keccak256 />
                                            </Hover_Info.Provider>

            let Condition_for_Keccac256 = Column_Name == "Seller" || Column_Name == "Buyer" ? Keccak256_Component : Column_Name == "Hash" ? Hash_Component : Non_Keccak256_Component;
            
            return Condition_for_Keccac256;

        });
    return  (
            <div id="tooltip-container" style={ CSS_Style }>
                { Tooltip_Info }
            </div>
            )
};