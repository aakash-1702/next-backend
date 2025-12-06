import React from 'react';
import axios from 'axios';

const page = async () => {
  const res = await axios.get("http://localhost:3000/api/getAllUsers");
  const data = await res.data;
  return (
    <div>
      <h1>
        {JSON.stringify({data})}
      </h1>
    </div>
  )
}

export default page

