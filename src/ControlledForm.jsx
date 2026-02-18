import { useState } from "react"

function ControlledForm(){
    // const [inputValue, setInputValue] = useState("");

    let [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    })

    const handleSubmit = (e) => {
    e.preventDefault(); 
    console.log(formData);
    }

  return (
    <div>
        Name:{formData.name},Email:{formData.email},Password:{formData.password}

        <form onSubmit={handleSubmit}>
      <h2>Simple Form</h2>

      <input type="text" 
        onChange={(e) => setFormData({...formData,name: e.target.value})}/> <br /><br />

        <input type="email"
        onChange={(e) => setFormData({...formData,name: e.target.value})}/> <br /> <br />

        <input type="password"
        onChange={(e) => setFormData({...formData,name: e.target.value})}/> <br /> <br />

      <button onClick={() => console.log(formData)}>
        Print Data
      </button>
      </form>
    </div>
  );
}

export default ControlledForm