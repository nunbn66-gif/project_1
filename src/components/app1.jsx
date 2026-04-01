function App1()
{
    const user={
        firstname:"Lớp",
        lastname:"K24CNT1"
    }
    // const name="Lập trình web nâng cao";
    function format(user)
    {
        return user.firstname+" " +user.lastname
    }
    function formatname(name)
    {
        return <h2>Xin chào, {name}</h2>
    }
    const element1=(<p>{formatname("Giang")}</p>)
    const element2 =(<p>Tên tôi là : {format(user)}</p>)
    return (
        <div>
            {element1}
            {element2}
        </div>
    )
}

export default App1
