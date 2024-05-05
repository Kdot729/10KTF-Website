type Underscore = "_"
type Space = " "
type Possible_Delimiters = Underscore | Space

type Tools = 'thimble' | 'scissor'| 'tape';
type Collection_1<Delimiter extends string> = 'daypack' | `high${Delimiter}tops`;
type Collection_2<Delimiter extends string> = 'socks' | 'snapback' | `five${Delimiter}panel`| `comfy${Delimiter}hoodie` | `cat_ear${Delimiter}hoodie`;
type Collection_3<Delimiter extends string> = `combat${Delimiter}helmet` | `kevlar${Delimiter}vest` | `pilot${Delimiter}helmet` | `sock${Delimiter}full${Delimiter}of${Delimiter}doorknobs` | `fomo${Delimiter}sword` | 'flamethrower' | `combat${Delimiter}boots`;
type Misc<Delimiter extends string> = `g${Delimiter}tag`;

export type Name_of_NFT_Categories = "Tools" | "Collection 1" | "Collection 2" | "Collection 3" | "Misc";

export type Single_NFT_in_Category<Delimiter extends string> = Tools | Collection_1<Delimiter> | Collection_2<Delimiter> | Collection_3<Delimiter> | Misc<Delimiter>;
export type All_Categories<Delimiter extends string> = Single_NFT_in_Category<Delimiter>[];

export type All_Categories_Underscore_Delimiter = Single_NFT_in_Category<"_">[];
export type Single_NFT_in_Category_Underscore_Delimiter = Single_NFT_in_Category<"_">;
export type Single_NFT_in_Category_Space_Delimiter = Single_NFT_in_Category<" ">;

