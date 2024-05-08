export const Alter_NFT_Literals = <Delimiter_Parameter extends NFT_Delimiters>(Delimiter: Delimiter_Parameter, Append: string) =>
{
    return  {
                "Tools": [`Thimble${Append}`, `Scissor${Append}`, `Tape${Append}`],
                "Collection-1": [`Daypack${Append}`, `High${Delimiter}Tops${Append}`],
                "Collection-2": [`Socks${Append}`, `Snapback${Append}`, `Five${Delimiter}Panel${Append}`, `Comfy${Delimiter}Hoodie${Append}`, `Cat${Delimiter}Ear${Delimiter}Hoodie${Append}`],
                "Collection-3": [`Combat${Delimiter}Helmet${Append}`, `Kevlar${Delimiter}Vest${Append}`, `Pilot${Delimiter}Helmet${Append}`, `Sock${Delimiter}Full${Delimiter}Of${Delimiter}Doorknobs${Append}`, `Fomo${Delimiter}Sword${Append}`, `Flamethrower${Append}`, `Combat${Delimiter}Boots${Append}`],
                "Misc": [`G${Delimiter}Tag${Append}`]
            } as const
}

//#region Delimiter
type Underscore = "_"
type Space = " "
type Dash = "-"
type NFT_Delimiters = Underscore | Space | Dash
type NFT_Category_Delimiters = Space | Dash
//#endregion

// //#region NFT
// type Tools = 'Thimble' | 'Scissor'| 'Tape';
// type Collection_1<Delimiter extends NFT_Delimiters> = 'Daypack' | `High${Delimiter}Tops`;
// type Collection_2<Delimiter extends NFT_Delimiters> = 'Socks' | 'Snapback' | `Five${Delimiter}panel`| `Comfy${Delimiter}Hoodie` | `Cat${Delimiter}Ear${Delimiter}Hoodie`;
// type Collection_3<Delimiter extends NFT_Delimiters> = `Combat${Delimiter}Helmet` | `Kevlar${Delimiter}Vest` | `Pilot${Delimiter}Helmet` | `Sock${Delimiter}Full${Delimiter}Of${Delimiter}Doorknobs` | `Fomo${Delimiter}Sword` | 'Flamethrower' | `Combat${Delimiter}Boots`;
// type Misc<Delimiter extends NFT_Delimiters> = `G${Delimiter}Tag`;
// //#endregion

// //#region Generic
// type Capitalized_Individual_NFT<Delimiter extends NFT_Delimiters> = Tools | Collection_1<Delimiter> | Collection_2<Delimiter> | Collection_3<Delimiter> | Misc<Delimiter>;

// type Collection_and_NFTs<Collection extends Space_NFT_Categories, NFTs extends Underscore_Lowercase_NFT[]> = Record<Collection, NFTs>

// export type Name_of_NFT_Categories<Delimiter extends NFT_Category_Delimiters> = "Tools" | `Collection${Delimiter}1` | 
//                                                                                 `Collection${Delimiter}2` | 
//                                                                                 `Collection${Delimiter}3` | 
//                                                                                 "Misc"; 

// export type Append_Literals<Type_Alias extends string, Appended_String extends string> = `${Type_Alias}-${Appended_String}`
// //#endregion


// //#region Lowercase
// export type Underscore_Lowercase_NFT = Lowercase<Capitalized_Individual_NFT<Underscore>>;

// type Lowercase_Tools = Lowercase<Tools>[]
// type Underscore_Lowercase_Collection_1 = Lowercase<Collection_1<Underscore>>[]
// type Underscore_Lowercase_Collection_2 = Lowercase<Collection_2<Underscore>>[]
// type Underscore_Lowercase_Collection_3 = Lowercase<Collection_3<Underscore>>[]
// type Underscore_Lowercase_Misc = Lowercase<Misc<Underscore>>[]

// export type Lowercase_NFTs_in_Category = Lowercase_Tools | Underscore_Lowercase_Collection_1 |
//                                             Underscore_Lowercase_Collection_2 | Underscore_Lowercase_Collection_3 |
//                                             Underscore_Lowercase_Misc;

// export type Dash_Lowercase_NFT_Categories = Lowercase<Dash_NFT_Categories>                                      
// //#endregion

// export type Space_Capitalized_Individual_NFT = Capitalized_Individual_NFT<Space>;
// type Lowercase_Dash_NFT = Lowercase<Capitalized_Individual_NFT<"-">>
// export type Space_NFT_Categories = Name_of_NFT_Categories<Space>
// export type Dash_NFT_Categories = Name_of_NFT_Categories<Dash>

// export type NFT_Categories = Collection_and_NFTs<"Tools", Lowercase_Tools> & 
//                                 Collection_and_NFTs<"Collection 1", Underscore_Lowercase_Collection_1> &
//                                 Collection_and_NFTs<"Collection 2", Underscore_Lowercase_Collection_2> &
//                                 Collection_and_NFTs<"Collection 3", Underscore_Lowercase_Collection_3> &
//                                 Collection_and_NFTs<"Misc", Underscore_Lowercase_Misc>

// export type Category_ID_Alias = Append_Literals<Dash_Lowercase_NFT_Categories, "category">

// export type Value_ID_Alias = Append_Literals<Lowercase_Dash_NFT, "text">