from ..superclass import Query
import math

class Transactions(Query):
    
    X_Axis_Key = "Address"
    Y_Axis_Key = "Total Transactions"
    Ordinal_Domain = ["Sold", "Bought"]
    Skip_Key = [X_Axis_Key, Y_Axis_Key]
    
    def __init__(self, NFT): 
        super().__init__(NFT)

    def Retrieve_Query_Statement(self):

        #Note Using variables because we're less likely to mistype the query
        Sold, Sells = "Sold", "Sells"
        Bought, Buys = "Bought", "Buys"
        self.Query_Statement = (f"""
                    SELECT COALESCE({Sells}."{self.Sender_Address_Hash_PSQL_Column}", 
                        {Buys}."{self.Receiver_Address_Hash_PSQL_Column}") as "{self.X_Axis_Key}", 
                    COALESCE({Sells}."{Sold}", 0) as "{Sold}", 
                    COALESCE({Buys}."{Bought}", 0) as "{Bought}",
                    COALESCE({Sells}."{Sold}", 0) + COALESCE({Buys}."{Bought}", 0) as "{self.Y_Axis_Key}"
                    FROM
                        (SELECT "{self.Sender_Address_Hash_PSQL_Column}", 
                            COUNT("{self.Sender_Address_Hash_PSQL_Column}")::smallint as "{Sold}" 
                            FROM "{self.Table_Name}" 
                                WHERE "{self.ETH_PSQL_Column}" != 0
                                GROUP by "{self.Sender_Address_Hash_PSQL_Column}") {Sells} 
                            FULL OUTER JOIN
                        (SELECT "{self.Receiver_Address_Hash_PSQL_Column}", 
                            COUNT("{self.Receiver_Address_Hash_PSQL_Column}")::smallint as "{Bought}" 
                            FROM "{self.Table_Name}"
                                WHERE "{self.ETH_PSQL_Column}" != 0 
                                GROUP by "{self.Receiver_Address_Hash_PSQL_Column}") {Buys} 
                        ON {Sells}."{self.Sender_Address_Hash_PSQL_Column}" = {Buys}."{self.Receiver_Address_Hash_PSQL_Column}"
                    ;""")

    def Calculate_Spread_Between_Axis_Values(self, Exact_Number_of_Ticks):
        Maximum_ETH = math.ceil(self.Dataframe[self.Y_Axis_Key].max())
        return math.ceil(Maximum_ETH / Exact_Number_of_Ticks)
    
    def Create_X_Axis_Values(self):
        return self.Dataframe[self.X_Axis_Key].values.tolist()

    def Format_Data_for_Frontend(self):
        self.Frontend_Data = self.Creating_Data_for_Graph() 