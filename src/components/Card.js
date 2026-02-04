import React from 'react'
import {FcLike,FcLikePlaceholder} from "react-icons/fc"
import { toast } from 'react-toastify';

const Card = (props) => {
    let course = props.course; 
    let likedCourses = props.likedCourses;
    let setLikedCourses = props.setLikedCourses;

    function clickHandler() {
        //likedCourses main course.id hai ya nahi ye check karna hai
        //will return true/false and if true then remove it otherwise add it
        if(likedCourses.includes(course.id)) {
            //pehle se like hua pada tha
            setLikedCourses( (prev) => prev.filter((cid)=> (cid !== course.id) )  );
            toast.warning("like removed"); //removed for that course
        }
        else {
            //pehle se like nahi hai ye course
            // if liked courses is empty then directly add otherwise append to the existing array
            if(likedCourses.length === 0 ) {
                setLikedCourses([course.id]);
            }
            else {
                //non-empty pehle se
                setLikedCourses((prev) => [...prev, course.id]);
            }
            toast.success("Liked Successfully");
        }
    }
  return (
    <div className='w-[300px] bg-bgDark bg-opacity-80 rounded-md overflow-hidden'>
       
        <div className='relative'>

           {/*image*/}
            <img src={course.image.url} alt={course.title} className="w-full h-48 object-cover"/>
           
            {/*like button*/}
            <div className='w-[40px] h-[40px] bg-white rounded-full absolute right-2 bottom-[-12px]
            grid place-items-center'>
                <button onClick={clickHandler}>
                    
                    {
                //agar ye course already liked courses me hai toh filled like icon dikhana hai otherwise empty like icon dikhana hai
                        likedCourses.includes(course.id) ? 
                        (<FcLike fontSize="1.75rem" />) //if likedCourses wle array me course.id hai toh filled like icon dikhana hai
                        :(<FcLikePlaceholder fontSize="1.75rem" />)
                    }
                </button>
            </div>
        </div>
        
     {/**heading + paragraph */}
        <div className='p-4'>
            <p className="text-white font-semibold text-lg leading-6">{course.title}</p>
            <p className='mt-2 text-white'>
                    {
                        course.description.length >100 ? 
                        (course.description.substr(0,100)) + "..." :
                        (course.description)
                    }
            </p>
        </div>
    </div>
  )
}

export default Card
