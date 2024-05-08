import { Getting_Value_of_Type_Alias } from "./generic"

export const Alter_NFT_Literals = <Delimiter_Parameter extends NFT_Delimiters>(Delimiter: Delimiter_Parameter) =>
{
    return  {
                "Tools": [`Thimble`, `Scissor`, `Tape`],
                "Collection-1": [`Daypack`, `High${Delimiter}Tops`],
                "Collection-2": [`Socks`, `Snapback`, `Five${Delimiter}Panel`, `Comfy${Delimiter}Hoodie`, `Cat${Delimiter}Ear${Delimiter}Hoodie`],
                "Collection-3": [`Combat${Delimiter}Helmet`, `Kevlar${Delimiter}Vest`, `Pilot${Delimiter}Helmet`, `Sock${Delimiter}Full${Delimiter}Of${Delimiter}Doorknobs`, `Fomo${Delimiter}Sword`, `Flamethrower`, `Combat${Delimiter}Boots`],
                "Misc": [`G${Delimiter}Tag`]
            } as const
}

//#region typeof
type Underscore_NFTs = ReturnType<typeof Alter_NFT_Literals<Underscore>>
type Space_NFTs = ReturnType<typeof Alter_NFT_Literals<Space>>
type Dash_NFTs = ReturnType<typeof Alter_NFT_Literals<Dash>>
//#endregion

//#region keyof
export type NFT_Categories = keyof Underscore_NFTs

//#endregion

//#region Underscore
type Tool_Underscore_NFTs = Get_Category_NFTs<"Tools">
type Collection_1_Underscore_NFTs = Get_Category_NFTs<"Collection-1">
type Collection_2_Underscore_NFTs = Get_Category_NFTs<"Collection-2">
type Collection_3_Underscore_NFTs = Get_Category_NFTs<"Collection-3">
type Misc_Underscore_NFTs = Get_Category_NFTs<"Misc">

export type Underscore_NFTs_Per_Category = Tool_Underscore_NFTs | Collection_1_Underscore_NFTs | Collection_2_Underscore_NFTs | Collection_3_Underscore_NFTs | Misc_Underscore_NFTs

export type All_Underscore_NFTs = Getting_Value_of_Type_Alias<Underscore_NFTs>[number]
//#endregion

//#region Delimiter
type Underscore = "_"
type Space = " "
type Dash = "-"
type NFT_Delimiters = Underscore | Space | Dash
//#endregion

//#region NFT

//#endregion

//#region Generic
//Note Doesn't matter what we pass into the generic because we only want the dictionary keys
type Get_Category_NFTs<Category extends NFT_Categories> = ReturnType<typeof Alter_NFT_Literals<Underscore>>[Category]

export type Append_Literals<Type_Alias extends All_Lowercase_Underscore_NFTs | Lowercase_NFT_Categories, Appended_String extends string> = `${Type_Alias}${Appended_String}`
//#endregion

//#region Lowercase
export type Lowercase_NFT_Categories = Lowercase<NFT_Categories>
export type All_Lowercase_Underscore_NFTs = Lowercase<All_Underscore_NFTs>       
//#endregion

//#region HTML attributes
export type HTML_Category_ID = Append_Literals<Lowercase_NFT_Categories, "-category">
//#endregion