import os, psycopg2
import psycopg2.extras
from dotenv import load_dotenv
import pandas as panda
from sqlalchemy import create_engine
from sqlalchemy.engine import URL

#Note Load environment variables from .env.
load_dotenv()

def Query(Stockroom_Item):

    Database_URL = URL.create("postgresql+psycopg2", username=os.getenv("user"), password=os.getenv("password"), host=os.getenv("host"), port=os.getenv("port"), database=os.getenv("Database_Name"))

    Alchemy_Engine = create_engine(Database_URL)

    Database_Connection = Alchemy_Engine.connect()

    SQL_Command = (f"""SELECT
                    To_Char(date, 'YY')::integer AS Year, 
                    To_Char(date, 'Mon') AS Month,
                    To_Char(date, 'MM')::integer AS Number_Month,
                    To_Char(date, 'Day') AS Name_Day,
                    To_Char(date, 'D')::integer AS Day_of_week,
                    SUM(ETH) as Sum
                    FROM {Stockroom_Item}
                    GROUP BY Year, Month, Number_Month, Day_of_week, Name_Day
                    ORDER BY Year, Number_Month, Day_of_week 
                    ;""")

    Testing = panda.read_sql(SQL_Command, Database_Connection)
    print(Testing)


    #! Testing above