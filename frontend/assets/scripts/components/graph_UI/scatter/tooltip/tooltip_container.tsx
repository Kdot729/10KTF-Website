import { CSSProperties } from "react"
import { Hover_Info } from "../../../../custom_hooks/hover_info_context";
import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Scatter_Columns_Names } from "../../../../type_annotations/graph/scatter";
import { Text_Container } from "./text/text_container";

export function Scatter_Tooltip_Container()
{

    let { Dataset_of_Scatter } = Get_Tooltip_Info();

    //Note Falsey statement,while we're awaiting data
    let Annotating_Data_Row_Type = Object.entries(Dataset_of_Scatter || [0]) as [Scatter_Columns_Names, number | string][];

    let Tooltip_Info = Annotating_Data_Row_Type.map(
        ([Column_Name, Value_of_Column]) =>
        {
            let Info_for_Text = { Column_Name, Value_of_Column };
                
            return  ( 
                    <Hover_Info.Provider key={ Column_Name } value={ Info_for_Text }>
                        <Text_Container />
                    </Hover_Info.Provider>
                    );
        });

    return  (
            <div id="tooltip-container" className="tooltip">
                { Tooltip_Info }
            </div>
            )
};