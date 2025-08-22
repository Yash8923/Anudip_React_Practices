import React, {useState} from 'react'

// Creating a functional component to use a state variable in a text field element.
function Textfieldexample() {
    const [studentname, setStudentname] = useState('');
    // Defining function to handle changes in the text field
    function displayName (event) {
        // Updating the state variable with the value entered in the text field
        setStudentname(event.target.value)
        console.log(event.target.value) // Uncomment to see
    }
    return (
        <div>
            <h2>Text Field Example</h2>
            <p>Student Name: <input type="text" name="stdname" value={studentname} onChange={displayName} placeholder="Enter Name Of Student" /></p>
            {/* Displaying data of textfield into a paragraph */}
            <p>Name Of Student: {studentname}</p>
        </div>
    )
}

export default Textfieldexample