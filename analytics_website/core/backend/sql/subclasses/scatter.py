from ..superclass import Query
import pandas as panda
import numpy, xarray, math
from datetime import datetime, timedelta, date
class Default_Scatter(Query):

    ETH_String = "ETH"

    def __init__(self, NFT): 
        super().__init__(NFT)

    def Specific_Query(self):
        self.Hold_Query = (f"""SELECT 
                            date as "Date",
                            hash as "Hash",
                            eth as "ETH",
                            seller as "Seller",
                            buyer as "Buyer"
                            FROM {self.NFT};""")
        
    def Convert_Query_Result_as_Array_of_Dictionaries(self):
        self.Query_Result_as_Array_of_Dictionaries = self.Creating_Data_for_Graph()
    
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

        Maximum_ETH = math.ceil(self.Scatter_Dataframe["ETH"].max())

        #Note Y axis needs to have exactly 8 ticks
        Extend_Y_Axis = (Maximum_ETH // 2)
        Maximum_for_Y_Axis = Maximum_ETH + Extend_Y_Axis + 1
        Y_Axis = numpy.arange(0, Maximum_for_Y_Axis, 1).tolist()

        return Y_Axis

    
    def Creating_Data_for_Graph(self):

        Database_Connection = self.Alchemy_Engine.connect()

        self.Scatter_Dataframe = panda.read_sql(self.Hold_Query, Database_Connection)

        self.Create_X_Axis_Values()
        self.Create_Y_Axis_Values()

        Scatter_Data_to_Create_Graph =   {
                                                    self.X_Axis_Key: {"Date": self.Create_X_Axis_Values()},

                                                    #Note Reversing array because d3 renders top to bottom
                                                    #Note The last element in the array will be at the top of the y axis
                                                    #Note The first element in the array will be at the bottom of the y axis
                                                    self.Y_Axis_Key: {self.ETH_String: self.Create_Y_Axis_Values()[::-1]}
                                                }

        Scatter_Data_to_Create_Graph["Data to Create Coordinates"] = self.Scatter_Dataframe.to_dict(orient="records")

        return Scatter_Data_to_Create_Graph