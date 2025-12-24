import { useState } from "react";

function InvoiceForm() {
  const [customerName, setCustomerName] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [LicencePlate, setLicencePlate] = useState("");
  const [VIN, setVIN] = useState("");
  const [Model, setModel] = useState("");
  const [Odometer, setOdometer] = useState("");
  const [itemName, setItemName] = useState("");
  const [JobHours, setJobHours] = useState("");
  const [Rate, setRate] = useState("");
  const [ServiceCharge, setServiceCharge] = useState("");
  const [PartsName, setPartsName] = useState("");
  const [PartsCharge, setPartsCharge] = useState("");
  



  return (
    <div style={{ padding: "20px", maxWidth: "600px" }}>
      
      {/* Company Template */}
      <h2>G-Class Diagnostic & Repair</h2>
      <p>104-13463 78 Ave, Surrey, BC V3W 0A8 </p>
      <p>Phone: 604-566-9383</p>
     
      <h2> Invoice 001</h2>
      <p>Date: mm/dd/yyyy</p>
      <p>GST No. ----------------</p>
       <hr />

      <h3>Customer Details</h3>
      <input
        placeholder="Customer Name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
      />
      <input
        placeholder="Customer Address"
        value={customerAddress}
        onChange={(e) => setCustomerAddress(e.target.value)}
      />
      <input
        placeholder="Customer Phone No."
        value={customerPhone}
        onChange={(e) => setCustomerPhone(e.target.value)}
      />
      <input
        placeholder="Licence Plate "
        value={LicencePlate}
        onChange={(e) => setLicencePlate(e.target.value)}
      />
      <input
        placeholder="VIN "
        value={VIN}
        onChange={(e) => setVIN(e.target.value)}
      />
      <input
        placeholder="Vehicle Model "
        value={Model}
        onChange={(e) => setModel(e.target.value)}
      />
      <input
        placeholder=" Odometer "
        value={Odometer}
        onChange={(e) => setOdometer(e.target.value)}
      />

      <h3>Services</h3>
      <input
        placeholder="Item Name"
        value={itemName}
        onChange={(e) => setItemName(e.target.value)}
      />
       <input
        placeholder="Hours"
        value={JobHours}
        onChange={(e) => setJobHours(e.target.value)}
      />
       <input
        placeholder="Rate"
        value={Rate}
        onChange={(e) => setRate(e.target.value)}
      />
       <input
        placeholder="ServiceCharge"
        value={ServiceCharge}
        onChange={(e) => setServiceCharge(e.target.value)}
      />
      <p>Service Total:</p>

      <h3>Parts</h3>
      <input
        placeholder="PartsName"
        value={PartsName}
        onChange={(e) => setPartsName(e.target.value)}
      />
      <input
        placeholder="PartsCharge"
        value={PartsCharge}
        onChange={(e) => setPartsCharge(e.target.value)}
      />
      <p>Parts Total:</p>
      <br />
      <p>Sub-Total:</p>
      PST@7%<br></br>
      GST@5%<br></br>
      Please Pay:

    </div>
  );
}

export default InvoiceForm;
