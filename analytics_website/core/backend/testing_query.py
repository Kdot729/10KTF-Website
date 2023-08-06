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

def Transactions_Query(Stockroom_Item):

    Database_URL = URL.create("postgresql+psycopg2", username=os.getenv("user"), password=os.getenv("password"), host=os.getenv("host"), port=os.getenv("port"), database=os.getenv("Database_Name"))

    Alchemy_Engine = create_engine(Database_URL)

    Database_Connection = Alchemy_Engine.connect()

    SQL_Command = (f"""SELECT
                    To_Char(date, 'Mon-YY') as "Month Year",
                    To_Char(date, 'Day') AS "Name of Day",
                    ROUND(SUM(ETH)::numeric, 2) as "Day of Week Sum of Month"
                    FROM {Stockroom_Item}
                    GROUP BY "Month Year", "Name of Day"
                    ;""")

    Monthy_Volume_Dataframe = panda.read_sql(SQL_Command, Database_Connection)
