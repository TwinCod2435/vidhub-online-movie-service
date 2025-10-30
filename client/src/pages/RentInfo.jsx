import React, { useEffect, useState } from "react";
import { Row, Col, Button, BreadcrumbItem } from "react-bootstrap";
import RentInfoTable from "../components/RentInfoTable";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import axios from "axios";

const RentInfo = () => {
  const [rentinfoData, setRentInfoData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3005/api/rent_info/all").then((response) => {
      console.log(response);
      setRentInfoData(response.data)
    });
  }, []);

  return(
    <div>
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Rent Details</Breadcrumb.Item> 
      </Breadcrumb>
      <RentInfoTable rentInfoData={rentinfoData}/>
      <div className="mb-3 center"></div>
    </div>
  );
};
export default RentInfo;