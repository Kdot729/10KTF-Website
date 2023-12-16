from ..superclass import Query
import pandas as panda
import numpy, xarray, math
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


    def Create_Y_Axis_Values(self):

        Exact_Number_of_Ticks = 8

        Maximum_ETH = math.ceil(self.Dataframe["ETH"].max())

        self.Incrementor =  math.ceil(Maximum_ETH / Exact_Number_of_Ticks)
        self.Max_Y_Value = self.Incrementor * Exact_Number_of_Ticks
        # Y_Axis = numpy.arange(0, Max_Y_Value, Incrementor).tolist()

        # return Y_Axis
    
    def Format_Data_for_Coordinates(self):
        return self.Dataframe.to_dict(orient="records")
