import { useRef} from "react";
import { useDispatch } from 'react-redux';
import { Change_Links } from "../redux/slices/NFT_slices";
import { useGrid } from "../data/custom_hook";
import { Display_Graphs_of_NFT } from "./display_graphs_of_nft";
import { Span_of_NFT } from "./isolated_span_of_nft";
import { Get_NFTs_in_Category } from "../data/custom_hook";
import { Isolated_NFT_in_Category } from "../data/custom_hook";
import { Image_of_NFT } from "./isolated_image_of_nft";

export function Isolated_NFT(): JSX.Element[]
{
    let NFTs_in_Category = Get_NFTs_in_Category();
    
    let dispatch = useDispatch();
    let Image_and_Text_for_NFT_Reference = useRef({}) as any;

    return NFTs_in_Category.map(
        (Isolated_NFT: string, index: number) =>
        {
        
            let [isToggle, { setToggle, Display_Grid, Hide_Grid }] = useGrid(false);

            //Note Need to increment index because columns start at 1 not 0
            let NFT_Grid_Position = Create_Grid_for_Isolated_NFT(++index);

            //Delete? Do I even need the Reference_of_Div. What am I using this for?
            //Note If "Image_and_Text_for_NFT_Reference.current[NFT]" is null then assign "current" as null
            //Note "{Image_and_Text_for_NFT_Reference.current[NFT] ??= { current: null }}" can also be written as "Image_and_Text_for_NFT_Reference.current[NFT] ?? (Image_and_Text_for_NFT_Reference.current[NFT] = { current: null })"
            let Reference_of_Div = Image_and_Text_for_NFT_Reference.current[Isolated_NFT] ??= { current: null };

            let Modify_Href_and_Display_Grid = () => 
            {
                dispatch(Change_Links(Isolated_NFT)); 
                Display_Grid();
            }
            
            let ID_of_NFT_Div = `${Isolated_NFT}-nft`

            let Condtion_to_Display_Graphs_of_NFT = isToggle ? <Display_Graphs_of_NFT /> : null;
            
            let Testing = {
                display: "grid",
                gridColumn: `1 / span 1`,
                gridRow: "1",

                //Note Make sure columns add up to 150px. Image is 50px. Text is 100px
                gridTemplateColumns: `50px 100px`,
                gridAutoRows: "50px"
            }
            return  (
                	    //Delete? ID for div doesn't have any CSS affecting it. It's just useful to help identify the element when testing
                        <div id={ ID_of_NFT_Div } ref={ Reference_of_Div } key={ Isolated_NFT } style={ NFT_Grid_Position } 
                            onMouseEnter={ Modify_Href_and_Display_Grid } onMouseLeave={ Hide_Grid }>
                            <Isolated_NFT_in_Category.Provider value={ Isolated_NFT }>
                                <div style={ Testing }>
                                <Image_of_NFT />
                                <Span_of_NFT />
                                </div>
                                <Display_Graphs_of_NFT />
                                {/* { Condtion_to_Display_Graphs_of_NFT }  */}
                            </Isolated_NFT_in_Category.Provider>
                        </div>
                    );
        
            
        });
}

function Create_Grid_for_Isolated_NFT(index: number): Record<string, any>
{
    return  {
                display: "grid",
                gridColumn: `${index} / span 1`,
                gridRow: "1",

                gridTemplateColumns: `150px`,
                gridAutoRows: "50px"
            }

}
