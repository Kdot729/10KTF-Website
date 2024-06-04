import { interpolatePuBu, scaleOrdinal, scaleSequential } from "d3";
import { All_Ordinal_Domain } from "../type_aliases/api/api";
import { Non_Abbreviated_Day_of_Week } from "../type_aliases/date";
import { Transaction_Ordinal_Domain } from "../type_aliases/api/stacked_rectangles";

const Sold_Literal = Transaction_Ordinal_Domain[0]
const Monday_Literal = Non_Abbreviated_Day_of_Week[0]

export let Determine_Color_Scale = (Ordinal_Domain: All_Ordinal_Domain | []) =>
{
        const First_Index = Ordinal_Domain[0]

        if (typeof First_Index === 'number') 
        {
            return scaleSequential()
            .interpolator(interpolatePuBu)
            .domain(Ordinal_Domain);
        }
        else if (typeof First_Index === 'string') 
        {   
            const Ordinal_Scale = scaleOrdinal().domain(Ordinal_Domain)
            if (First_Index == Monday_Literal)
            {            
                return Ordinal_Scale.range(["#b30000", "#7c1158", "#4421af", "#1a53ff", "#0d88e6", "#00b7c7", "#5ad45a"])
            }
            else if (First_Index == Sold_Literal)
            {
                return Ordinal_Scale.range(["#F33434","#16F480"])
            }
        }

}
