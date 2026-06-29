import { useEffect, useState } from "react";
import Card from "./components/Card";
import "./App.css";

function App() {
  const [userData, setUser] = useState([]);
  useEffect(()=>{
    fetch("https://api.github.com/users")
    .then((res)=>res.json())
    .then((data)=>{   
    setUser(data)
    })
  
  },[])

  return (
    <>
    <h1>GitHub Users App</h1>
      <div className="cardContainer">
      
        {
          userData.map((user)=>{
          
            return(
              <Card userName={user.login}
              profilePic={user.avatar_url}
              profileUrl={user.html_url}
              />
            )
          })
        }
      </div>
    </>
  );
}

export default App;
