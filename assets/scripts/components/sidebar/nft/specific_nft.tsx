import { useRef} from "react";
import { useDispatch } from 'react-redux';
import { Change_Links } from "../../redux/slices/NFT_slices";
import { Get_NFTs_in_Category, Isolated_NFT_in_Category } from "../../data/custom_hook";
import { Image_and_Span_of_NFT } from "./image_and_span_of_nft";
import { useBackground_Color } from "../../data/custom_hook";
import { Display_Graphs_of_NFT } from "../graph/display_graphs_of_nft";
import { useGrid } from "../../data/custom_hook";

export function Specific_NFT(): JSX.Element[]
{
    let NFTs_in_Category = Get_NFTs_in_Category();
    
    let dispatch = useDispatch();
    let Image_and_Text_for_NFT_Reference = useRef({}) as any;

    return NFTs_in_Category.map(
        (Isolated_NFT: string, index: number) =>
        {
        
            let [isToggle, { Display_Grid, Hide_Grid, setToggle }] = useGrid(false);

            //Note Grid columns start 1 so we incremenet by 1. 
            //Note Increment by 1 again to start at the second column because the rotating image is taking the first column
            //Important In total we increment by 2
            let NFT_Grid_Position = Create_Grid_for_Specific_NFT(index + 2);

            //Delete? Do I even need the Reference_of_Div. What am I using this for?
            //Note If "Image_and_Text_for_NFT_Reference.current[NFT]" is null then assign "current" as null
            //Note "{Image_and_Text_for_NFT_Reference.current[NFT] ??= { current: null }}" can also be written as "Image_and_Text_for_NFT_Reference.current[NFT] ?? (Image_and_Text_for_NFT_Reference.current[NFT] = { current: null })"
            let Reference_of_Div = Image_and_Text_for_NFT_Reference.current[Isolated_NFT] ??= { current: null };

            //Delete? This function might be useless now because it was created before React. Now we can load the links
            let Modify_Href = () => 
            {
                dispatch(Change_Links(Isolated_NFT)); 
            }

            let [Hover_Text_Background_Color, { Change_Color, Reset_Color } ] = useBackground_Color("#1E3EB1");
            
            let ID_of_NFT_Div = `${Isolated_NFT}-nft`;
            
            let Display_Grid_and_Change_Background_Color = (): void =>
            {
                Display_Grid();
                Change_Color();
            };

            let Hide_Grid_and_Reset_Background_Color = (): void =>
            {
                Hide_Grid();
                Reset_Color();
            };

            return  (
                	    //Delete? ID for div doesn't have any CSS affecting it. It's just useful to help identify the element when testing
                        <div id={ ID_of_NFT_Div } ref={ Reference_of_Div } key={ Isolated_NFT } style={ {...NFT_Grid_Position, ...Hover_Text_Background_Color} }
                            onMouseEnter={ Display_Grid_and_Change_Background_Color } 
                            onMouseLeave={ Hide_Grid_and_Reset_Background_Color }>
                            <Isolated_NFT_in_Category.Provider value={ Isolated_NFT }>
                                <Image_and_Span_of_NFT />
                                <Display_Graphs_of_NFT />
                                {/* {isToggle ? <Display_Graphs_of_NFT /> : null} */}
                            </Isolated_NFT_in_Category.Provider>
                        </div>
                    );
        
            
        });
};

interface Grid
{
    [key: string]: string;
    display: string;
    gridColumn: string;
    gridRow: string;
    gridTemplateColumns: string;
    gridTemplateRows: string;
    zIndex: string;
};

function Create_Grid_for_Specific_NFT(index: number): Grid
{
    return  {
                display: "grid",
                gridColumn: `${index} / span 1`,
                gridRow: "1 / span 1",
                gridTemplateColumns: `150px`,
                gridTemplateRows: "50px",

                //Note Need z-index of 1 because it needs to go over the graph background color
                zIndex: "1"
            };

};
