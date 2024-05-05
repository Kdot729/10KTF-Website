type Underscore = "_"
type Space = " "
type Dash = "-"
type NFT_Delimiters = Underscore | Space
type NFT_Category_Delimiters = Space | Dash

type Tools = 'Thimble' | 'Scissor'| 'Tape';
type Collection_1<Delimiter extends NFT_Delimiters> = 'Daypack' | `High${Delimiter}Tops`;
type Collection_2<Delimiter extends NFT_Delimiters> = 'Socks' | 'Snapback' | `Five${Delimiter}panel`| `Comfy${Delimiter}Hoodie` | `Cat${Delimiter}Ear${Delimiter}Hoodie`;
type Collection_3<Delimiter extends NFT_Delimiters> = `Combat${Delimiter}Helmet` | `Kevlar${Delimiter}Vest` | `Pilot${Delimiter}Helmet` | `Sock${Delimiter}Full${Delimiter}Of${Delimiter}Doorknobs` | `Fomo${Delimiter}Sword` | 'Flamethrower' | `Combat${Delimiter}Boots`;
type Misc<Delimiter extends NFT_Delimiters> = `G${Delimiter}Tag`;

export type Name_of_NFT_Categories<Delimiter extends NFT_Category_Delimiters> = "Tools" | `Collection${Delimiter}1` | 
                                                                                `Collection${Delimiter}2` | 
                                                                                `Collection${Delimiter}3` | 
                                                                                "Misc";

export type Single_NFT_in_Category<Delimiter extends NFT_Delimiters> = Tools | Collection_1<Delimiter> | Collection_2<Delimiter> | Collection_3<Delimiter> | Misc<Delimiter>;

export type Underscore_NFT = Lowercase<Single_NFT_in_Category<Underscore>>;

export type All_Categories_Underscore_Delimiter = Lowercase<Single_NFT_in_Category<Underscore>>[];
export type Single_NFT_in_Category_Space_Delimiter = Single_NFT_in_Category<Space>;
export type Space_NFT_Categories = Name_of_NFT_Categories<Space>
export type Dash_NFT_Categories = Name_of_NFT_Categories<Dash>

type Collection_and_NFTs<Collection extends Space_NFT_Categories, NFTs extends Underscore_NFT[]> = Record<Collection, NFTs>

export type NFT_Categories = Collection_and_NFTs<"Tools", Lowercase<Tools>[]> & 
                                Collection_and_NFTs<"Collection 1", Lowercase<Collection_1<Underscore>>[]> &
                                Collection_and_NFTs<"Collection 2", Lowercase<Collection_2<Underscore>>[]> &
                                Collection_and_NFTs<"Collection 3", Lowercase<Collection_3<Underscore>>[]> &
                                Collection_and_NFTs<"Misc", Lowercase<Misc<Underscore>>[]>

export type Category_ID_Alias = `${Lowercase<Dash_NFT_Categories>}-category`