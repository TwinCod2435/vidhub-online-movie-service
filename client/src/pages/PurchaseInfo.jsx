import React, { useEffect, useState } from "react";
import { Row, Col, Button } from "react-bootstrap";
import PurchaseInfoTable from "../components/PurchaseInfoTable";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import axios from "axios";

const PurchaseInfo = () => {
  const [purchaseInfoData, setPurchaseInfoData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3005/api/purchase_info/all").then((response) => {
      console.log(response);
      setPurchaseInfoData(response.data);
    });
  }, []);

  return (
    <div>
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Purchase Details</Breadcrumb.Item>
      </Breadcrumb>
      <PurchaseInfoTable purchaseInfoData={purchaseInfoData} />
      <div className="mb-3 center"></div>
    </div>
  );
};

export default PurchaseInfo;
