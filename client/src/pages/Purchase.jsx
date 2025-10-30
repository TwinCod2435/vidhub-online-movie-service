import React, { useEffect, useState } from "react";
import { Row, Col, Button } from "react-bootstrap";
import PurchaseTable from "../components/PurchaseTable";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import axios from "axios";

const Purchase = () => {
  const [purchaseData, setPurchaseData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3005/api/purchase/all").then((response) => {
      console.log(response);
      setPurchaseData(response.data)
    });
  }, []);

  return (
    <div>
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Purchase History</Breadcrumb.Item>
      </Breadcrumb>
      <PurchaseTable purchaseData={purchaseData}/>
      <div className="mb-3 center"></div>
    </div>
  );
};
export default Purchase;
