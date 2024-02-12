type Tools = 'thimble' | 'scissor'| 'tape';
type Collection_1<Delimiter> = 'daypack' | 'high<Delimiter>tops';
type Collectioin_2<Delimiter> = 'socks' | 'snapback' | `five<Delimiter>panel`| 'comfy<Delimiter>hoodie' | 'cat_ear<Delimiter>hoodie';
type Collectioin_3<Delimiter> = 'combat<Delimiter>helmet' | 'kevlar<Delimiter>vest' | 'pilot<Delimiter>helmet' | 'sock<Delimiter>full<Delimiter>of<Delimiter>doorknobs' | 'fomo<Delimiter>sword' | 'flamethrower' | 'combat<Delimiter>boots';
type Misc<Delimiter> = 'g<Delimiter>tag';

export type Name_of_NFT_Categories = "Tools" | "Collection 1" | "Collection 2" | "Collection 3" | "Misc";

export type Single_NFT_in_Category<Delimiter> = Tools | Collection_1<Delimiter> | Collectioin_2<Delimiter> | Collectioin_3<Delimiter> | Misc<Delimiter>;
export type All_Categories<Delimiter> = Single_NFT_in_Category<Delimiter>[];

export type All_Categories_Underscore_Delimiter = Single_NFT_in_Category<"_">[];
export type Single_NFT_in_Category_Underscore_Delimiter = Single_NFT_in_Category<"_">;
export type Single_NFT_in_Category_Space_Delimiter = Single_NFT_in_Category<" ">;