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

//#region NFTs
type Underscore_NFTs = ReturnType<typeof Alter_NFT_Literals<Underscore>>
type Space_NFTs = ReturnType<typeof Alter_NFT_Literals<Space>>
type Dash_NFTs = ReturnType<typeof Alter_NFT_Literals<Dash>>

export type Underscore_NFTs_Per_Category = Getting_Value_of_Type_Alias<Underscore_NFTs>

export type All_Capitalized_Underscore_NFTs = Getting_Value_of_Type_Alias<Underscore_NFTs>[number]
export type All_Capitalized_Space_NFTs = Getting_Value_of_Type_Alias<Space_NFTs>[number]
export type All_Capitalized_Dash_NFTs = Getting_Value_of_Type_Alias<Dash_NFTs>[number]
//#endregion

//#region keyof
type NFT_Categories = keyof Underscore_NFTs
//#endregion

//#region Delimiter
type Underscore = "_"
type Space = " "
type Dash = "-"
type NFT_Delimiters = Underscore | Space | Dash
//#endregion

//#region Generic
export type HTML_Attribute<Type_Alias extends All_Lowercase_Underscore_NFTs | Lowercase_NFT_Categories, Appended_String extends `-${string}`> = `${Type_Alias}${Appended_String}`
//#endregion

//#region Lowercase
export type Lowercase_NFT_Categories = Lowercase<NFT_Categories>
export type All_Lowercase_Underscore_NFTs = Lowercase<All_Capitalized_Underscore_NFTs>
export type All_Lowercase_Space_NFTs = Lowercase<All_Capitalized_Space_NFTs>
export type All_Lowercase_Dash_NFTs = Lowercase<All_Capitalized_Dash_NFTs>
//#endregion

//#region HTML attributes
export type NFT_Category_ID_Attribute = HTML_Attribute<Lowercase_NFT_Categories, "-category">
export type NFT_Container_ID_Attribute =  HTML_Attribute<All_Lowercase_Underscore_NFTs, "-nft">
export type HTML_NFT_Span_ID = `${All_Lowercase_Dash_NFTs}-text`
export type Navlink_ID_Attribute = HTML_Attribute<All_Lowercase_Underscore_NFTs, "-div">
//#endregion

export type NFT_Groupings = [NFT_Categories, Underscore_NFTs_Per_Category]