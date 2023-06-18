import datetime
from ..superclass import Dataframe
import pandas as panda
class Monthly_Volume(Dataframe):

        def __init__(self, Graph_for_Dataframe): 
                super().__init__(Graph_for_Dataframe)

        def Truncate_Date(self):
                Shorten_Date = []
                for i in range(0, len(self.Dataframe)):

                        #Note Indexing the timestamp to get only the year-month-day
                        Shorten_Date.append(self.Dataframe["Date"].iloc[i][:10])


                self.Dataframe["Date"] = Shorten_Date

        def Modify_Dataframe(self):
                    
            Shorten_Date = []
            for i in range(0, len(self.Dataframe)):

                    #Note Indexing the timestamp to get only the year-month-day
                    Shorten_Date.append(self.Dataframe["Date"].iloc[i][:10])


            self.Dataframe["Date"] = Shorten_Date

            #Note Group by "Date" then sum their "ETH"
            self.Dataframe = self.Dataframe.groupby("Date").sum('ETH')

            #Note Make "Date" a column
            self.Dataframe = self.Dataframe.reset_index(level=0)

            day_of_week_name_list = []
            year_and_month_list = []

            for i in range(0, len(self.Dataframe)):
                    split_date = self.Dataframe["Date"][i][:10]

                    #Note Get full weekday name 
                    day_of_week= datetime.datetime.strptime(split_date, '%Y-%m-%d').strftime('%A')

                    #Note Get abbreviated month name
                    month = datetime.datetime.strptime(split_date, '%Y-%m-%d').strftime('%b')

                    #Note Get full year
                    year = datetime.datetime.strptime(split_date, '%Y-%m-%d').strftime('%Y')

                    day_of_week_name_list.append(day_of_week)
                    year_and_month_list.append(f"{month} {year}" )

            #Note Insert the lists as columns
            self.Dataframe.insert(2, "Day", day_of_week_name_list, True)
            self.Dataframe.insert(3, "Month Year", year_and_month_list, True)

            #Note Sort false will preserve the order which is acendening to the current date
            self.Dataframe = self.Dataframe.groupby(["Day", "Month Year"], sort=False).sum('ETH')

            #Note Make the index as columns
            self.Dataframe = self.Dataframe.reset_index()

            #Note Make the "Month Year" as index. "Day" as column. "ETH" as va;ies
            self.Dataframe = panda.pivot_table(self.Dataframe, 
                                                    values='ETH', 
                                                    index=["Month Year"],
                                                    columns=["Day"], 

                                                    #Note If a weekday didn't have any volumne use a zero
                                                    fill_value=0)
            
            #Note Sum the ETH for every month
            Total_Month_Sum = self.Dataframe.sum(axis=1)

            #Note Insert the Sum of ETH for every month into the Dataframe  
            #! Error when happening when loading "thimble" data because it's missing weekdays. The the index 7 will be out of bounds
            self.Dataframe.insert(7, "Total Month Sum", Total_Month_Sum, True)


            #Note Make the "Month Year" a column
            self.Dataframe = self.Dataframe.reset_index()

            #Note Convert "Month Year" column to "datetime"
            #Questionable Not sure about format="mixed"
            self.Dataframe["Month Year"] = panda.to_datetime(self.Dataframe["Month Year"],  format="mixed")

            #Note Sort the "Month Year" column by ascending year
            self.Dataframe = self.Dataframe.sort_values(by='Month Year')

            #Note Convert the "Month Year" column back to a string. Get rid of the day. "dt.strftime" is the function
            self.Dataframe["Month Year"] = self.Dataframe["Month Year"].dt.strftime('%b %Y')

            #Note Convert the rows to a list containing dictionaries of the rows
            return self.Dataframe