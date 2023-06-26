import Images_Generator from "./images_generator"

export default function Tools_of_Hover_Part(properties: any)
{
    let Images_URL = Images_Generator()

    //Note So far there's only 7 prefix because 1 collection has 7 items
    let Prefix_of_ClassName = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh"]

    let Stockroom_Items_Hover_Element = properties.stockroom_items.map(
                                                    (item: string, index: number) =>
                                                    {
                                                        //Note Want the "alt" to have a "-" to be consistent with syntax because everything in html has a "-" instead of "_" when there's space
                                                        //Note Remeber when indexing "Images_URL" there's a "_"
                                                        let Value_of_Alternate = item.replaceAll('_', '-')
                                                        let Value_of_Text = item.replaceAll('_', ' ')
                                                        let Value_of_ID = `${Value_of_Alternate}-text`

                                                        //Note "charAt(0).toUpperCase()" capitalizes the first letter
                                                        //Note "slice(1)" takes the rest of the word after the first letter
                                                        let Capitalized_Word = Value_of_Text.charAt(0).toUpperCase() + Value_of_Text.slice(1)
                                                        const words = Value_of_Text.split(" ");

                                                        let Spaced_and_Capitalized_Word = words.map((word: string) => { 
                                                            return word[0].toUpperCase() + word.substring(1); 
                                                        }).join(" ")

                                                        let ClassName = `${Prefix_of_ClassName[index]}-stockroom-item`
                                                        
                                                        return (
                                                                <div key={Prefix_of_ClassName[index]} className={ClassName}>
                                                                    <img src={Images_URL[item]} className="stockroom-images" alt={Value_of_Alternate}></img>
                                                                    <span className="stockroom-text" id={Value_of_ID}>{Spaced_and_Capitalized_Word}</span>
                                                                </div>
                                                        );
                                                    })
    return(
            <div className="hover-sidebar">
                <div className="stockroom-header">
                    {Stockroom_Items_Hover_Element}
                </div>
                <div className="stockroom-graphs">
                    <div className="scatter-layer">
                        <span>Scatter</span>
                        <div className="graph-links">
                            <a target="_blank">Basic</a>
                        </div>
                    </div>
                    <div className="bar-layer">
                        <span>Bar</span>
                        <div className="graph-links">
                            <a target="_blank">Volume</a>
                            <a target="_blank">Transactions</a>
                        </div>
                    </div>
                </div>
            </div>
    )
}
