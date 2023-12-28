from ..superclass import Query
import numpy, math

class Transactions(Query):
    
    X_Axis_Key = "Address"
    Y_Axis_Key = "Total Transactions"
    Ordinal_Domain = ["Sold", "Bought"]
    Ordinal_Range = ["#F33434", "#16F480"]

    def __init__(self, NFT): 
        super().__init__(NFT)

    def Retrieve_Query_Statement(self):

        #Note Using variables because we're less likely to mistype the query
        Sold, Sells, Seller = "Sold", "Sells", "Seller"
        Bought, Buys, Buyer = "Bought", "Buys", "Buyer"
        self.Query_Statement = (f"""
                    SELECT COALESCE({Sells}.{Seller}, {Buys}.{Buyer}) as "{self.X_Axis_Key}", 
                    COALESCE({Sells}."{Sold}", 0) as "{Sold}", 
                    COALESCE({Buys}."{Bought}", 0) as "{Bought}",
                    COALESCE({Sells}."{Sold}", 0) +  COALESCE({Buys}."{Bought}", 0) as "{self.Y_Axis_Key}"
                    FROM
                        (SELECT {Seller}, COUNT({Seller})::smallint as "{Sold}" 
                        FROM {self.NFT} GROUP by {Seller}) {Sells} 
                        FULL OUTER JOIN
                        (SELECT {Buyer}, COUNT({Buyer})::smallint as "{Bought}" FROM {self.NFT} GROUP by {Buyer}) {Buys} 
                    ON {Sells}.{Seller} = {Buys}.{Buyer}
                    ;""")
        
    def Format_Data_for_Frontend(self):

        
        self.Frontend_Data = self.Creating_Data_for_Graph() 

    def Calculate_Incrementor(self, Exact_Number_of_Ticks):
        Maximum_ETH = math.ceil(self.Dataframe[self.Y_Axis_Key].max())
        # print(Maximum_ETH)
        return math.ceil(Maximum_ETH / Exact_Number_of_Ticks)
    
    def Create_X_Axis_Values(self):
        return self.Dataframe[self.X_Axis_Key].values.tolist()

    def Format_Data_for_Coordinates(self):
        # print(self.Dataframe.to_dict(orient="records"))
        return self.Dataframe.to_dict(orient="records")

        #! Code below works
        # Address_Index_Dataframe = self.Dataframe.set_index("Address")
        # return Address_Index_Dataframe.to_dict(orient="index")