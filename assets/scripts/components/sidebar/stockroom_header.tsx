import Images_Generator from "./images_generator"
import { useRef } from "react";
import { useDispatch } from 'react-redux';
import { Change_Links } from "../redux/slices/NFT_slices";
import { Selector_for_Current_Hovered_NFT } from "../redux/selector";
import { Create_Hover_Elements } from "./hover_elements";

export default function Stockroom_Header(properties: any): JSX.Element
{
    
    let dispatch = useDispatch();

    let Images_URL = Images_Generator();
    let Image_and_Text_for_NFT_Reference = useRef({}) as any

   

    let Hovering_Over_NFT = properties.NFTs_in_category.map(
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


                                            let Modiyf_Hrefs = () => {

                                                                    dispatch(Change_Links(NFT)); 
                                                                }

                                            return (
                                                    <div ref={Reference_of_Div} key={NFT} style={NFT_Grid_Position} onMouseEnter={Modiyf_Hrefs}>
                                                        <img src={Images_URL[NFT]} className="stockroom-images" alt={Value_of_Alternate_Text}></img>
                                                        <span className="stockroom-text" id={Value_of_ID}>{Capitalized_and_Spaced_Word}</span>
                                                    </div>
                                            );
                                        });

    let Hovered_NFT = Selector_for_Current_Hovered_NFT();
    let Current_Hovered_NFT = Change_NFT_for_Href(Hovered_NFT);
    let Hover_Elements = Create_Hover_Elements(Current_Hovered_NFT);


    return(
            <div className="hover-sidebar">
                <div className="stockroom-header">
                    {Hovering_Over_NFT}
                </div>
                {Hover_Elements}
            </div>
    )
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
    console.log("index",index)
     //Note So far there's only 7 prefix because 1 collection has 7 NFTs
     let Prefix_of_ClassName = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh"];
    //  let ClassName_of_Div = `${Prefix_of_ClassName[index]}-stockroom-NFT`;

    let style =
{
    display: "grid",
    gridColumn: `${index} / span 1`,
    gridRow: "1 / span 1",
    gridTemplateColumns: "repeat(3, 50px)"
}

return style
}
