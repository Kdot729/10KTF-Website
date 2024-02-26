from ..superclass import Query
import numpy, math
from datetime import datetime, timedelta, date
class Default_Scatter(Query):

    X_Axis_Key = "Date"
    Y_Axis_Key = "ETH"

    def __init__(self, NFT): 
        super().__init__(NFT)

    def Retrieve_Query_Statement(self):

        self.Query_Statement  = f"""SELECT 
        "{self.Timestamp_PSQL_Column}" as "{self.X_Axis_Key}", 
        "{self.Transaction_Hash_PSQL_Column}" as "Hash", 
        "{self.ETH_PSQL_Column}" as "{self.Y_Axis_Key}", 
        "{self.Sender_Address_Hash_PSQL_Column}" as "Seller", 
        "{self.Receiver_Address_Hash_PSQL_Column}" as "Buyer"
        FROM "{self.Table_Name}"
        WHERE "{self.ETH_PSQL_Column}" != 0 
        AND 
        "Transaction Hash" NOT IN
        (
            SELECT "Subquery"."Transaction Hash" FROM
            (
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Super Clean Cotton Cloth" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Tightly Wound Thread Spool" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "G Tag" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Probably Leather" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Roll of Rubber" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Cute Lil' Thimble" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Stupidly Sharp Scissors" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Long Ass Tape Measure" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Blank Socks" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Blank Snapback" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Blank Five Panel" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Blank Comfy Hoodie" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Blank Cat Ear Hoodie" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Blank Daypack" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Blank High Tops" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Blank Combat Boots" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Blank Kevlar Vest" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Blank Pilot Helmet" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Blank Combat Helmet" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Blank Sock Full of Doorknobs" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Blank FO(a)MO Sword" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Blank Flamethrower" GROUP BY "Transaction Hash" UNION ALL 
                SELECT COUNT("Transaction Hash"), "Transaction Hash" from "Gucci Vault Material" GROUP BY "Transaction Hash"
            ) as "Subquery"
                GROUP BY "Subquery"."Transaction Hash"
                HAVING SUM("Subquery".count) > 1
        )"""

    def Create_X_Axis_Values(self):
        #Note datetime64[D] means Year-Month-Day
        #Note 2021-10-08 is the day tools started trading
        Range_of_Dates = numpy.arange(datetime(2021, 10, 8), date.today(), timedelta(days=1), dtype="datetime64[D]")

        Number_of_Dates = len(Range_of_Dates)
        Amount_of_Values_to_Grab = 9
        Divisible_Length = Amount_of_Values_to_Grab * (Number_of_Dates // Amount_of_Values_to_Grab)

        Slicing = int(Divisible_Length / Amount_of_Values_to_Grab)

        return Range_of_Dates[::Slicing]

    def Calculate_Spread_Between_Axis_Values(self, Exact_Number_of_Ticks):
        Maximum_ETH = math.ceil(self.Dataframe[self.Y_Axis_Key].max())
        return math.ceil(Maximum_ETH / Exact_Number_of_Ticks)

    def Create_Sequential_Values(self):
        Minimum_Value = self.Dataframe[self.Y_Axis_Key].min()
        Maximum_Value = self.Dataframe[self.Y_Axis_Key].max()
        self.Ordinal_Domain = [Minimum_Value, Maximum_Value]

    def Format_Data_for_Frontend(self):
        self.Create_Sequential_Values()
        self.Frontend_Data = self.Creating_Data_for_Graph()
