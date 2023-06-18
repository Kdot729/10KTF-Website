import datetime
from ..superclass import Dataframe
import pandas as panda
class Heatmap(Dataframe):

        def __init__(self, tool): 
                super().__init__(tool)

        def Modify_Dataframe(self):
                    
            for i in range(0, len(Dataframe)):
                    Dataframe["Date"].iloc[i] = Dataframe["Date"].iloc[i][:10]      

            #Note Group by "Date" then sum their "ETH"
            Sum_Volumne_Dataframe = Dataframe.groupby("Date").sum('ETH')

            #Note Make "Date" a column
            Sum_Volumne_Dataframe = Sum_Volumne_Dataframe.reset_index(level=0)

            day_of_week_name_list = []
            year_and_month_list = []

            for i in range(0, len(Sum_Volumne_Dataframe)):
                    split_date = Sum_Volumne_Dataframe["Date"][i][:10]

                    #Note Get full weekday name 
                    day_of_week= datetime.datetime.strptime(split_date, '%Y-%m-%d').strftime('%A')

                    #Note Get abbreviated month name
                    month = datetime.datetime.strptime(split_date, '%Y-%m-%d').strftime('%b')

                    #Note Get full year
                    year = datetime.datetime.strptime(split_date, '%Y-%m-%d').strftime('%Y')

                    day_of_week_name_list.append(day_of_week)
                    year_and_month_list.append(f"{month} {year}" )

            #Note Insert the lists as columns
            Sum_Volumne_Dataframe.insert(2, "Day", day_of_week_name_list, True)
            Sum_Volumne_Dataframe.insert(3, "Month Year", year_and_month_list, True)

            #Note Sort false will preserve the order which is acendening to the current date
            Sum_Volumne_Dataframe = Sum_Volumne_Dataframe.groupby(["Day", "Month Year"], sort=False).sum('ETH')

            #Note Make the index as columns
            Sum_Volumne_Dataframe = Sum_Volumne_Dataframe.reset_index()

            #Note Make the "Month Year" as index. "Day" as column. "ETH" as va;ies
            Sum_Volumne_Dataframe = panda.pivot_table(Sum_Volumne_Dataframe, 
                                                    values='ETH', 
                                                    index=["Month Year"],
                                                    columns=["Day"], 

                                                    #Note If a weekday didn't have any volumne use a zero
                                                    fill_value=0)
            
            #Note Sum the ETH for every month
            Total_Month_Sum = Sum_Volumne_Dataframe.sum(axis=1)

            #Note Insert the Sum of ETH for every month into the Dataframe  
            #! Error when happening when loading "thimble" data because it's missing weekdays. The the index 7 will be out of bounds
            Sum_Volumne_Dataframe.insert(7, "Total Month Sum", Total_Month_Sum, True)


            #Note Make the "Month Year" a column
            Sum_Volumne_Dataframe = Sum_Volumne_Dataframe.reset_index()

            #Note Convert "Month Year" column to "datetime"
            #Questionable Not sure about format="mixed"
            Sum_Volumne_Dataframe["Month Year"] = panda.to_datetime(Sum_Volumne_Dataframe["Month Year"],  format="mixed")

            #Note Sort the "Month Year" column by ascending year
            Sum_Volumne_Dataframe = Sum_Volumne_Dataframe.sort_values(by='Month Year')

            #Note Convert the "Month Year" column back to a string. Get rid of the day. "dt.strftime" is the function
            Sum_Volumne_Dataframe["Month Year"] = Sum_Volumne_Dataframe["Month Year"].dt.strftime('%b %Y')

            #Note Convert the rows to a list containing dictionaries of the rows
            return Sum_Volumne_Dataframe.to_dict(orient='records')