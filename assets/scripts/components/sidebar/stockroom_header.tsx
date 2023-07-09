import Images_Generator from "./images_generator"
import { useRef } from "react";
import { useDispatch } from 'react-redux';
import { Change_Links } from "../redux/item_slices";
import { Selector_for_Current_Hovered_Item } from "../redux/selector";
import { Create_Hoverable_Elements } from "./hover_elements";

export default function Stockroom_Header(properties: any): JSX.Element
{
    
    let dispatch = useDispatch();

    let Images_URL = Images_Generator();
    let Image_and_Text_for_Item_Reference = useRef({}) as any

    //Note So far there's only 7 prefix because 1 collection has 7 items
    let Prefix_of_ClassName = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh"];

    let Hovering_Over_Item = properties.items_in_category.map(
                                        (item: string, index: number) =>
                                        {
                                            //Note Want the "alt" to have a "-" to be consistent with syntax because everything in html has a "-" instead of "_" when there's space
                                            //Note Remember when indexing "Images_URL" there's a "_". Not a "-"
                                            let Value_of_Alternate_Text = item.replaceAll('_', '-');
                                            
                                            let Value_of_ID = `${Value_of_Alternate_Text}-text`;

                                            let Capitalized_and_Spaced_Word = Capitalize_First_Letter_and_Space_Word(item);

                                            let ClassName_of_Div = `${Prefix_of_ClassName[index]}-stockroom-item`;

                                            
                                            //Note If "Image_and_Text_for_Item_Reference.current[item]" is null then assign "current" as null
                                            //Note "{Image_and_Text_for_Item_Reference.current[item] ??= { current: null }}" can also be written as "Image_and_Text_for_Item_Reference.current[item] ?? (Image_and_Text_for_Item_Reference.current[item] = { current: null })"
                                            let Reference_of_Div = Image_and_Text_for_Item_Reference.current[item] ??= { current: null }


                                            let Modiyf_Hrefs = () => {

                                                                    dispatch(Change_Links(item)); 
                                                                }

                                            return (
                                                    <div ref={Reference_of_Div} key={item} className={ClassName_of_Div} onMouseEnter={Modiyf_Hrefs}>
                                                        <img src={Images_URL[item]} className="stockroom-images" alt={Value_of_Alternate_Text}></img>
                                                        <span className="stockroom-text" id={Value_of_ID}>{Capitalized_and_Spaced_Word}</span>
                                                    </div>
                                            );
                                        });

    let Hovered_Item = Selector_for_Current_Hovered_Item();
    let Current_Hovered_Item = Change_Item_for_Href(Hovered_Item);
    let Testing_Anchor = Create_Hoverable_Elements(Current_Hovered_Item);


    return(
            <div className="hover-sidebar">
                <div className="stockroom-header">
                    {Hovering_Over_Item}
                </div>
                {/*TODO Create a component just for the links */}
                {Testing_Anchor}
                {/* <div className="stockroom-graphs">
                    <div className="scatter-layer">
                        <span>Scatter</span>
                        <div className="graph-links">
                            <a href={`/graph/scatter/basic/${Current_Hovered_Item}`} target="_blank">Basic</a>
                        </div>
                    </div>
                    <div className="bar-layer">
                        <span>Bar</span>
                        <div className="graph-links">
                            <a href={`/graph/bar/volume/${Current_Hovered_Item}`} target="_blank">Volume</a>
                            <a href={`/graph/bar/transactions/${Current_Hovered_Item}`} target="_blank">Transactions</a>
                        </div>
                    </div>
                    <div className="heatmap-layer">
                        <span>Heatmap</span>
                        <div className="graph-links">
                            <a href={`/graph/heatmap/heatmap/${Current_Hovered_Item}`} target="_blank">Heatmap</a>
                        </div>
                    </div>
                </div> */}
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

function Change_Item_for_Href(Hovered_Item: any): string
{
    if (typeof Hovered_Item !== "string")
    {    
        let Stringify_Redux_State = JSON.stringify(Hovered_Item)
        let JSONify_Redux_State = JSON.parse(Stringify_Redux_State)

        return JSONify_Redux_State["payload"]
    }
    else
    {
        return Hovered_Item
    }
}
