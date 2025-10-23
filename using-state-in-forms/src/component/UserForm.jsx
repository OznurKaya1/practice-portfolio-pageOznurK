import { useState } from 'react'
import './UserForm.css'


function UserForm() {
    const characterLimit = 200;
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        feedback: ""

    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === "feedback" && value.length > 200) {
            window.alert("You exeeced 200 charcter limit");
            return
        }
        console.log(`Updating ${name}:`, value);
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,

        }))
    }
    return (
        <div className="container">
            <h1>User Form</h1>
            <form>
                <label>
                    Name:
                    <input type="text" name="name" value={formData.name} onChange={handleChange} />
                </label>
                <label>
                    <br />
                    Email:
                    <input type="text" name="email" value={formData.email} onChange={handleChange} />
                </label>
                <label>
                    <br />
                    Feedback:
                    <textarea id="text" name="feedback" value={formData.feedback} onChange={handleChange} 
                        rows='5' cols='30' />
                    <p>{formData.feedback.length} / {characterLimit}</p>


                </label>
                <br />

                    <input type="submit" value="Submit" disabled={!formData.name || !formData.email || !formData.feedback} />
             

            </form>

            <h2> Preview </h2>
            <p>Name: {formData.name}</p>
            <p>Email: {formData.email}</p>
            <p>Feedback: {formData.feedback}</p>
        </div>

    )

}


export default UserForm;