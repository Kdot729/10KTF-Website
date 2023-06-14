import datetime
import pandas as panda
panda.set_option('display.max_rows', None)
panda.set_option('display.max_columns', None)
panda.set_option('display.width', None)
panda.set_option('display.max_colwidth', None)

def Create_Basic_Dataframe(Tool):   
   
    #Note Need to use "lower()" function because csv file are lowercased                     
    return panda.read_csv(f"core\\csv\\updated_{Tool.lower()}_transactions.csv",
                                        names=('Date', 'Hash', 'ETH', 'Seller', 'Buyer')
                          )        


#Organization Sunburst Charts----------------------------------------------
def create_sunburst_Dataframe(Dataframe):

    #! Might be a problem later
    #Note Ignoring the warning. Maybe solve later
    panda.set_option('mode.chained_assignment', None)   
    for i in range(0, len(Dataframe)):
            Dataframe["Date"].iloc[i] = Dataframe["Date"].iloc[i][:10]      

    #Note Group by "Date" then sum their "ETH"
    Dataframe = Dataframe.groupby("Date").sum('ETH')

    #Note Make "Date" a column
    Dataframe = Dataframe.reset_index(level=0)

    weekday_number_list = []
    month_number_list = []
    year_list = []
    year_and_month_list = []
    for i in range(0, len(Dataframe)):
            split_date = Dataframe["Date"][i][:10]

            #Note Get full weekday name 
            day_of_week_number = datetime.datetime.strptime(split_date, '%Y-%m-%d').strftime('%w')

            #Note day_of_week_number is actually a string so were checking a string
            #Note Sunday is default "0" so we make it a "7"
            if day_of_week_number == "0":
                    day_of_week_number = "7"

            #Note Get abbreviated month name
            month_number = datetime.datetime.strptime(split_date, '%Y-%m-%d').strftime('%m')

            #Note Get full year
            year = datetime.datetime.strptime(split_date, '%Y-%m-%d').strftime('%Y')

            weekday_number_list.append(day_of_week_number)
            month_number_list.append(month_number)
            year_list.append(year)
            year_and_month_list.append(f"{year}-{month_number}" )

    Dataframe.insert(2, "Year", year_list, True)
    Dataframe.insert(3, "Month Number", month_number_list, True)
    Dataframe.insert(4, "Weekday Number", weekday_number_list, True)
    Dataframe.insert(5, "Month Year", year_and_month_list, True)

    Dataframe_year = Dataframe.groupby("Year").sum("ETH").reset_index()

    #Note Group by "Month Year", then sum "ETH", then reset index
    Dataframe_month_year = Dataframe.groupby("Month Year").sum("ETH").reset_index()

    graph_Dataframe = panda.Dataframe(columns=['id', 'parent', 'value'])

    for index, row in Dataframe_year.iterrows():
        graph_Dataframe.loc[len(graph_Dataframe.index)] = [row["Year"], "Total" ,row["ETH"]]



    for index, row in Dataframe_month_year.iterrows():
        graph_Dataframe.loc[len(graph_Dataframe.index)] = [row["Month Year"], row["Month Year"][:4] ,row["ETH"]]


    for index, row in Dataframe.iterrows():
        graph_Dataframe.loc[len(graph_Dataframe.index)] = [row["Date"], row["Date"][:7] ,row["ETH"]]


    # print(graph_Dataframe['id'])

    override_text = []

    substring_checker = "0"

    for index in graph_Dataframe['id']:


            #Note If len 4 then it's the year
            if index == "Total":
                value == "Total"
            elif len(index) == 4:
                value = index

            #Note If len 7 then it's the year and month
            elif len(index) == 7:
                month = datetime.datetime.strptime(index, '%Y-%m').strftime('%b')
                value = month

            elif len(index) == 10:
                nth_day = datetime.datetime.strptime(index, '%Y-%m-%d').strftime('%d')
                #Note Check to see if "0" is in the string
                if substring_checker in nth_day:
                        #Note Remove the zero from the string
                        nth_day = nth_day.replace('0', '')
                value = f"{nth_day}th "

            override_text.append(value)

    #Note Created a new column to be the text
    graph_Dataframe["Text"] = override_text

    return graph_Dataframe
#Organization Sunburst Charts----------------------------------------------

#Organization Heatmap Charts-----------------------------------------------
def Create_Heatmap_Dataframe(Dataframe):
        
        #! Might be a problem later
        #Note Ignoring the warning. Maybe solve later
        panda.set_option('mode.chained_assignment', None)   
        for i in range(0, len(Dataframe)):
                Dataframe["Date"].iloc[i] = Dataframe["Date"].iloc[i][:10]      

        #Note Group by "Date" then sum their "ETH"
        Dataframe = Dataframe.groupby("Date").sum('ETH')

        #Note Make "Date" a column
        Dataframe = Dataframe.reset_index(level=0)

        weekday_number_list = []
        month_number_list = []
        year_list = []
        year_and_month_list = []
        for i in range(0, len(Dataframe)):
                split_date = Dataframe["Date"][i][:10]

                #Note Get full weekday name 
                day_of_week_number = datetime.datetime.strptime(split_date, '%Y-%m-%d').strftime('%w')

                #Note day_of_week_number is actually a string so were checking a string
                #Note Sunday is default "0" so we make it a "7"
                if day_of_week_number == "0":
                        day_of_week_number = "7"

                #Note Get abbreviated month name
                month_number = datetime.datetime.strptime(split_date, '%Y-%m-%d').strftime('%m')

                #Note Get full year
                year = datetime.datetime.strptime(split_date, '%Y-%m-%d').strftime('%Y')

                weekday_number_list.append(day_of_week_number)
                month_number_list.append(month_number)
                year_list.append(year)
                year_and_month_list.append(f"{month_number}-{year}" )

        Dataframe.insert(2, "Year", year_list, True)
        Dataframe.insert(3, "Month Number", month_number_list, True)
        Dataframe.insert(4, "Weekday Number", weekday_number_list, True)
        Dataframe.insert(5, "Month Year", year_and_month_list, True)


        #Note Sort false will preserve the order which is acendening to the current date
        Dataframe = Dataframe.groupby(["Year", "Month Number", "Weekday Number", "Month Year"], sort=False).sum('ETH')

        #Note Make the index as columns
        Dataframe = Dataframe.reset_index()
        # print(Dataframe)
        
        Dataframe = Dataframe.sort_values(by=["Month Number", "Weekday Number"], ascending=True)
        print(Dataframe.to_dict(orient='records'))
        #Note Get the list of "Month Year" to use to reorder Dataframe columns
        # columns_list = Dataframe["Month Year"].drop_duplicates().tolist()



        # Dataframe = panda.pivot_table(Dataframe, 
        #                                 values='ETH', 
        #                                 index=["Weekday Number"],
        #                                 columns=["Month Year"], 

        #                                 #Note If a weekday didn't have any volumne use a zero
        #                                 fill_value=0)
        # print(Dataframe)


        # #Note Changing the column order so Oct-2021 is first
        # Dataframe = Dataframe[columns_list]

        # #Note y_axis is the weekday as a number
        # #Delete? This is variable is in the graph.py
        # weekday_names_list =["Monday", "Tuesday", "Wednesday", "Thursday","Friday", "Saturday", "Sunday"]



        # z_axis = []

        # for index, row in Dataframe.iterrows():
        #         #Note Get all the values of a row and convert it to a list
        #         row_list = row.values.tolist()

        #         #Note Put the row_list into z_axis to make it a 2D array
        #         z_axis.append(row_list)

        return Dataframe.to_dict(orient='records')
#Organization Heatmap Charts-----------------------------------------------

#Organization Bar Charts---------------------------------------------------
def Create_Volume_Dataframe(Dataframe):

        #! Might be a problem later
        #Note Ignoring the warning. Maybe solve later
        panda.set_option('mode.chained_assignment', None)   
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

def Create_Transactions_Bar_Dataframe(Dataframe):      
        Amount_Sold = Dataframe["Seller"].value_counts()
        Amount_Bought =  Dataframe["Buyer"].value_counts()

        #Note Convert series to Dataframe
        Amount_Sold_Dataframe = Amount_Sold.to_frame()
        Amount_BoughtDataframe = Amount_Bought.to_frame()
        
        Amount_Sold_Dataframe = Amount_Sold_Dataframe.reset_index(level=0)
        Amount_BoughtDataframe = Amount_BoughtDataframe.reset_index(level=0)

        Amount_Sold_Dataframe.columns = ["Address", "Sold"]
        Amount_BoughtDataframe.columns = ["Address", "Bought"]

        Combined_Dataframe = panda.concat([Amount_Sold_Dataframe, Amount_BoughtDataframe], axis=0).fillna(0)
        Dataframe = Combined_Dataframe.groupby(['Address']).sum().reset_index()
        Total_Transactions = Dataframe[["Sold", "Bought"]].sum(axis=1)

        Dataframe["Total Transactions"] = Total_Transactions
        # Dataframe['Address'] = Dataframe['Address'].str.slice(0,6)
        print(Dataframe)
        # print(Buyer_Dataframe.join(Seller_Dataframe, how="outer"))
        # print(panda.merge(Buyer_Dataframe, Seller_Dataframe, left_index=True, right_index=True, how='outer'))


        # #Questionable Not sure about underneath
        # #Note combine both Dataframe and fill the NaN values with 0
        # result = (panda.concat([seller_count, buyer_count])).fillna(0)

        # #Note Rename the columns
        # result.columns = ["Address", "Sell", "Buy"] 
        # result.eval('Total = Sell + Buy', inplace=True)

        # #Note Group by address and sum the other columns
        # aggregation_functions = {'Address': 'first', 'Sell': 'sum', 'Buy': 'sum', "Total": "sum"}
        # result = result.groupby('Address', as_index=False).aggregate(aggregation_functions).reindex(columns=result.columns)

        # print(result.to_dict(orient='records'))
        return Dataframe.to_dict(orient='records')
#Organization Bar Charts---------------------------------------------------

         
def filter_columns_Dataframe(specificity, Dataframe, type_column_name):
        if specificity == "basic":
                Dataframe = Dataframe.filter(["Date", "Hash", "ETH", type_column_name])
                Dataframe = Dataframe[(Dataframe[list(Dataframe.columns)] != 0).all(axis=1)]
        elif specificity == "count transactions":
                if type_column_name != "Total":
                        Dataframe = Dataframe.filter(["Address", type_column_name])
                        Dataframe = Dataframe[(Dataframe[list(Dataframe.columns)] != 0).all(axis=1)]
        return Dataframe
