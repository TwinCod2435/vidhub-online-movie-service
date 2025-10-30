import React from "react";
import Table from "react-bootstrap/Table";

const RentInfoTable = ({ rentInfoData }) => {
  return (
    <div className="mb-4 mx-5">
      <div className="mb-3 center">
        <h3>Rent Details</h3>
      </div>

      <Table striped bordered hover size="sm">
        <thead>
          <tr>
            <th>Price</th>
            <th># of Copies</th>
            <th>Movie ID</th>
            <th>Rental ID</th>
          </tr>
        </thead>
        <tbody>
          {rentInfoData.map((rentInfoData, key) => {
            return (
              <tr key={key}>
                <td>{rentInfoData.rent_price}</td>
                <td>{rentInfoData.rent_count}</td>
                <td>{rentInfoData.MovieId}</td>
                <td>{rentInfoData.RentalId}</td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
};

export default RentInfoTable;
