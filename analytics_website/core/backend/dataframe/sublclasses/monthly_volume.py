import datetime
from ..superclass import Dataframe
import pandas as panda
class Monthly_Volume(Dataframe):

        def __init__(self, Dataframe_for_Graph): 
                super().__init__(Dataframe_for_Graph)
                self.Name_of_Sum_Column = "ETH"

        def Modify_Dataframe(self):
                
                self.Truncate_Date_to_Year_Month_Day_in_Dataframe()

                self.Sum_Column()

                Weekday_Names = self.Truncate_Timestamp('%A')
                Years_and_Months = self.Combine_Multiple_Parts_of_Timestamp()

                self.Dataframe.insert(2, "Day", Weekday_Names, True)
                self.Dataframe.insert(3, "Month Year", Years_and_Months, True)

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

                # print(self.Dataframe)
                #Note Convert the rows to a list containing dictionaries of the rows
                return self.Dataframe
        
        def Combine_Multiple_Parts_of_Timestamp(self):
            
            Abbreviated_Name_of_Month = self.Truncate_Timestamp('%b')
            Year_as_4_Digits = self.Truncate_Timestamp('%Y')

            Zip_Timestamp = list(zip(Abbreviated_Name_of_Month, Year_as_4_Digits))
            Timestamp_Dataframe = panda.DataFrame(Zip_Timestamp,
                                                        columns =["Month", "Year"])
                
            Timestamp_Dataframe["Month Year"] = Timestamp_Dataframe["Month"] + "-" + Timestamp_Dataframe["Year"]
            return Timestamp_Dataframe["Month Year"].tolist()