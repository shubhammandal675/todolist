import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Todolist from './components/Todolist';
import Useeffect from './components/Useeffect';
// import Utility from './components/Utility';





export default function App() {

  return (

    <div>
   {/* <Counter/> */}

      {/* <Todolist/> */}
      <Useeffect/>
 
    </div>
  );  
}


// export function Item({ name, isPacked }) {
//   if (isPacked) {
//     return <li className="item">{name} ✅</li>;
//   }
//   return <li className="item">{name}</li>;
// }



  // Add Todo
  // const addTodo = () => {
  //   if (task.trim() === "") return;

  //   setTodos([
  //     ...todos,
  //     { id: Date.now(), text: task, completed: false }
  //   ]);

  //   setTask("");
  // };

  // Delete Todo
  // const deleteTodo = (id) => {
  //   setTodos(todos.filter((todo) => todo.id !== id));
  // };

  // Toggle Complete
  // const toggleTodo = (id) => {
  //   setTodos(
  //     todos.map((todo) =>
  //       todo.id === id
  //         ? { ...todo, completed: !todo.completed }
  //         : todo
  //     )
  //   );
  // };
  //ADD todo






// export default function Bio() {
//   return (
//    <div>
//     <div className="intro">
//       <h1>Welcome to my website!</h1>
//     </div>
    
//     <p className="summary">
//       You can find my thoughts here.
//       <br/><br/>
//       <b>And <i>pictures</i></b> of scientists!
//     </p>
//    </div>
//   );
// }



// const person ={
//   name :"Gregorio Y. Zara",
//   theme:{
//     backgroundColor:"black",
//     color:"Pink"
//   }
// };

// export default function TodoList() {
//  return (
//   <div style={person.theme}>
//     <h1>{person.name}'s Todo</h1>
//    <img className="avatar"  src="https://i.imgur.com/7vQD0fPs.jpg" alt="Gregorio Y. Zara" />
//    <ul>
//     <li>Improve the videophone</li>
//     <li>Prepare aeronautics lectures</li>
//     <li>Work on the alcohol-fuelled engine</li>

//    </ul>

// </div>
//  );

// }

// const person = {
//   name: 'Gregorio Y. Zara',
//   imageUrl:'https://i.imgur.com/7vQD0fPs.jpg',
//   theme: {
//     backgroundColor: 'black',
//     color: 'pink'
   
//   }
// };

// export default function TodoList() {
//   return (
//     <div style={person.theme}>
//       <h1>{person.name}'s Todos</h1>
//       <img
//         className="avatar"
//         src={person.imageUrl}
//         alt="Gregorio Y. Zara"
//       />
//       <ul>
//         <li>Improve the videophone</li>
//         <li>Prepare aeronautics lectures</li>
//         <li>Work on the alcohol-fuelled engine</li>
//       </ul>
//     </div>
//   );
// }



// const baseUrl = 'https://i.imgur.com/';
// const person = {
//   name: 'Gregorio Y. Zara',
//   imageId: '7vQD0fP',
//   imageSize: 's',
//   theme: {
//     backgroundColor: 'black',
//     color: 'pink'
//   }
// };

// export default function TodoList() {
//   return (
//     <div style={person.theme}>
//       <h1>{person.name}'s Todos</h1>
//       <img
//         className="avatar"
//         src={baseUrl + person.imageId + person.imageSize +'.jpg'}
//         alt={person.name}
//       />
//       <ul>
//         <li>Improve the videophone</li>
//         <li>Prepare aeronautics lectures</li>
//         <li>Work on the alcohol-fuelled engine</li>
//       </ul>
//     </div>
//   );
// }


// function Avatar({Name}) {
//   return (
//     <>
//       <p>{Name}</p>
//       <img
//       className="avatar"
//       src="https://i.imgur.com/1bX5QH6.jpg"
//       alt="Lin Lanying"
//       width={100}
//       height={100}
//     />
//     </>
    
//   );
// }
// //parent component
// export default function Profile(){
//   const namelist =["women","lady","aunt"];

//   return(
//   <>
//   {namelist.map((name) => (
//     <Avatar key={name} Name={name}/>
//     ))}
//   </>
//   ); 
// }




// function Profile({
//   imageId,
//   name,
//   profession,
//   awards,
//   discovery,
//   imageSize = 70
// }) {
//   return (
//     <section className="profile">
//       <h2>{name}</h2>
//       <img
//         className="avatar"
//         src={getImageUrl(imageId)}
//         alt={name}
//         width={imageSize}
//         height={imageSize}
//       />
//       <ul>
//         <li><b>Profession:</b> {profession}</li>
//         <li>
//           <b>Awards: {awards.length} </b>
//           ({awards.join(', ')})
//         </li>
//         <li>
//           <b>Discovered: </b>
//           {discovery}
//         </li>
//       </ul>
//     </section>
//   );
// }



// function Counter(){
//   const[count,setCounter]=useState(0);
// return(
//     <div>
//       <h1>Counter</h1>
//       <h2>{count}</h2>
//       <button onClick={()=>setCounter(count+1)}>+</button>
//       <button onClick={() => setCounter(count-1)}>-</button>
//       <button onClick={() => setCounter(0)}>Reset</button>
//     </div>
//   );
// }


