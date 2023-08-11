import datetime
import pandas as panda
from ...dataframe.superclass import Dataframe as Dataframe1
import numpy as numpy


def Testing():
    pass
        
# class Heatmap(Dataframe1):

#         def __init__(self, Dataframe_for_Graph): 
#                 super().__init__(Dataframe_for_Graph)


#         def Modify_Dataframe(self):

                
#                 self.Truncate_Date_to_Year_Month_Day_in_Dataframe()

#                 self.Sum_ETH_Amount_of_Date()
#                 self.Add_Missing_Dates_to_Dataframe_with_Zero_as_ETH_Value()

#                 The_Number_of_the_Weekdays = self.Truncate_Timestamp('%w')
#                 Abbreviated_Name_of_Weekdays = self.Truncate_Timestamp('%a')
#                 The_Number_of_the_Months = self.Truncate_Timestamp('%m')
#                 Year_as_4_Digits = self.Truncate_Timestamp('%Y')

#                 Years_and_Abbreviated_Name_of_Months = self.Truncate_Timestamp_for_Abbreviated_Month_and_Year()

#                 self.Dataframe.insert(2, "Year", Year_as_4_Digits, True)
#                 self.Dataframe.insert(3, "Month Number", The_Number_of_the_Months, True)
#                 self.Dataframe.insert(4, "Weekday Number", The_Number_of_the_Weekdays, True)
#                 self.Dataframe.insert(5, "Month Year", Years_and_Abbreviated_Name_of_Months, True)
#                 self.Dataframe.insert(6, "Weekday", Abbreviated_Name_of_Weekdays, True)

#                 #Note Sort false will preserve the order which is acendening to the current date
#                 self.Dataframe = self.Dataframe.groupby(["Year", "Month Number", "Weekday Number", "Month Year", "Weekday"]).sum('ETH')
                
#                 self.Dataframe = self.Dataframe.reset_index()

#                 #Note Dropping "Year", "Month Number", "Weekday Number" because we only need those columns for the "groupby" function
#                 #Note "Year", "Month Number", "Weekday Number" won't be relevant to the heatmap
#                 self.Dataframe = self.Dataframe.drop(["Year", "Month Number", "Weekday Number"], axis="columns")


#                 return self.Dataframe
        
#         def Add_Missing_Dates_to_Dataframe_with_Zero_as_ETH_Value(self):

#                 Minimum_Date = self.Dataframe["Date"].min()
#                 Maximum_Date = self.Dataframe["Date"].max()

#                 Dates_Inbetween_Min_and_Max = panda.date_range(Minimum_Date, Maximum_Date, freq="D", normalize=True)
#                 Dates_That_Are_Missing = Dates_Inbetween_Min_and_Max.difference(self.Dataframe["Date"])
#                 Dates_That_Are_Missing = Dates_That_Are_Missing.tolist()

#                 Dates_Formatted_to_Year_Month_Day = []
#                 for index in Dates_That_Are_Missing:
#                         Dates_Formatted_to_Year_Month_Day.append((panda.Timestamp(index)).strftime('%Y-%m-%d'))

#                 for index in Dates_Formatted_to_Year_Month_Day:
#                         Dictionary_to_Be_Appened_to_Dataframe = {'Date': [index], "ETH": [0]}
#                         Dataframe_to_Be_Concatted = panda.DataFrame(Dictionary_to_Be_Appened_to_Dataframe)
#                         self.Dataframe = panda.concat([self.Dataframe, Dataframe_to_Be_Concatted], ignore_index=True)







        