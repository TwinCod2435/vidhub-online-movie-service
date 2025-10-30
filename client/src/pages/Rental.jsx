import React, { useEffect, useState } from "react";
import { Row, Col, Button, BreadcrumbItem } from "react-bootstrap";
import RentalTable from "../components/RentalTable";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import axios from "axios";

const Rental = () => {
  const [rentalData, setRentalData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3005/api/rental").then((response) => {
      console.log(response);
      setRentalData(response.data)
    });
  }, []);

  return(
    <div>
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Rent History</Breadcrumb.Item> 
      </Breadcrumb>
      <RentalTable rentalData={rentalData}/>
      <div className="mb-3 center"></div>
    </div>
  );
};
export default Rental;