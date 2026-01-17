

import { CloudCog, MousePointerClick } from 'lucide-react';
import { useState, useEffect } from "react";


export default function FetchOnClick() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchNow, setFetchNow] = useState(false);

  //   useEffect(() => {
  //     if (!fetchNow) return;

  //      function fetchUsers() {
  //       setLoading(true);
  // console.log("hello");
  //       const res = fetch('https://jsonplaceholder.typicode.com/todos/1')
  //       .then(response => response.json())
  //       .then(json => {
  //         const entireArray=[];
  //         console.log("users",json)

  //       entireArray.push(json);
  //       console.log("entireArray",entireArray);
  //       setUsers(entireArray)});

  //       setLoading(false);

  //     }

  //     fetchUsers();
  //   }, [fetchNow]);


  useEffect(() => {

    if (!fetchNow) return;
    async function fetchUsers() {

      const url = 'https://jsonplaceholder.typicode.com/todos/1';
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Error! status: ${response.status}`)
        }
        const result = await response.json();
        if(!result) return;
        setLoading(true);
        setTimeout(()=>{setUsers([result]),setLoading(false)},2000);
     

        console.log(result);

      }
      catch (error) {
        console.log(error);


      }
    }
    fetchUsers();
    
  },[fetchNow])

  return (
    <div className='container'>
      <button className="btn" onClick={() => setFetchNow(true)}> <MousePointerClick size={20} /> <span className='text'>Click</span></button>

      {loading && <p>Loading...</p>}

      {!loading && users.length > 0 && (
        <ul>
          {users.map((user) => (
            <li key={user.id}>{user.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

