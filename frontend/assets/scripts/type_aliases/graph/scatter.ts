type Scatter_Date = `${number}-${number}-${number}T${number}-${number}-${number}`;
export interface Data_Format_of_Basic_Scatter
{   
    "Date": Scatter_Date;
    "Hash": string;
    "ETH": number;
    "Seller": string;
    "Buyer": string;
};

export type Scatter_Columns_Names = keyof Data_Format_of_Basic_Scatter