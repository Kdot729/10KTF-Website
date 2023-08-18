import Images_Generator from "./images_generator"
import { useRef, useState } from "react";
import { useDispatch } from 'react-redux';
import { Change_Links } from "../redux/slices/NFT_slices";
import { Selector_for_Current_Hovered_NFT } from "../redux/selector";
import { Create_Hover_Elements } from "./hover_elements";
import { useGrid } from "../data/custom_hook";
export default function NFTs(properties: any): JSX.Element
{
    
    let { NFTs_in_category } = properties;

        let [isToggle, {
            setToggle,
            Display_Grid,
            Hide_Grid
          }] = useGrid(false);
    
    
        let dispatch = useDispatch();
        let Images_URL = Images_Generator();
        let Image_and_Text_for_NFT_Reference = useRef({}) as any
    
        let Hovered_NFT = Selector_for_Current_Hovered_NFT();
        let Current_Hovered_NFT = Change_NFT_for_Href(Hovered_NFT);
        let Hover_Elements = Create_Hover_Elements(Current_Hovered_NFT);
    
        let Current_NFT = NFTs_in_category.map(
            (NFT: string, index: number) =>
            {
                //Note Want the "alt" to have a "-" to be consistent with syntax because everything in html has a "-" instead of "_" when there's space
                //Note Remember when indexing "Images_URL" there's a "_". Not a "-"
                let Value_of_Alternate_Text = NFT.replaceAll('_', '-');
                
                let Value_of_ID = `${Value_of_Alternate_Text}-text`;
    
                let Capitalized_and_Spaced_Word = Capitalize_First_Letter_and_Space_Word(NFT);
    
                //Note Need to increment index because columns start at 1 not 0
                let NFT_Grid_Position = Create_Grid_for_NFT(++index);
    
                //Note If "Image_and_Text_for_NFT_Reference.current[NFT]" is null then assign "current" as null
                //Note "{Image_and_Text_for_NFT_Reference.current[NFT] ??= { current: null }}" can also be written as "Image_and_Text_for_NFT_Reference.current[NFT] ?? (Image_and_Text_for_NFT_Reference.current[NFT] = { current: null })"
                let Reference_of_Div = Image_and_Text_for_NFT_Reference.current[NFT] ??= { current: null }
    
                let Modify_Href_and_Background_Color = () => 
                    {
                        Set_Hover_Text_Background_Color(true);
                        dispatch(Change_Links(NFT)); 
                        Display_Grid();
                    }
                
                let On_Mouse_Leave = () => {
                                            Set_Hover_Text_Background_Color(false)
                                            // Hide_Grid();
                                            }
                let [Hover_Text_Background_Color, Set_Hover_Text_Background_Color] = useState(false)
    
                let Background_Color_for_Span = 
                    {
                        backgroundColor: Hover_Text_Background_Color ? "blue" : "#c9c7c5",
                    };
    
                return (<div className="wtf" ref={Reference_of_Div} key={NFT} style={NFT_Grid_Position} 
                            onMouseEnter={Modify_Href_and_Background_Color} onMouseLeave={ On_Mouse_Leave }>
                            <img src={Images_URL[NFT]} className="stockroom-images" alt={Value_of_Alternate_Text}></img>
                            <span style={Background_Color_for_Span} className="stockroom-text" id={Value_of_ID}>{Capitalized_and_Spaced_Word}</span>
    
                        {/* {isToggle ? Hover_Elements : null} */}
    
                        {/* Comment below when testing */}
                        {/* { Hover_Elements }  */}
                        </div>
                );
            });
    
    
    
            return (<> {Current_NFT}
    
                        </>);
    
}

function Capitalize_First_Letter_and_Space_Word(word: string): string
{
    let Word_is_Spaced = word.replaceAll('_', ' ');
    let Array_of_Word = Word_is_Spaced.split(" ");

    let Capitalized_and_Spaced_Word = Array_of_Word.map((Current_Word: string) => 
                                                        { 
                                                            return Current_Word[0].toUpperCase() + Current_Word.substring(1); 
                                                        })
                                                        .join(" ");

    return Capitalized_and_Spaced_Word

}

function Change_NFT_for_Href(Hovered_NFT: any): string
{
    if (typeof Hovered_NFT !== "string")
    {    
        let Stringify_Redux_State = JSON.stringify(Hovered_NFT)
        let JSONify_Redux_State = JSON.parse(Stringify_Redux_State)

        return JSONify_Redux_State["payload"]
    }
    else
    {
        return Hovered_NFT
    }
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

function NFT_Image_and_Text_in_Horizontal_Bar(NFTs_in_category: string[]): JSX.Element
{


    let [isToggle, {
		setToggle,
		Display_Grid,
		Hide_Grid
	  }] = useGrid(false);


    let dispatch = useDispatch();
    let Images_URL = Images_Generator();
    let Image_and_Text_for_NFT_Reference = useRef({}) as any

    let Hovered_NFT = Selector_for_Current_Hovered_NFT();
    let Current_Hovered_NFT = Change_NFT_for_Href(Hovered_NFT);
    let Hover_Elements = Create_Hover_Elements(Current_Hovered_NFT);

    let Current_NFT = NFTs_in_category.map(
        (NFT: string, index: number) =>
        {
            //Note Want the "alt" to have a "-" to be consistent with syntax because everything in html has a "-" instead of "_" when there's space
            //Note Remember when indexing "Images_URL" there's a "_". Not a "-"
            let Value_of_Alternate_Text = NFT.replaceAll('_', '-');
            
            let Value_of_ID = `${Value_of_Alternate_Text}-text`;

            let Capitalized_and_Spaced_Word = Capitalize_First_Letter_and_Space_Word(NFT);

            //Note Need to increment index because columns start at 1 not 0
            let NFT_Grid_Position = Create_Grid_for_NFT(++index);

            //Note If "Image_and_Text_for_NFT_Reference.current[NFT]" is null then assign "current" as null
            //Note "{Image_and_Text_for_NFT_Reference.current[NFT] ??= { current: null }}" can also be written as "Image_and_Text_for_NFT_Reference.current[NFT] ?? (Image_and_Text_for_NFT_Reference.current[NFT] = { current: null })"
            let Reference_of_Div = Image_and_Text_for_NFT_Reference.current[NFT] ??= { current: null }

            let Modify_Href_and_Background_Color = () => 
                {
                    Set_Hover_Text_Background_Color(true);
                    dispatch(Change_Links(NFT)); 
                    Display_Grid();
                }
            
            let On_Mouse_Leave = () => {
                                        Set_Hover_Text_Background_Color(false)
                                        // Hide_Grid();
                                        }
            let [Hover_Text_Background_Color, Set_Hover_Text_Background_Color] = useState(false)

            let Background_Color_for_Span = 
                {
                    backgroundColor: Hover_Text_Background_Color ? "blue" : "#c9c7c5",
                };

            return (<div className="wtf" ref={Reference_of_Div} key={NFT} style={NFT_Grid_Position} 
                        onMouseEnter={Modify_Href_and_Background_Color} onMouseLeave={ On_Mouse_Leave }>
                        <img src={Images_URL[NFT]} className="stockroom-images" alt={Value_of_Alternate_Text}></img>
                        <span style={Background_Color_for_Span} className="stockroom-text" id={Value_of_ID}>{Capitalized_and_Spaced_Word}</span>

                    {/* {isToggle ? Hover_Elements : null} */}

                    {/* Comment below when testing */}
                    {/* { Hover_Elements }  */}
                    </div>
            );
        });



        return (<> {Current_NFT}

                    </>);
}