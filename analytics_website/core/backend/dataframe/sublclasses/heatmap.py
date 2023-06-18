import datetime
from ..superclass import Dataframe
class Heatmap(Dataframe):

        def __init__(self, Dataframe_for_Graph): 
                super().__init__(Dataframe_for_Graph)
                self.Name_of_Sum_Column = "ETH"

        def Modify_Dataframe(self):
                
                self.Truncate_Date_to_Year_Month_Date()

                self.Sum_Column()

                Weekday_Numbers, Weekday_Names, Month_Numbers, Years, Years_and_Months  = [], [], [], [], []

                for i in range(0, len(self.Dataframe)):
                        Split_Date = self.Dataframe["Date"][i][:10]

                        #Note Get full weekday name 
                        Weekday_as_Number = datetime.datetime.strptime(Split_Date, '%Y-%m-%d').strftime('%w')
                        Name_of_Weekday = datetime.datetime.strptime(Split_Date, '%Y-%m-%d').strftime('%A')


                        #Note Get abbreviated month name
                        Month_as_Number = datetime.datetime.strptime(Split_Date, '%Y-%m-%d').strftime('%m')

                        #Note Get full year
                        Year_as_4_Digits = datetime.datetime.strptime(Split_Date, '%Y-%m-%d').strftime('%Y')

                        Weekday_Numbers.append(Weekday_as_Number)
                        Month_Numbers.append(Month_as_Number)
                        Years.append(Year_as_4_Digits)
                        Years_and_Months.append(f"{Month_as_Number}-{Year_as_4_Digits}" )
                        Weekday_Names.append(Name_of_Weekday)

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