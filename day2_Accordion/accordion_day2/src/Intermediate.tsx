import { useState } from "react";
import { Data } from "./Accordion";

export default function Intermediate({items} :{items : Data[]})
{


    return ( <>

         {
                items.map((item)=>(
    
                    <Accord item={item} />
                
    
                
            ))
            }
        
        
        </>
    );



}

export  function Accord({item} : {item :Data} )
{

    const [show , setShow] = useState<Boolean>(false);


    return(
        <>
         <div className="border" onClick={()=>{setShow(!show)}}>

                <div style={{margin :"20px"}}>
                    <div>
                        
                        {item.title}
                        </div>
<div>
            {show ? item.content :<></>}
</div>


                </div>
            
            
            
            
            </div>

        
        
        
        
        </>


    );



}
