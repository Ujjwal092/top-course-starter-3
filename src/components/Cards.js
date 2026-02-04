import React from 'react'
import Card from './Card';
import { useState } from 'react';

const Cards = (props) => {
    let courses = props.courses;
    //console.log(courses);

    let category = props.category;
    const [likedCourses, setLikedCourses] = useState([]);
    
    function getCourses() {
        if(category === "All") {

            let allCourses = [];

            //from courses object me jitne bhi arrays hai unko ek single array me convert krna hai
            //FOR EACH loop lgye toh koi array milega toh uske andar ek aur FOR EACH loop lgye toh usme course data milega and usko allCourses array me push krdenge
            Object.values(courses).forEach(array => {
                array.forEach(courseData => {
                    allCourses.push(courseData); //pushing each course data into allCourses array
                })
            })
            return allCourses;
        }
        else {
            //main sirf specific categiry ka data array krunga  
            return courses[category];      
        }

    }

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-4">
      {
        //getCourses() se mujhe ya toh all courses ka array milega ya phir specific category ka array milega and 
        // usme se ek ek course data milega jisko main Card component me bhejunga as props
        getCourses().map( (course) => (
            <Card key={course.id} 
            course = {course} 
            likedCourses={likedCourses}
            setLikedCourses={setLikedCourses}/>
        ))
      }
    </div>
  )
}

export default Cards
