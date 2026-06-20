const { useState } = React;

function LeaveManagement() {
  const [employeeName, setEmployeeName] = useState("");
  const [leaveDate, setLeaveDate] = useState("");
  const [status, setStatus] = useState("Pending");
  const [filter, setFilter] = useState("");
  const [leaveHistory, setLeaveHistory] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newLeave = {
      employeeName,
      leaveDate,
      status
    };

    setLeaveHistory([...leaveHistory, newLeave]);

    setEmployeeName("");
    setLeaveDate("");
    setStatus("Pending");
  };

  const filteredLeaves = leaveHistory.filter((leave) =>
    leave.employeeName
      .toLowerCase()
      .includes(filter.toLowerCase())
  );

  return (
    <div className="container">
      <h1>HR Employee Leave Management Tool</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Employee Name"
          value={employeeName}
          onChange={(e) =>
            setEmployeeName(e.target.value)
          }
          required
        />

        <input
          type="date"
          value={leaveDate}
          onChange={(e) =>
            setLeaveDate(e.target.value)
          }
          required
        />

        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        >
          <option>Pending</option>
          <option>Approved</option>
          <option>Rejected</option>
        </select>

        <button type="submit">
          Apply Leave
        </button>
      </form>

      <h3>Filter by Employee</h3>

      <input
        type="text"
        placeholder="Search employee..."
        value={filter}
        onChange={(e) =>
          setFilter(e.target.value)
        }
      />

      <h2>Leave History</h2>

      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Leave Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredLeaves.length === 0 ? (
            <tr>
              <td colSpan="3">
                No leave records found
              </td>
            </tr>
          ) : (
            filteredLeaves.map((leave, index) => (
              <tr key={index}>
                <td>{leave.employeeName}</td>
                <td>{leave.leaveDate}</td>
                <td
                  className={leave.status.toLowerCase()}
                >
                  {leave.status}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(<LeaveManagement />);