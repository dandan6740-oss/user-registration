import { useState } from "react";

const hobbies = [
  {
    value: "music",
    name: "Music",
  },
  {
    value: "movie",
    name: "Movies",
  },
  {
    value: "plastic-model",
    name: "Plastic Model",
  },
];

const genders = [
  {
    value: "male",
    name: "Male",
  },
  {
    value: "female",
    name: "Female",
  },
  {
    value: "others",
    name: "Others",
  },
];

const departmentPositions = {
  Accounting: [
    { value: "accountant", name: "Accountant" },
    { value: "auditor", name: "Auditor" },
    { value: "financial-analyst", name: "Financial Analyst" },
  ],
  IT: [
    { value: "general-staff", name: "General Staff" },
    { value: "developer", name: "Developer" },
    { value: "system-analyst", name: "System Analyst" },
  ],
  HR: [
    { value: "recruiter", name: "Recruiter" },
    { value: "hr-officer", name: "HR Officer" },
    { value: "hr-manager", name: "HR Manager" },
  ],
};

const departments = Object.keys(departmentPositions);

const defaultFormState = {
  username: "",
  firstname: "",
  lastname: "",
  gender: "male",
  hobbies: [],
  department: departments[0],
  jobPosition: departmentPositions[departments[0]][0].value,
};

function UserRegistration() {
  const [formData, setFormData] = useState(defaultFormState);
  const [submittedData, setSubmittedData] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleHobbyChange = (e) => {
    const { value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      hobbies: checked
        ? [...prev.hobbies, value]
        : prev.hobbies.filter((h) => h !== value),
    }));
  };

  const handleDepartmentChange = (e) => {
    const selectedDept = e.target.value;
    const firstPosition = departmentPositions[selectedDept][0].value;
    setFormData((prev) => ({
      ...prev,
      department: selectedDept,
      jobPosition: firstPosition,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData);
  };

  const handleReset = () => {
    setFormData(defaultFormState);
    setSubmittedData(null);
  };

  const availablePositions = departmentPositions[formData.department] || [];

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>User Registration</h2>
      <hr />

      <form onSubmit={handleSubmit}>
        <div style={styles.row}>
          <label htmlFor="username" style={styles.label}>
            Username
          </label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            style={styles.input}
          />
        </div>

        <div style={styles.row}>
          <label htmlFor="firstname" style={styles.label}>
            Firstname
          </label>
          <input
            type="text"
            id="firstname"
            name="firstname"
            value={formData.firstname}
            onChange={handleInputChange}
            style={styles.input}
          />
        </div>

        <div style={styles.row}>
          <label htmlFor="lastname" style={styles.label}>
            Lastname
          </label>
          <input
            type="text"
            id="lastname"
            name="lastname"
            value={formData.lastname}
            onChange={handleInputChange}
            style={styles.input}
          />
        </div>

        <div style={styles.row}>
          <label style={styles.label}>Gender</label>
          <div style={styles.inlineGroup}>
            {genders.map((g, index) => (
              <label key={g.value} htmlFor={`gender-${index}`} style={styles.optionLabel}>
                <input
                  type="radio"
                  id={`gender-${index}`}
                  name="gender"
                  value={g.value}
                  checked={formData.gender === g.value}
                  onChange={handleInputChange}
                />
                {g.name}
              </label>
            ))}
          </div>
        </div>

        <div style={styles.row}>
          <label style={styles.label}>Hobbies</label>
          <div style={styles.inlineGroup}>
            {hobbies.map((h, index) => (
              <label key={h.value} htmlFor={`hobby-${index}`} style={styles.optionLabel}>
                <input
                  type="checkbox"
                  id={`hobby-${index}`}
                  name="hobbies"
                  value={h.value}
                  checked={formData.hobbies.includes(h.value)}
                  onChange={handleHobbyChange}
                />
                {h.name}
              </label>
            ))}
          </div>
        </div>

        <div style={styles.row}>
          <label htmlFor="department" style={styles.label}>
            Department
          </label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleDepartmentChange}
            style={styles.select}
          >
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <div style={styles.row}>
          <label htmlFor="jobPosition" style={styles.label}>
            Job Position
          </label>
          <select
            id="jobPosition"
            name="jobPosition"
            value={formData.jobPosition}
            onChange={handleInputChange}
            style={styles.select}
          >
            {availablePositions.map((pos) => (
              <option key={pos.value} value={pos.value}>
                {pos.name}
              </option>
            ))}
          </select>
        </div>

        <hr />

        <div style={styles.buttonGroup}>
          <button type="button" onClick={handleReset} style={styles.resetBtn}>
            Reset
          </button>
          <button type="submit" style={styles.submitBtn}>
            Submit
          </button>
        </div>
      </form>

      {submittedData && (
        <div style={styles.result}>
          <div style={styles.resultRow}>
            <span style={styles.label}>Username</span>
            <span>{submittedData.username}</span>
          </div>
          <div style={styles.resultRow}>
            <span style={styles.label}>Firstname</span>
            <span>{submittedData.firstname}</span>
          </div>
          <div style={styles.resultRow}>
            <span style={styles.label}>Lastname</span>
            <span>{submittedData.lastname}</span>
          </div>
          <div style={styles.resultRow}>
            <span style={styles.label}>Hobbies</span>
            <span>{submittedData.hobbies.join(",")}</span>
          </div>
          <div style={styles.resultRow}>
            <span style={styles.label}>Gender</span>
            <span>{submittedData.gender}</span>
          </div>
          <div style={styles.resultRow}>
            <span style={styles.label}>Department</span>
            <span>{submittedData.department}</span>
          </div>
          <div style={styles.resultRow}>
            <span style={styles.label}>Job</span>
            <span>{submittedData.jobPosition}</span>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "700px",
    margin: "2rem auto",
    padding: "1.5rem",
    fontFamily: "system-ui, -apple-system, sans-serif",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
    backgroundColor: "#ffffff",
  },
  title: {
    margin: "0 0 0.5rem 0",
    fontSize: "1.25rem",
    color: "#374151",
  },
  row: {
    display: "flex",
    alignItems: "center",
    marginBottom: "0.75rem",
  },
  label: {
    width: "130px",
    color: "#6b7280",
    fontSize: "0.95rem",
  },
  input: {
    padding: "0.35rem 0.5rem",
    width: "220px",
    border: "1px solid #374151",
    borderRadius: "3px",
  },
  select: {
    padding: "0.35rem 0.5rem",
    minWidth: "160px",
    border: "1px solid #374151",
    borderRadius: "3px",
  },
  inlineGroup: {
    display: "flex",
    gap: "1rem",
    alignItems: "center",
  },
  optionLabel: {
    display: "flex",
    alignItems: "center",
    gap: "0.3rem",
    color: "#4b5563",
    fontSize: "0.95rem",
    cursor: "pointer",
  },
  buttonGroup: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "0.5rem",
    marginTop: "0.75rem",
  },
  resetBtn: {
    padding: "0.45rem 1rem",
    backgroundColor: "#d1d5db",
    border: "1px solid #6b7280",
    borderRadius: "5px",
    cursor: "pointer",
  },
  submitBtn: {
    padding: "0.45rem 1rem",
    backgroundColor: "#0000ff",
    color: "#ffffff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  result: {
    marginTop: "1.25rem",
    color: "#4b5563",
  },
  resultRow: {
    display: "flex",
    marginBottom: "0.35rem",
  },
};

export default UserRegistration;