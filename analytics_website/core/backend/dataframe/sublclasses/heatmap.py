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

                print(self.Dataframe)
                self.Check_for_Missing_Dates()
                # self.Remove_Hours_Minutes_Seconds()
                # self.Merge_Dataframes()

                # self.Dataframe['Date']= panda.to_datetime(self.Dataframe['Date'])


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

                Minimum_Date = self.Dataframe["Date"].min()
                Maximum_Date = self.Dataframe["Date"].max()


                All_Dates = panda.date_range(Minimum_Date, Maximum_Date, freq="D", normalize=True)
                Missing_Dates = All_Dates.difference(self.Dataframe["Date"])
                Missing_Dates = Missing_Dates.tolist()
                # print(Missing_Dates)
                # print(type(Missing_Dates))

                Empty_List = []
                for index in Missing_Dates:
                        Empty_List.append((panda.Timestamp(index)).strftime('%Y-%m-%d'))

                # Zero_Values = numpy.full(len(Missing_Dates), 0)



                # Dictonary_for_Dataframe = {"Date": Empty_List, "ETH": Zero_Values}


                # Missing_Dates_Dataframe = panda.DataFrame(Dictonary_for_Dataframe)
                # print(Missing_Dates_Dataframe)
                for index in Empty_List:
                        self.Dataframe = panda.concat([self.Dataframe, panda.DataFrame({'Date': [index], "ETH": [0]})], ignore_index=True)
                        # self.Dataframe = self.Dataframe.concat(panda.DataFrame({'Date': index, "ETH": 0}), ignore_index=True)

                print(self.Dataframe)

                



        def Merge_Dataframes(self):
                self.Dataframe = panda.concat([self.Dataframe, self.Missing_Dates_Dataframe], axis=0, join='outer')
                # self.Dataframe["Date"] = panda.to_datetime(self.Dataframe["Date"])
                # self.Dataframe["Date"] = self.Dataframe["Date"].dt.strftime('%Y-%m-%d')
                print(self.Dataframe)


        def Remove_Hours_Minutes_Seconds(self):
                self.Missing_Dates_Dataframe["Date"] = panda.to_datetime(self.Missing_Dates_Dataframe["Date"])
                self.Missing_Dates_Dataframe["Date"] = self.Missing_Dates_Dataframe["Date"].dt.strftime('%Y-%m-%d')

                # self.Missing_Dates_Dataframe["Date"] = self.Missing_Dates_Dataframe["Date"].dt.strftime('%Y-%m-%d')




        