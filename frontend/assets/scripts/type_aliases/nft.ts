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

//#region keyof
export type NFT_Categories = keyof ReturnType<typeof Alter_NFT_Literals<Underscore>>

//#endregion

//#region typeof
type Tool_NFTs = Get_Category_NFTs<"Tools">
type Collection_1_NFTs = Get_Category_NFTs<"Collection-1">
type Collection_2_NFTs = Get_Category_NFTs<"Collection-2">
type Collection_3_NFTs = Get_Category_NFTs<"Collection-3">
type Misc_NFTs = Get_Category_NFTs<"Misc">

export type NFTs_Per_Category = Tool_NFTs | Collection_1_NFTs | Collection_2_NFTs | Collection_3_NFTs | Misc_NFTs

type All_NFTs = NFTs_Per_Category[number]
export type Lowercase_All_NFTs = Lowercase<All_NFTs>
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

export type Append_Literals<Type_Alias extends Lowercase_All_NFTs | Lowercase_NFT_Categories, Appended_String extends string> = `${Type_Alias}${Appended_String}`
//#endregion

//#region Lowercase
export type Lowercase_NFT_Categories = Lowercase<NFT_Categories>          
//#endregion

//#region HTML attributes
export type HTML_Category_ID = Append_Literals<Lowercase_NFT_Categories, "-category">
//#endregion