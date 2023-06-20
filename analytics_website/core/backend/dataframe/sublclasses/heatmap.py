import datetime
import pandas as panda
from ..superclass import Dataframe as Dataframe1
import numpy as numpy
class Heatmap(Dataframe1):

        def __init__(self, Dataframe_for_Graph): 
                super().__init__(Dataframe_for_Graph)


        def Modify_Dataframe(self):

                
                self.Truncate_Date_to_Year_Month_Day_in_Dataframe()

                self.Sum_ETH_Amount_of_Date()
                self.Add_Missing_Dates_to_Dataframe_with_Zero_as_ETH_Value()

                Weekday_Numbers = self.Truncate_Timestamp('%w')
                Weekday_Abbreviated_Names = self.Truncate_Timestamp('%a')
                Month_Numbers = self.Truncate_Timestamp('%m')
                Years = self.Truncate_Timestamp('%Y')

                Years_and_Months = self.Truncate_Timestamp_for_Abbreviated_Month_and_Year()

                self.Dataframe.insert(2, "Year", Years, True)
                self.Dataframe.insert(3, "Month Number", Month_Numbers, True)
                self.Dataframe.insert(4, "Weekday Number", Weekday_Numbers, True)
                self.Dataframe.insert(5, "Month Year", Years_and_Months, True)
                self.Dataframe.insert(6, "Weekday", Weekday_Abbreviated_Names, True)

                #Note Sort false will preserve the order which is acendening to the current date
                self.Dataframe = self.Dataframe.groupby(["Year", "Month Number", "Weekday Number", "Month Year", "Weekday"]).sum('ETH')
                
                self.Dataframe = self.Dataframe.reset_index()

                #Note Dropping "Year", "Month Number", "Weekday Number" because we only need those columns for the "groupby" function
                #Note "Year", "Month Number", "Weekday Number" won't be relevant to the heatmap
                self.Dataframe = self.Dataframe.drop(["Year", "Month Number", "Weekday Number"], axis="columns")


                return self.Dataframe
        
        def Add_Missing_Dates_to_Dataframe_with_Zero_as_ETH_Value(self):

                Minimum_Date = self.Dataframe["Date"].min()
                Maximum_Date = self.Dataframe["Date"].max()

                All_Dates = panda.date_range(Minimum_Date, Maximum_Date, freq="D", normalize=True)
                Missing_Dates = All_Dates.difference(self.Dataframe["Date"])
                Missing_Dates = Missing_Dates.tolist()

                Empty_List = []
                for index in Missing_Dates:
                        Empty_List.append((panda.Timestamp(index)).strftime('%Y-%m-%d'))

                for index in Empty_List:

                        Storing_Dictionary = {'Date': [index], "ETH": [0]}
                        New_Dataframe_to_Concat = panda.DataFrame(Storing_Dictionary)
                        self.Dataframe = panda.concat([self.Dataframe, New_Dataframe_to_Concat], ignore_index=True)







        