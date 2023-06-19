import datetime
from ..superclass import Dataframe
class Heatmap(Dataframe):

        def __init__(self, Dataframe_for_Graph): 
                super().__init__(Dataframe_for_Graph)


        def Modify_Dataframe(self):
                
                self.Truncate_Date_to_Year_Month_Day_in_Dataframe()

                self.Sum_ETH_Amount_of_Date()

                Weekday_Numbers, Weekday_Names, Month_Numbers, Years, Years_and_Months  = [], [], [], [], []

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
                self.Dataframe = self.Dataframe.groupby(["Year", "Month Number", "Weekday Number", "Month Year", "Weekday"], sort=False).sum('ETH')

                #Note Make the index as columns
                self.Dataframe = self.Dataframe.reset_index()

                self.Dataframe = self.Dataframe.sort_values(by=["Year", "Month Number", "Weekday Number"], ascending=True)

                #Note Dropping "Year", "Month Number", "Weekday Number" because we only need those columns to sort the dataframe, ascending
                #Note "Year", "Month Number", "Weekday Number" won't be relevant to the heatmap
                self.Dataframe = self.Dataframe.drop(["Year", "Month Number", "Weekday Number"], axis="columns")


                return self.Dataframe