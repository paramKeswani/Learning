import { Data } from "./Accordion";
import { useState } from "react";
export default function 



Basic({items} :{items : Data[]}  )
{


    const [show , setShow] = useState<Boolean>(false);

    return(


        <>

        {
            items.map((item)=>(
            
            <div className="border" onClick={()=>{setShow(!show)}}>

                <div style={{margin :"20px"}}>
                    <div>
                        
                        {item.title}
                        </div>
<div>
            {show ? item.content :<></>}
</div>


                </div>
            
            
            
            
            </div>))
        }

        
        
        
        
        </>

    );
}