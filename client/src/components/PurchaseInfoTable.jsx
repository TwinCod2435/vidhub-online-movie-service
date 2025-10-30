import React from 'react'
import Table from "react-bootstrap/Table";

const PurchaseInfoTable = ({ purchaseInfoData }) => {
  return (
    <div className="mb-4 mx-5">
      <div className="mb-3 center">
        <h3>Purchase Details</h3>
      </div>

      <Table striped bordered hover size="sm">
        <thead>
          <tr>
            <th>Price</th>
            <th>Count</th>
            <th>MovieID</th>
            <th>PurchaseID</th>
          </tr>
        </thead>
        <tbody>
          {purchaseInfoData.map((purchaseInfoData, key) => {
            return (
              <tr key={key}>
                <td>{purchaseInfoData.purchase_price}</td>
                <td>{purchaseInfoData.purchase_count}</td>
                <td>{purchaseInfoData.MovieId}</td>
                <td>{purchaseInfoData.PurchaseId}</td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  )
}

export default PurchaseInfoTable