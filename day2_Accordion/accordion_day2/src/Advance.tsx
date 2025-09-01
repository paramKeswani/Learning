import { Data } from "./Accordion";

import { useState } from "react";



export default function Advance({items} :{items : Data[]})
{
      const [num , setNum] = useState<Number>(-1);

    return ( <>

    {
            items.map((item, key)=>(

                       <div className="border" onClick={()=>{setNum(key)}}>

                <div style={{margin :"20px"}}>
                    <div>
                        
                        {item.title}
                        </div>
<div>
            {(key !== -1 && key === num ) ? item.content :<></>}
</div>


                </div>
            
            
            
            
            </div>

            

            
        ))
        }
        
        
        </>
    );



}