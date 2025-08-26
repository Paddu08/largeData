"use client";
import * as React from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";


type Flight = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  gender: string;
  flight_number: string;
  airline_name: string;
  departure_airport: string;
  departure_city: string;
  departure_country: string;
  departure_time: string;
  arrival_airport: string;
  arrival_city: string;
  duration_hours: number;
};

export default function FlightTable() {
  const [data, setData] = React.useState<Flight[]>([]);
  const [loading, setLoading] = React.useState(true);
  console.log("API KEY:", process.env.NEXT_PUBLIC_API_KEY);


  React.useEffect(() => {
    async function loadData() {
      const res = await fetch(
        `https://my.api.mockaroo.com/flight.json?key=${process.env.NEXT_PUBLIC_API_KEY}`
      );
      const json = await res.json();
      setData(json);
      setLoading(false);
    }
    loadData();
  }, []);

  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "first_name", headerName: "First Name", width: 130 },
    { field: "last_name", headerName: "Last Name", width: 130 },
    { field: "email", headerName: "Email", width: 200 },
    { field: "gender", headerName: "Gender", width: 100 },
    { field: "flight_number", headerName: "Flight No.", width: 120 },
    { field: "airline_name", headerName: "Airline", width: 160 },
    { field: "departure_airport", headerName: "Dep. Airport", width: 180 },
    { field: "departure_city", headerName: "Dep. City", width: 150 },
    { field: "departure_country", headerName: "Dep. Country", width: 160 },
    { field: "departure_time", headerName: "Dep. Time", width: 120 },
    { field: "arrival_airport", headerName: "Arr. Airport", width: 180 },
    { field: "arrival_city", headerName: "Arr. City", width: 150 },
    { field: "duration_hours", headerName: "Duration (hrs)", width: 130 },
  ];

  return (
    <div style={{ height: 600, width: "100%" }}>
      <DataGrid
        rows={data}
        columns={columns}
        loading={loading}
        initialState={{
        }}
        disableRowSelectionOnClick
      />
    </div>
  );
}
