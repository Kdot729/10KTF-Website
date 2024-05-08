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

//#region Delimiter
type Underscore = "_"
type Space = " "
type Dash = "-"
type NFT_Delimiters = Underscore | Space | Dash
//#endregion

//#region NFT

//#endregion

//#region Generic

//#endregion


//#region Lowercase
                                    
//#endregion
