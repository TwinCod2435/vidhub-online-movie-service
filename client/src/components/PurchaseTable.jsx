import React from "react";
import Table from "react-bootstrap/Table";

const PurchaseTable = ({ purchaseData }) => {
  return (
    <div className="mb-4 mx-5">
      <div className="mb-3 center">
        <h3>Purchase History</h3>
      </div>

      <Table striped bordered hover size="sm">
        <thead>
          <tr>
            <th>#</th>
            <th>Date</th>
            <th>CustomerID</th>
            <th>#</th>
          </tr>
        </thead>
        <tbody>
          {purchaseData.map((purchaseData, key) => {
            return (
              <tr key={key}>
                <td>{purchaseData.name}</td>
                <td>{purchaseData.pDate}</td>
                <td>{purchaseData.CustomerId}</td>
                <td>{purchaseData.id}</td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
};

export default PurchaseTable;
