type Underscore = "_"
type Space = " "
type Dash = "-"
type NFT_Delimiters = Underscore | Space
type NFT_Category_Delimiters = Underscore | Dash

type Tools = 'thimble' | 'scissor'| 'tape';
type Collection_1<Delimiter extends NFT_Delimiters> = 'daypack' | `high${Delimiter}tops`;
type Collection_2<Delimiter extends NFT_Delimiters> = 'socks' | 'snapback' | `five${Delimiter}panel`| `comfy${Delimiter}hoodie` | `cat_ear${Delimiter}hoodie`;
type Collection_3<Delimiter extends NFT_Delimiters> = `combat${Delimiter}helmet` | `kevlar${Delimiter}vest` | `pilot${Delimiter}helmet` | `sock${Delimiter}full${Delimiter}of${Delimiter}doorknobs` | `fomo${Delimiter}sword` | 'flamethrower' | `combat${Delimiter}boots`;
type Misc<Delimiter extends NFT_Delimiters> = `g${Delimiter}tag`;

export type Name_of_NFT_Categories = "Tools" | "Collection 1" | "Collection 2" | "Collection 3" | "Misc";

export type Single_NFT_in_Category<Delimiter extends NFT_Delimiters> = Tools | Collection_1<Delimiter> | Collection_2<Delimiter> | Collection_3<Delimiter> | Misc<Delimiter>;

export type Underscore_NFT = Single_NFT_in_Category<Underscore>;

export type All_Categories_Underscore_Delimiter = Single_NFT_in_Category<Underscore>[];
export type Single_NFT_in_Category_Space_Delimiter = Single_NFT_in_Category<Space>;

type Collection_and_NFTs<Collection extends Name_of_NFT_Categories, NFTs extends Underscore_NFT[]> = Record<Collection, NFTs>

export type NFT_Categories = Collection_and_NFTs<"Tools", Tools[]> & 
                                Collection_and_NFTs<"Collection 1", Collection_1<Underscore>[]> &
                                Collection_and_NFTs<"Collection 2", Collection_2<Underscore>[]> &
                                Collection_and_NFTs<"Collection 3", Collection_3<Underscore>[]> &
                                Collection_and_NFTs<"Misc", Misc<Underscore>[]>

