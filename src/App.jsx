

import './App.css'
function App() {

  const title ="Trang cá nhân";
  let user={lastname:"Bình Minh",firstname:"Nguyễn Sinh"};
  const subject="Tên";
  function format(user)
  {
    return user.firstname + " " + user.lastname;
  }
  const element= (    <div>
      <h1>Welcome, {format(user)}!</h1>
      <h2>came with subject {subject}</h2>
      <p>2+2={2}</p>
    </div>)
    console.log(title);
    console.log(user.lastname);
  return (
   element 
  )
}

export default App
