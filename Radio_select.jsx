import {useState} from 'react'

export default function Gender(){
    const [gender, setGender]= useState("male")
    const handleGender = ((event)=>{
            setGender( event.target.value)
    })

    const [batch, setBatch]= useState('bct')
    const handleBatch =((event)=>{
        setBatch( event.target.value)
    })

    return (
        <div>
            <h3 style={{color:"blue", textShadow:"1px 1px 0px brown", fontSize:"30px"}}>Select your Gender:</h3>
            <input onChange={handleGender} name="gndr" type="radio" id="male" value="male" checked={gender==="male"} />
            <label htmlFor="male">  Male</label>
            <hr></hr>
            <input onChange={handleGender} name="gndr" type="radio" id="female" value="female" checked={gender==="female"} />
            <label htmlFor="female">  Female</label>
            <hr></hr>
            <input onChange={handleGender} name="gndr" type="radio" id="other" value="other" checked={gender==="other"} />
            <label htmlFor="other">  Other</label>
            <br></br>
            <select onChange={handleBatch}>
                <option value="bct">BCT</option>
                <option value="bce">BCE</option>
                <option value="bca">BCA</option>
            </select>
            <br/>
            {batch}
    
        </div>
    )
}