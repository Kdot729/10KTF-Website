import os, psycopg2
import psycopg2.extras
from dotenv import load_dotenv
import pandas as panda
from sqlalchemy import create_engine
from sqlalchemy.engine import URL

panda.set_option('display.max_rows', None)
panda.set_option('display.max_columns', None)
panda.set_option('display.width', None)
panda.set_option('display.max_colwidth', None)

#Note Load environment variables from .env.
load_dotenv()

def Query(Stockroom_Item):

    Database_URL = URL.create("postgresql+psycopg2", username=os.getenv("user"), password=os.getenv("password"), host=os.getenv("host"), port=os.getenv("port"), database=os.getenv("Database_Name"))

    Alchemy_Engine = create_engine(Database_URL)

    Database_Connection = Alchemy_Engine.connect()

    SQL_Command = (f"""SELECT
                    To_Char(date, 'Mon-YY') as "Month Year",
                    To_Char(date, 'Day') AS "Name of Day",
                    SUM(ETH) as "Day of Week Sum of Month"
                    FROM {Stockroom_Item}
                    GROUP BY "Month Year", "Name of Day"
                    ;""")

    Monthy_Volume_Dataframe = panda.read_sql(SQL_Command, Database_Connection)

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
    
    #Note Round columns to 2 decimals
    Monthy_Volume_Dataframe = Monthy_Volume_Dataframe.round(2)

    #Note Remove the trailing and ending spaces in the column names. Spaces inbetween words aren't affected
    Monthy_Volume_Dataframe.columns = Monthy_Volume_Dataframe.columns.str.strip()

    Monthy_Volume_Dataframe = Sort_Dataframe_by_Acscending_Month_Year(Monthy_Volume_Dataframe)
    print(Monthy_Volume_Dataframe)
    return Monthy_Volume_Dataframe

def Sort_Dataframe_by_Acscending_Month_Year(Dataframe):
        try:
            #Note Convert "Month Year" column to "datetime"
            Dataframe["Month Year"] = panda.to_datetime(Dataframe["Month Year"], format="%b-%y")

            #Note Sort the "Month Year" column by ascending year
            Dataframe = Dataframe.sort_values(by='Month Year')

            #Note Convert the "Month Year" column back to a string. Get rid of the day. "dt.strftime" is the function
            Dataframe["Month Year"] = Dataframe["Month Year"].dt.strftime('%b-%Y')
            return Dataframe

        except:
            print("Column 'Month Year' doesn't exist in Dataframe")
