import React, {useState} from 'react'

// Creating a functional component
function Facultydetails() {
    const [facultyname, setFacultyname] = useState('');
    const [facultyage, setFacultyage] = useState('');
    const [facultyqualification, setFacultyqualification] = useState('');

    // Defining function to handle changes in the text field
    function displayName(event) {
        // Updating the state variable with the value entered in the text field
        setFacultyname(event.target.value)
    }
    function displayAge(event) {
        setFacultyage(event.target.value)
    }
    function displayQualification(event) {
        setFacultyqualification(event.target.value)
    } 
    return (
        <div>
            <h2>Faculty Details</h2>
            <p>Faculty Name: <input type="text" name="facname" value={facultyname} onChange={displayName} placeholder="Enter Name Of Faculty" /></p>
            <p>Faculty Age: <input type="text" name='facage' value={facultyage} onChange={displayAge} placeholder='Enter Age Of Faculty' /></p>
            <p>Faculty Qualification: <input type="text" name='facqualification' value={facultyqualification} onChange={displayQualification} placeholder='Enter Qualification of Faculty' /></p>
            {/* Displaying data of textfield into a paragraph */}
            <p>Name Of Faculty: {facultyname}</p>
            <p>Age Of Faculty: {facultyage}</p>
            <p>Qualification Of Faculty: {facultyqualification}</p>
        </div>
    )
}
export default Facultydetails
        
