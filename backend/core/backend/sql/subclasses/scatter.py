from ..superclass import Query
import numpy, math
from datetime import datetime, timedelta, date
class Default_Scatter(Query):

    X_Axis_Key = "Date"
    Y_Axis_Key = "ETH"

    def __init__(self, NFT): 
        super().__init__(NFT)

    def Retrieve_Query_Statement(self):

        #Note count is the defualt column name for COUNT("{self.Transaction_Hash_PSQL_Column}")

        Subquery_Name = "Subquery"
        Filter_SQL = self.Filter_Bundle_Transactions()
        
        self.Query_Statement = f"""
        SELECT 
        "{self.Timestamp_PSQL_Column}" as "{self.X_Axis_Key}", 
        "{self.Transaction_Hash_PSQL_Column}" as "Hash", 
        "{self.ETH_PSQL_Column}" as "{self.Y_Axis_Key}", 
        "{self.Sender_Address_Hash_PSQL_Column}" as "Seller", 
        "{self.Receiver_Address_Hash_PSQL_Column}" as "Buyer"
        FROM "{self.Table_Name}"
        WHERE "{self.ETH_PSQL_Column}" != 0 
        AND 
        "{self.Transaction_Hash_PSQL_Column}" NOT IN
        (
            SELECT "{Subquery_Name}"."{self.Transaction_Hash_PSQL_Column}" FROM
            (
                {Filter_SQL}
            ) as "{Subquery_Name}"
                GROUP BY "{Subquery_Name}"."{self.Transaction_Hash_PSQL_Column}"
                HAVING SUM("{Subquery_Name}".count) > 1
        ); """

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
