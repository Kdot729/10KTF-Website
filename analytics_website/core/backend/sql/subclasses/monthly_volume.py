from ..superclass import Query
import pandas as panda
import numpy
import xarray
import datetime as dt
import json
panda.set_option('display.max_rows', None)
panda.set_option('display.max_columns', None)
panda.set_option('display.width', None)
panda.set_option('display.max_colwidth', None)

class Monthly_Volume(Query):
    
    def __init__(self, NFT): 
        super().__init__(NFT)

    def Specific_Query(self):

        self.Hold_Query = (f"""SELECT
                    To_Char(date, 'Mon-YY') as "Month Year",
                    To_Char(date, 'ID') AS "Weekday Nnumber",
                    ROUND(SUM(ETH)::numeric, 2) as "Day of Week Sum of Month"
                    FROM {self.NFT}
                    GROUP BY "Month Year", "Weekday Nnumber"
                    ;""")
        

    def Monthly_Volume_Query(self):

        Database_Connection = self.Alchemy_Engine.connect()
        Monthy_Volume_Dataframe = panda.read_sql(self.Hold_Query, Database_Connection)

        Monthy_Volume_Dataframe = panda.pivot_table(Monthy_Volume_Dataframe,
                                                    values=["Day of Week Sum of Month"],                          
                                                    index=["Month Year"],
                                                    columns=["Weekday Nnumber"], 

                                                    #Note If a weekday didn't have any volumne use a zero
                                                    fill_value=0)
        #Note "droplevel()" removes "Day of Week Sum of Month"
        Monthy_Volume_Dataframe.columns = Monthy_Volume_Dataframe.columns.droplevel(0)

        Monthy_Volume_Dataframe = Monthy_Volume_Dataframe.reset_index()


        #Note Removes "column name", "Weekday Nnumber" and sets it to none
        Monthy_Volume_Dataframe.columns.name = None

        #Note Skip the first columns which is "Month Year". Then sum the "Week Days" for the new column 
        Monthy_Volume_Dataframe["Total Month Sum"] = Monthy_Volume_Dataframe.iloc[:, 1:].sum(axis="columns")

        #Note Remove the trailing and ending spaces in the column names. Spaces inbetween words aren't affected
        Monthy_Volume_Dataframe.columns = Monthy_Volume_Dataframe.columns.str.strip()

        #! Testing ------------------------------------------


        Monthy_Volume_Dataframe = self.Sort_Dataframe_by_Acscending_Month_Year(Monthy_Volume_Dataframe, ["Month Year"])

        List_of_Months = Monthy_Volume_Dataframe["Month Year"].values.tolist()

        Names_of_Weekday = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

        Rename_Columns = dict(zip(Monthy_Volume_Dataframe.columns[1:8], Names_of_Weekday))
        Monthy_Volume_Dataframe.rename(columns=Rename_Columns, inplace=True)

        Non_Cumulative_ETH = Monthy_Volume_Dataframe.iloc[:, 1:8].values.tolist()
        # print(Non_Cumulative_ETH)
        # print("")
        Cumulative_ETH = Monthy_Volume_Dataframe[Names_of_Weekday].cumsum(axis="columns").values.tolist()
        # print(Cumulative_ETH)

        ETH_Columns = ["Non Cumulative","Cumulative"]
        
        Unstack = numpy.dstack((Non_Cumulative_ETH, Cumulative_ETH))
        # print(Unstack)

        #TODO Maybe use a DataSet instead of DataArray
        Converted_X_Array = xarray.DataArray(Unstack, name="ETH Value", dims=["Month-Year", "Weekdays", "ETH Columns"], 
                                coords=[List_of_Months, Names_of_Weekday, ETH_Columns])

        #Note Probably want the data formatted like this to be sent to the frontend
        #TODO Keys can't be a tuple, apparently
        # Xarray_Dataframe = Converted_X_Array.to_dataframe().to_dict(orient="index")
        # print(Converted_X_Array)

        Custom_Dict = {}

        Month_Incrementer = 0
        for Month_Year in Converted_X_Array:
            Current_Month = List_of_Months[Month_Incrementer]
            Month_Incrementer += 1
            Weekday_Incrementer = 0
            Custom_Dict[Current_Month] = []
            for Weekday in Month_Year:
                Current_Weekday = Names_of_Weekday[Weekday_Incrementer]
                Custom_Dict[Current_Month].append({
                                                    Current_Weekday: 
                                                    {
                                                        "Non Cumulative ETH": Weekday.values[0],
                                                        "Cumulative ETH": Weekday.values[1]
                                                    }
                                                })
                # print(f"Month: {Current_Month} Weekday: {Current_Weekday} {Weekday.values}")
                Weekday_Incrementer += 1
            # Custom_Dict[Current_Month].update

        print(Custom_Dict)
        # print(Xarray_Dataframe)






        #! Could Work -----------------
        # Storing_New_Keys = []
        # for Tuple_Key in Xarray_Dataframe.keys():
        #     New_Key = f"{Tuple_Key[0]} {Tuple_Key[1]} {Tuple_Key[2]}"
        #     Storing_New_Keys.append(New_Key)

        # Testing_New_Dict = dict(zip(Storing_New_Keys, list(Xarray_Dataframe.values())))
        # print(Testing_New_Dict)
        # return [Testing_New_Dict]
        #! Could Work -----------------
        return Monthy_Volume_Dataframe.to_dict(orient="records")




    def Convert_Query_Result_as_Array_of_Dictionaries(self):
        self.Query_Result_as_Array_of_Dictionaries = self.Monthly_Volume_Query()