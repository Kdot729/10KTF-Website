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

    # SQL_Command = (f"""SELECT
    #                 To_Char(date, 'Mon-YY') as "Month Year"
    #                 To_Char(date, 'YY')::integer AS "Year", 
    #                 To_Char(date, 'Mon') AS "Month",
    #                 To_Char(date, 'MM')::integer AS "Numbered Month",
    #                 To_Char(date, 'Day') AS "Name of Day",
    #                 To_Char(date, 'D')::integer AS "Day of Week Numbered",
    #                 SUM(ETH) as "Day of Week Sum of Month"
    #                 FROM {Stockroom_Item}
    #                 GROUP BY "Year", "Month", "Numbered Month", "Day of Week Numbered", "Name of Day"
    #                 ORDER BY "Year", "Numbered Month", "Day of Week Numbered"
    #                 ;""")
    SQL_Command = (f"""SELECT
                    To_Char(date, 'Mon-YY') as "Month Year",
                    To_Char(date, 'Day') AS "Name of Day",
                    SUM(ETH) as "Day of Week Sum of Month"
                    FROM {Stockroom_Item}
                    GROUP BY "Month Year", "Name of Day"
                    ;""")

    Monthy_Volume_Dataframe = panda.read_sql(SQL_Command, Database_Connection)

    # # print(list(Monthy_Volume_Dataframe))
    # # #Note Remove the spaces in the
    # # Monthy_Volume_Dataframe.columns = Monthy_Volume_Dataframe.columns.str.replace(' ', '')

    # Keep_These_Columns = ["Year", "Month", "Name of Day", "Day of Week Sum of Month"]
    # Monthy_Volume_Dataframe = Monthy_Volume_Dataframe[Keep_These_Columns]

    # # print(Monthy_Volume_Dataframe)
    # Monthy_Volume_Dataframe = panda.pivot_table(Monthy_Volume_Dataframe,
    #                                             values=["Day of Week Sum of Month"],                          
    #                                             index=["Month", "Year"],
    #                                             columns=["Name of Day"], 

    #                                             #Note If a weekday didn't have any volumne use a zero
    #                                             fill_value=0)
    

    # #Note "droplevel()" removes "Day of Week Sum of Month"
    # Monthy_Volume_Dataframe.columns = Monthy_Volume_Dataframe.columns.droplevel(0)

    # Monthy_Volume_Dataframe = Monthy_Volume_Dataframe.reset_index()

    # #Note Removes "column name", "Name of Day" and sets it to none
    # Monthy_Volume_Dataframe.columns.name = None

    # #Note Remove the spaces in the column names. Make sure this happens before the "Monthly Sum" columns because there's a space in that column name
    # Monthy_Volume_Dataframe.columns = Monthy_Volume_Dataframe.columns.str.replace(' ', '')

    # #Note Skip the first two columns which are "Month" and "Year". Then sum the "Week Days" for the new column 
    # Monthy_Volume_Dataframe["Total Month Sum"] = Monthy_Volume_Dataframe.iloc[:, 2:].sum(axis="columns")

    # # Monthy_Volume_Dataframe.sort_values(by=["NumberedMonth", "Year"], ascending=True)
    print(Monthy_Volume_Dataframe)

    return Monthy_Volume_Dataframe

#Important Probably need this statement below
#Note Convert the "Month Year" column back to a string. Get rid of the day. "dt.strftime" is the function
    # Dataframe["Month Year"].dt.strftime('%b-%Y')
