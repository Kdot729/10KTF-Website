import os, psycopg2
import psycopg2.extras
from dotenv import load_dotenv

#Note Load environment variables from .env.
load_dotenv()

def Query(Stockroom_Item):

    #! Testing Manipulating creating data for monthly volume
    Database_Connection = psycopg2.connect(host=os.getenv("host"),
                                        dbname=os.getenv("Database_Name"),
                                        user=os.getenv("user"),
                                        password=os.getenv("password"),
                                        port=os.getenv("port"))

    cursor = Database_Connection.cursor()


    #Note Uncomment SQL_Command_3
    SQL_Command_3 = (f"""SELECT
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

    cursor.execute(SQL_Command_3)

    dic_result = []

    for row in cursor.fetchall():
        print(row)
        data = {"Month-Year": f"{row[1]}-{row[0]}",
                   f"{row[3]}": row[5]}
        dic_result.append(data)


    print(dic_result)
    Database_Connection.commit()
    cursor.close()
    Database_Connection.close()

    #! Testing above