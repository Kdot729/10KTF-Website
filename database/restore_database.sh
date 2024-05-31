#!/bin/bash

pg_restore -c --user postgres --dbname 10ktf 10KTF_Backup.sql

SQL="SELECT \"ETH\" FROM \"G Tag\" WHERE \"ETH\" > 0.5 LIMIT 3"
# echo "${SQL}"

psql -U postgres -d "10ktf"
# psql -U postgres -d "10ktf" -c "${SQL}"
