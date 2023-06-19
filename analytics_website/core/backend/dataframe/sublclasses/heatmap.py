import datetime
import pandas as panda
from ..superclass import Dataframe
import numpy as numpy
class Heatmap(Dataframe):

        def __init__(self, Dataframe_for_Graph): 
                super().__init__(Dataframe_for_Graph)


        def Modify_Dataframe(self):


                self.Truncate_Date_to_Year_Month_Day_in_Dataframe()

                self.Sum_ETH_Amount_of_Date()
                self.Check_for_Missing_Dates()
                self.Merge_Dataframes()

                print(self.Dataframe)
                Weekday_Numbers = self.Truncate_Timestamp('%w')
                Weekday_Names = self.Truncate_Timestamp('%A')
                Month_Numbers = self.Truncate_Timestamp('%m')
                Years = self.Truncate_Timestamp('%Y')

                Years_and_Months = self.Truncate_Timestamp_for_Abbreviated_Month_and_Year()

                self.Dataframe.insert(2, "Year", Years, True)
                self.Dataframe.insert(3, "Month Number", Month_Numbers, True)
                self.Dataframe.insert(4, "Weekday Number", Weekday_Numbers, True)
                self.Dataframe.insert(5, "Month Year", Years_and_Months, True)
                self.Dataframe.insert(6, "Weekday", Weekday_Names, True)

                #Note Sort false will preserve the order which is acendening to the current date
                self.Dataframe = self.Dataframe.groupby(["Year", "Month Number", "Weekday Number", "Month Year", "Weekday"]).sum('ETH')
                
                self.Dataframe = self.Dataframe.reset_index()

                #Note Dropping "Year", "Month Number", "Weekday Number" because we only need those columns for the "groupby" function
                #Note "Year", "Month Number", "Weekday Number" won't be relevant to the heatmap
                self.Dataframe = self.Dataframe.drop(["Year", "Month Number", "Weekday Number"], axis="columns")

                return self.Dataframe
        
        def Check_for_Missing_Dates(self):
                # print(self.Dataframe)

                Minimum_Date = self.Dataframe["Date"].min()
                Maximum_Date = self.Dataframe["Date"].max()


                All_Dates = panda.date_range(Minimum_Date, Maximum_Date, freq="D")
                Missing_Dates = All_Dates.difference(self.Dataframe["Date"])

                Zero_Values = numpy.full(len(Missing_Dates), 0)


                Dictonary_for_Dataframe = {"Date": Missing_Dates, "ETH": Zero_Values}


                self.Missing_Dates_Dataframe = panda.DataFrame(Dictonary_for_Dataframe)
                self.Remove_Hours_Minutes_Seconds()


                # self.Merge_Dataframes()


        def Merge_Dataframes(self):
                self.Dataframe = panda.concat([self.Dataframe, self.Missing_Dates_Dataframe], axis=0, join='outer')


        def Remove_Hours_Minutes_Seconds(self):
                self.Missing_Dates_Dataframe["Date"] = panda.to_datetime(self.Missing_Dates_Dataframe["Date"])
                self.Missing_Dates_Dataframe["Date"] = self.Missing_Dates_Dataframe["Date"].dt.strftime('%Y-%m-%d')
                # print(self.Missing_Dates_Dataframe)



        