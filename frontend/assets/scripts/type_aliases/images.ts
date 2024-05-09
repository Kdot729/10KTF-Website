import { Getting_Value_of_Type_Alias } from "./generic"
import { All_Lowercase_Underscore_NFTs, All_Lowercase_Space_NFTs } from "./nft"
import { Available_NFT_Websites } from "./tooltip/website"

type JPEG_Extension = ".jpeg"
type SVG_Extension = ".svg"
export type File_Extensions = JPEG_Extension | SVG_Extension
type Current_Directory = "./"

type Bundled_Images_Path = `http://127.0.0.1:8000/static/`

type All_Images_Name = All_Lowercase_Underscore_NFTs | Available_NFT_Websites

type Map_Images_Path<Image_Name extends All_Images_Name, 
    Extension extends File_Extensions> = {[Property in Image_Name]: `${Bundled_Images_Path}${Property}${Extension}`} & 
    {[key: string]: `${Bundled_Images_Path}${All_Images_Name}${Extension}`}

export type Dictionary_Index_Signature = {[key: string]: string}

export type NFT_Images = Map_Images_Path<All_Lowercase_Underscore_NFTs, JPEG_Extension>
type Website_SVG = Map_Images_Path<Available_NFT_Websites, SVG_Extension>
export type Images_Dictionary = NFT_Images | Website_SVG

export type NFT_File_Name = `${All_Lowercase_Space_NFTs}${JPEG_Extension}`
type Website_File_Name = `${Available_NFT_Websites}${SVG_Extension}`
export type File_Names = NFT_File_Name | Website_File_Name

export type NFT_Relative_Path = `${Current_Directory}${NFT_File_Name}`
type Website_Relative_Path = `${Current_Directory}${Website_File_Name}`
export type All_Relative_Paths = NFT_Relative_Path | Website_Relative_Path

export type Images_Key = keyof NFT_Images | keyof Website_SVG

type NFT_Images_URL = Getting_Value_of_Type_Alias<NFT_Images>
type Website_SVG_URL = Getting_Value_of_Type_Alias<Website_SVG>
export type URLs = NFT_Images_URL | Website_SVG_URL

export type All_Spaced_Words = All_Lowercase_Space_NFTs | Available_NFT_Websites