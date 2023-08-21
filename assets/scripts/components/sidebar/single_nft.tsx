import { useRef} from "react";
import { useDispatch } from 'react-redux';
import { Change_Links } from "../redux/slices/NFT_slices";
import { useGrid } from "../data/custom_hook";
import { Display_Graphs_for_NFT } from "./display_graphs_for_nft";
import { Image_and_Span_of_NFT } from "./image_and_span";
import { Get_NFTs_in_Category } from "../data/custom_hook";

export function Single_NFT(properties: any): JSX.Element
{
    let NFTs_in_Category = Get_NFTs_in_Category();
    
    let dispatch = useDispatch();
    let Image_and_Text_for_NFT_Reference = useRef({}) as any;


    let Current_NFT = NFTs_in_Category.map(
        (NFT: string, index: number) =>
        {
            
        let [isToggle, {
            setToggle,
            Display_Grid,
            Hide_Grid
          }] = useGrid(false);

          let Condtion_to_Display_Graphs_for_NFT = isToggle ? <Display_Graphs_for_NFT /> : null;
            //Note Need to increment index because columns start at 1 not 0
            let NFT_Grid_Position = Create_Grid_for_NFT(++index);

            //Delete? Do I even need the Reference_of_Div. What am I using this for?
            //Note If "Image_and_Text_for_NFT_Reference.current[NFT]" is null then assign "current" as null
            //Note "{Image_and_Text_for_NFT_Reference.current[NFT] ??= { current: null }}" can also be written as "Image_and_Text_for_NFT_Reference.current[NFT] ?? (Image_and_Text_for_NFT_Reference.current[NFT] = { current: null })"
            let Reference_of_Div = Image_and_Text_for_NFT_Reference.current[NFT] ??= { current: null };

            let Modify_Href_and_Display_Grid = () => 
            {
                dispatch(Change_Links(NFT)); 
                Display_Grid();
            }
            
            let Classname_of_NFT_Div = `${NFT}-nft`
            return  (
                        <div className={ Classname_of_NFT_Div } ref={ Reference_of_Div } key={ NFT } style={ NFT_Grid_Position } 
                            onMouseEnter={Modify_Href_and_Display_Grid} onMouseLeave={ Hide_Grid }>
                            < Image_and_Span_of_NFT NFT={ NFT }/>
                            <Display_Graphs_for_NFT />
                            {/* { Condtion_to_Display_Graphs_for_NFT }  */}
                        </div>
                    );
        
            
        });

        return  (
                    <> { Current_NFT }
                    </>
                );
}

function Create_Grid_for_NFT(index: number): Record<string, string>
{
    return  {
                display: "grid",
                gridColumn: `${index} / span 1`,
                gridRow: "1 / span 1",
                gridTemplateColumns: "repeat(3, 50px)",
                gridTemplateRows: "50px"
            }

}
