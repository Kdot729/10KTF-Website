import Images_Generator from "./images_generator"
import { useRef, useState } from "react";
import { useDispatch } from 'react-redux';
import { Change_Links } from "../redux/slices/NFT_slices";
import { Selector_for_Current_Hovered_NFT } from "../redux/selector";
import { Create_Hover_Elements } from "./hover_elements";
import { useGrid } from "../data/custom_hook";
import { Current_Hovered_NFT_Indicator } from "./current_nft";
import { Image_and_Span_of_NFT } from "./image_and_span";

export default function NFTs(properties: any): JSX.Element
{
    
    let { NFTs_in_category } = properties;

        let [isToggle, {
            setToggle,
            Display_Grid,
            Hide_Grid
          }] = useGrid(false);
    
    
    let dispatch = useDispatch();
    let Image_and_Text_for_NFT_Reference = useRef({}) as any;

    let Current_NFT = NFTs_in_category.map(
        (NFT: string, index: number) =>
        {
            //Note Need to increment index because columns start at 1 not 0
            let NFT_Grid_Position = Create_Grid_for_NFT(++index);

            //Delete? Do I even need the Reference_of_Div. What am I using this for?
            //Note If "Image_and_Text_for_NFT_Reference.current[NFT]" is null then assign "current" as null
            //Note "{Image_and_Text_for_NFT_Reference.current[NFT] ??= { current: null }}" can also be written as "Image_and_Text_for_NFT_Reference.current[NFT] ?? (Image_and_Text_for_NFT_Reference.current[NFT] = { current: null })"
            let Reference_of_Div = Image_and_Text_for_NFT_Reference.current[NFT] ??= { current: null };

            let Modify_Href_and_Background_Color = () => 
                {
                    dispatch(Change_Links(NFT)); 
                    Display_Grid();
                }
            
            return (<div className="nft-and-image-div" ref={Reference_of_Div} key={NFT} style={NFT_Grid_Position} 
                        onMouseEnter={Modify_Href_and_Background_Color}>
                        < Image_and_Span_of_NFT NFT={ NFT }/>
                        
                        {/* {isToggle ? <Current_Hovered_NFT_Indicator /> : null} */}
                    </div>);
        
            // return ( <>{NFT_Div}
            //          {/* {isToggle ? <Current_Hovered_NFT_Indicator /> : null} */}

            //         {/* Comment below when testing */}
            //         {/* <Current_Hovered_NFT_Indicator />  */}
            //         </>)
            
        });



        return (<> {Current_NFT}
                    <Current_Hovered_NFT_Indicator /> 
                    </>);
    
}

function Create_Grid_for_NFT(index: number)
{
    return {
        //TODO Revert back to grid
                display: "grid",
                gridColumn: `${index} / span 1`,
                gridRow: "1 / span 1",
                gridTemplateColumns: "repeat(3, 50px)"
            }

}
