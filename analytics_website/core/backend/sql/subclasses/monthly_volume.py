from ..superclass import Query
import pandas as panda

class Monthly_Volume(Query):
    
    def __init__(self, NFT): 
        super().__init__(NFT)

    def Specific_Query(self):

        self.Hold_Query = (f"""SELECT
                    To_Char(date, 'Mon-YY') as "Month Year",
                    To_Char(date, 'Day') AS "Name of Day",
                    ROUND(SUM(ETH)::numeric, 2) as "Day of Week Sum of Month"
                    FROM {self.NFT}
                    GROUP BY "Month Year", "Name of Day"
                    ;""")
        

    def Monthly_Volume_Query(self):

        Database_Connection = self.Alchemy_Engine.connect()
        Monthy_Volume_Dataframe = panda.read_sql(self.Hold_Query, Database_Connection)

        Monthy_Volume_Dataframe = panda.pivot_table(Monthy_Volume_Dataframe,
                                                    values=["Day of Week Sum of Month"],                          
                                                    index=["Month Year"],
                                                    columns=["Name of Day"], 

                                                    #Note If a weekday didn't have any volumne use a zero
                                                    fill_value=0)
        
        #Note "droplevel()" removes "Day of Week Sum of Month"
        Monthy_Volume_Dataframe.columns = Monthy_Volume_Dataframe.columns.droplevel(0)

        Monthy_Volume_Dataframe = Monthy_Volume_Dataframe.reset_index()

        #Note Removes "column name", "Name of Day" and sets it to none
        Monthy_Volume_Dataframe.columns.name = None

        #Note Skip the first columns which is "Month Year". Then sum the "Week Days" for the new column 
        Monthy_Volume_Dataframe["Total Month Sum"] = Monthy_Volume_Dataframe.iloc[:, 1:].sum(axis="columns")

        #Note Remove the trailing and ending spaces in the column names. Spaces inbetween words aren't affected
        Monthy_Volume_Dataframe.columns = Monthy_Volume_Dataframe.columns.str.strip()

        return self.Sort_Dataframe_by_Acscending_Month_Year(Monthy_Volume_Dataframe)

    def Sort_Dataframe_by_Acscending_Month_Year(self, Dataframe):
            try:
                #Note Convert "Month Year" column to "datetime"
                Dataframe["Month Year"] = panda.to_datetime(Dataframe["Month Year"], format="%b-%y")

                #Note Sort the "Month Year" column by ascending year
                Dataframe = Dataframe.sort_values(by='Month Year')

                #Note Convert the "Month Year" column back to a string. Get rid of the day. "dt.strftime" is the function
                Dataframe["Month Year"] = Dataframe["Month Year"].dt.strftime('%b-%Y')
                return Dataframe.to_dict(orient='records')

            except:
                print("Column 'Month Year' doesn't exist in Dataframe")

    def Convert_Query_Result_as_Array_of_Dictionaries(self):
        self.Query_Result_as_Array_of_Dictionaries  = self.Monthly_Volume_Query()