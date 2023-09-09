type Tools = 'thimble' | 'scissor'| 'tape';
type Collection_1 = 'daypack' | 'high_tops';
type Collectioin_2 = 'socks' | 'snapback' | 'five_panel' | 'comfy_hoodie' | 'cat_ear_hoodie';
type Collectioin_3 = 'combat_helmet' | 'kevlar_vest' | 'pilot_helmet' | 'sock_full_of_doorknobs' | 'fomo_sword' | 'flamethrower' | 'combat_boots';
type Misc = 'g_tag';

export type Name_of_NFT_Categories = "Tools" | "Collection 1" | "Collection 2" | "Collection 3" | "Misc"

export type All_Categories = Tools[] | Collection_1[] | Collectioin_2[] | Collectioin_3[] | Misc[];
export type Single_NFT_in_Category = Tools | Collection_1 | Collectioin_2 | Collectioin_3 | Misc;