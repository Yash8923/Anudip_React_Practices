import React from 'react'
import { DisplayStudent, DisplayStandard, DisplayAge, } from './student.jsx'
import { DisplayCourseName, DisplayCourseDuration, DisplayCourseDescription } from './Course.jsx'
import { DisplayFacultyName, DisplayQualification } from './Faculty.jsx'


function App() {
    return (
        <div>
            <h1>Welcome to the Student Portal</h1>
            <DisplayStudent />
            <DisplayStandard />
            <DisplayAge />
            <hr />
            <h1>Course Details</h1>
            <DisplayCourseName />
            <DisplayCourseDuration />
            <DisplayCourseDescription />
            <hr />
            <h1>Faculty Details</h1>
            <DisplayFacultyName />
            <DisplayQualification />
            <hr />
            <h2>Thank you for visiting!</h2>
        </div>

    )
}

export default App
