from ..superclass import Query
import numpy, math
from datetime import datetime, timedelta, date
class Default_Scatter(Query):

    X_Axis_Key = "Date"
    Y_Axis_Key = "ETH"

    def __init__(self, NFT): 
        super().__init__(NFT)

    def Retrieve_Query_Statement(self):
        self.Query_Statement = (f"""SELECT 
                            date as "Date",
                            hash as "Hash",
                            eth as "ETH",
                            seller as "Seller",
                            buyer as "Buyer"
                            FROM {self.NFT};""")
        
    def Format_Data_for_Frontend(self):
        self.Create_Sequential_Values()
        self.Frontend_Data = self.Creating_Data_for_Graph()

    
    def Create_X_Axis_Values(self):

        #Note datetime64[D] means Year-Month-Day
        #Note 2021-10-08 is the day tools started trading
        Range_of_Dates = numpy.arange(datetime(2021, 10, 8), date.today(), timedelta(days=1), dtype="datetime64[D]")

        Number_of_Dates = len(Range_of_Dates)
        #TODO Amount need to change the value of "Amount_of_Values_to_Grab"
        Amount_of_Values_to_Grab = 9
        Divisible_Length = Amount_of_Values_to_Grab * (Number_of_Dates // Amount_of_Values_to_Grab)

        Slicing = int(Divisible_Length / Amount_of_Values_to_Grab)

        return Range_of_Dates[::Slicing]


    def Calculate_Incrementor(self, Exact_Number_of_Ticks):
        Maximum_ETH = math.ceil(self.Dataframe[self.Y_Axis_Key].max())
        return math.ceil(Maximum_ETH / Exact_Number_of_Ticks)

    def Format_Data_for_Coordinates(self):
        return self.Dataframe.to_dict(orient="records")
    
    def Create_Sequential_Values(self):
        Minimum_Value = self.Dataframe[self.Y_Axis_Key].min()
        Maximum_Value = self.Dataframe[self.Y_Axis_Key].max()
        self.Ordinal_Domain = [Minimum_Value, Maximum_Value]