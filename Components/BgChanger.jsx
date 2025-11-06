import React from 'react'
import { useState } from 'react'

function BgChanger() {
    const [color, setColor] = useState("olive")

    return (
        <>
            <div className='bgChanger' style={{ width: "100vw", height: "100vh", margin: "0", padding: "0", backgroundColor: color,transition : "0.5s",  }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "20px" }}>
  

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "20px", boxShadow: "0 10px 20px rgba(0, 0, 0, 0.5)", backgroundColor: "white", height: "50px", width: "auto", border: "none", borderRadius: "20px", padding : "20px", marginTop : "45vh" }}>
                        <button onClick={()=> setColor("red")} style={{ border: "none", borderRadius: "15px", padding: "12px", fontSize: "1rem", fontWeight: "700", backgroundColor: 'red', color: "white", boxShadow: "0 10px 20px rgba(0, 0, 0, 0.5)" }}>Red</button>
                        <button onClick={()=> setColor("green")} style={{ border: "none", borderRadius: "15px", padding: "12px", fontSize: "1rem", fontWeight: "700", backgroundColor: 'green', color: "white", boxShadow: "0 10px 20px rgba(0, 0, 0, 0.5)" }}>Green</button>
                        <button onClick={()=> setColor("blue")} style={{ border: "none", borderRadius: "15px", padding: "12px", fontSize: "1rem", fontWeight: "700", backgroundColor: 'blue', color: "white", boxShadow: "0 10px 20px rgba(0, 0, 0, 0.5)" }}>Blue</button>
                        <button onClick={()=> setColor("yellow")} style={{ border: "none", borderRadius: "15px", padding: "12px", fontSize: "1rem", fontWeight: "700", backgroundColor: 'yellow', color: "white", boxShadow: "0 10px 20px rgba(0, 0, 0, 0.5)" }}>Yellow</button>

                    </div>
                </div>

            </div>


        </>
    )
}

export default BgChanger

