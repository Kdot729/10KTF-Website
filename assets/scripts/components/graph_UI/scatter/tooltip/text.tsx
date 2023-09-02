import { CSSProperties } from "react";
import { Link } from "react-router-dom";
import Images_Generator from "../../../sidebar/nft_images/images_generator";
export function Create_Link_for_Text(properties: any) : JSX.Element
{
    let Images_URL = Images_Generator();

    let { Column_Name, Value_of_Column } = properties;
    let Formatted_Text = `${Column_Name}: ${Value_of_Column}`;

    let Info_Style: CSSProperties =     { 
                                            color: "blue",
                                            display: "flex",
                                            alignItems: "center",
                                            marginLeft: "10px",
                                            marginTop: "5px",
                                            textDecoration: 'none',
                                            gridColumn: `1 / span 1`,
                                            gridAutoRows: `1 / span 1`,

                                        };

    let Testing_Image = { 
                            height: "30px", 
                            width: "30px",
                            gridColumn: `2 / span 1`,
                            gridAutoRows: `1 / span 1`,

                        };
    switch (Column_Name)
    {
        case "Seller":
        case "Hash":
        case "Buyer":
            let Base_Etherscan_Url = "https://etherscan.io";
            var Second_Parameter_in_Url;
            if (Column_Name == "Hash")
            {
                Second_Parameter_in_Url = "tx"
            }
            else if ((Column_Name == "Seller") || (Column_Name == "Buyer"))
            {
                Second_Parameter_in_Url = "address"
            }
            let Final_Etherscran_Url = `${Base_Etherscan_Url}/${Second_Parameter_in_Url}/${Value_of_Column}`

            let Render_Image = Images_URL["thimble"];
            //Note target="_blank" rel="noopener noreferrer" means open in a new tab
            return  (<>
                    <Link key={ Formatted_Text } to={ Final_Etherscran_Url } style={ Info_Style} 
                        target="_blank" rel="noopener noreferrer">{ Formatted_Text }</Link>
                        {/*Note Copied Zapper.fi logo svg from their website */}
                        <svg width="30" height="30" viewBox="0 0 500 500" fill="none" id="zapper.fi">
                            <path id="logo_exterior" d="M500 250C500 111.929 388.071 0 250 0C111.929 0 0 111.929 0 250C0 388.071 111.929 500 250 500C388.071 500 500 388.071 500 250Z" fill="#784FFE"></path>
                            <path id="logo_interior" fill-rule="evenodd" clip-rule="evenodd" d="M154.338 187.869L330.605 187L288.404 250.6L388 250.118L345.792 312.652L168.382 313.787L211.25 250.633L112 250.595L154.338 187.869Z" fill="white"></path>
                        </svg>
                    </>
                    );
        case "Date":
        case "ETH":
            return  (
                    <span key={ Formatted_Text } style={ Info_Style }>{ Formatted_Text }</span>
                );
    };
};