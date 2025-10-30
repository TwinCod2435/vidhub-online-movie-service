import React from "react";
import Table from "react-bootstrap/Table";

const RentalTable = ({ rentalData }) => {
  return (
    <div className="mb-4 mx-5">
      <div className="mb-3 center">
        <h3>Rent History</h3>
      </div>

      <Table striped bordered hover size="sm">
        <thead>
          <tr>
            <th>ID</th>
            <th>CustomerID</th>
            <th>Rent ordered</th>
            <th>Deadline</th>
          </tr>
        </thead>
        <tbody>
          {rentalData.map((rentalData, key) => {
            return (
              <tr key={key}>
                <td>{rentalData.id}</td>
                <td>{rentalData.CustomerId}</td>
                <td>{rentalData.rent_date}</td>
                <td>{rentalData.return_date}</td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
};

export default RentalTable;
