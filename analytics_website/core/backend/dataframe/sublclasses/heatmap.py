import datetime
import pandas as panda
from ..superclass import Dataframe
class Heatmap(Dataframe):


        def __init__(self):
                super()

        def Create_Heatmap_Dataframe(self):
                
                Shorten_Date = []
                for i in range(0, len(self.Dataframe)):

                        #Note Indexing the timestamp to get only the year-month-day
                        Shorten_Date.append(self.Dataframe["Date"].iloc[i][:10])


                self.Dataframe["Date"] = Shorten_Date

                self.Dataframe = self.Dataframe.groupby("Date").sum('ETH')

                #Note Make "Date" a column
                self.Dataframe = self.Dataframe.reset_index(level=0)

                Weekday_Numbers, Weekday_Names, Month_Numbers, Years, Year_and_Month  = [], [], [], [], []

                for i in range(0, len(self.Dataframe)):
                        Split_Date = self.Dataframe["Date"][i][:10]

                        #Note Get full weekday name 
                        Weekday_as_Number = datetime.datetime.strptime(Split_Date, '%Y-%m-%d').strftime('%w')
                        Weekday_as_Name = datetime.datetime.strptime(Split_Date, '%Y-%m-%d').strftime('%A')


                        #Note Get abbreviated month name
                        Month_as_Number = datetime.datetime.strptime(Split_Date, '%Y-%m-%d').strftime('%m')

                        #Note Get full year
                        year = datetime.datetime.strptime(Split_Date, '%Y-%m-%d').strftime('%Y')

                        Weekday_Numbers.append(Weekday_as_Number)
                        Month_Numbers.append(Month_as_Number)
                        Years.append(year)
                        Year_and_Month.append(f"{Month_as_Number}-{year}" )
                        Weekday_Names.append(Weekday_as_Name)

                self.Dataframe.insert(2, "Year", Years, True)
                self.Dataframe.insert(3, "Month Number", Month_Numbers, True)
                self.Dataframe.insert(4, "Weekday Number", Weekday_Numbers, True)
                self.Dataframe.insert(5, "Month Year", Year_and_Month, True)
                self.Dataframe.insert(6, "Weekday", Weekday_Names, True)


                #Note Sort false will preserve the order which is acendening to the current date
                self.Dataframe = self.Dataframe.groupby(["Year", "Month Number", "Weekday Number", "Month Year", "Weekday"], sort=False).sum('ETH')

                #Note Make the index as columns
                self.Dataframe = self.Dataframe.reset_index()

                self.Dataframe = self.Dataframe.sort_values(by=["Year", "Month Number", "Weekday Number"], ascending=True)

                #Note Dropping "Year", "Month Number", "Weekday Number" because we only need those columns to sort the dataframe, ascending
                #Note "Year", "Month Number", "Weekday Number" won't be relevant to the heatmap
                self.Dataframe = self.Dataframe.drop(["Year", "Month Number", "Weekday Number"], axis="columns")
                print(self.Dataframe)
                # print(Dataframe.to_dict(orient='records'))

                return self.Dataframe.to_dict(orient='records')