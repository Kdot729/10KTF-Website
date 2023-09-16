type Etherscan = "etherscan";
type Available_NFT_Websites = "opensea" | "nftgo" |  "flip" | "debank" | "zapper"  | "upshot" | Etherscan ;

type Available_URL_of_NFT_Websites_for_Hash = `https://etherscan.io/tx/${string}`;

type Available_URL_of_NFT_Websites_for_Address =    `https://etherscan.io/tokenholdings?a=${string}` | 
                                                    `https://opensea.io/${string}` |
                                                    `https://zapper.xyz/account/${string}?tab=nft` |
                                                    `https://nftgo.io/account/ETH/${string}/NFT` |
                                                    `https://flip.xyz/art/wallets/${string}/collections` |
                                                    `https://app.upshot.xyz/user/${string}` | 
                                                    `https://etherscan.io/tokenholdings?a=${string}` |
                                                    `https://debank.com/profile/${string}/nft`;

type All_Available_URL_of_NFT_Websites = Available_URL_of_NFT_Websites_for_Hash | Available_URL_of_NFT_Websites_for_Address;

type Format_of_Address =    {
                                [key in Available_NFT_Websites]: Available_URL_of_NFT_Websites_for_Address;
                            };

type Format_of_Hash =   {
                            [key in Etherscan]: Available_URL_of_NFT_Websites_for_Hash;
                        };