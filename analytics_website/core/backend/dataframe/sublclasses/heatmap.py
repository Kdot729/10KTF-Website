import datetime
import pandas as panda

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
        weekday_name_list = []
        month_number_list = []
        year_list = []
        year_and_month_list = []
        for i in range(0, len(Dataframe)):
                split_date = Dataframe["Date"][i][:10]

                #Note Get full weekday name 
                day_of_week_number = datetime.datetime.strptime(split_date, '%Y-%m-%d').strftime('%w')
                name_of_weekday = datetime.datetime.strptime(split_date, '%Y-%m-%d').strftime('%A')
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
                weekday_name_list.append(name_of_weekday)

        Dataframe.insert(2, "Year", year_list, True)
        Dataframe.insert(3, "Month Number", month_number_list, True)
        Dataframe.insert(4, "Weekday Number", weekday_number_list, True)
        Dataframe.insert(5, "Month Year", year_and_month_list, True)
        Dataframe.insert(6, "Weekday", weekday_name_list, True)


        #Note Sort false will preserve the order which is acendening to the current date
        Dataframe = Dataframe.groupby(["Year", "Month Number", "Weekday Number", "Month Year", "Weekday"], sort=False).sum('ETH')

        #Note Make the index as columns
        Dataframe = Dataframe.reset_index()
   
        
        Dataframe = Dataframe.sort_values(by=["Year", "Month Number", "Weekday Number"], ascending=True)

        #Note Dropping "Year", "Month Number", "Weekday Number" because we only need those columns to sort the dataframe, ascending
        #Note "Year", "Month Number", "Weekday Number" won't be relevant to the heatmap
        Dataframe = Dataframe.drop(["Year", "Month Number", "Weekday Number"], axis="columns")
        print(Dataframe)
        # print(Dataframe.to_dict(orient='records'))

        return Dataframe.to_dict(orient='records')