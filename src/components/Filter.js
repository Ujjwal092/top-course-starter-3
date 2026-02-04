import React from 'react'
const Filter = (props) => {
    let filterData = props.filterData;
    //console.log(filterData);

    let category = props.category;
    //console.log(category); // All Initially
    let setCategory = props.setCategory;
    
  //set the category when the button is clicked
    function filterHandler(title) {
        setCategory(title);
    }

  return (
    <div className="w-11/12 flex flex-wrap max-w-max space-x-4 gap-y-4 mx-auto py-4 justify-center">
      {
        filterData.map( (data) => (
            <button
            className={`text-lg px-2 py-1 rounded-md font-medium 
            text-white bg-black hover:bg-opacity-50 border-2 transition-all duration-300
            ${category === data.title ? 
            "bg-opacity-60 border-white" 
            :
            "bg-opacity-40 border-transparent"}
            `}
             key={data.id}
             onClick ={() => filterHandler(data.title)}
             >{data.title}</button>
        ))
      }
    </div>
  )
}

export default Filter
