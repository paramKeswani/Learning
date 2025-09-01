

// my approach 


// import { useState } from "react";

export interface Data {
    title : string ;
    content :string ;
}

export interface FinalData
{

    items : Data[]

    

}




// export default function 



// Accordion({items} :{items : Data[]}  )
// {


//     const [show , setShow] = useState<Boolean>(false);

//     return(


//         <>

//         {
//             items.map((item)=>(
            
//             <div className="border" onClick={()=>{setShow(!show)}}>

//                 <div style={{margin :"20px"}}>
//                     <div>
                        
//                         {item.title}
//                         </div>
// <div>
//             {show ? item.content :<></>}
// </div>


//                 </div>
            
            
            
            
//             </div>))
//         }

        
        
        
        
//         </>

//     );
// }




// Task 1 solution 


// import { useState } from "react";

// export interface Data {
//     title : string ;
//     content :string ;
// }

// export interface FinalData
// {

//     items : Data[]

    

// }




// export default function 



// Accordion({items} :{items : Data[]}  )
// {


//     // const [show , setShow] = useState<Boolean>(false);

//     return(


//         <>

//         {
//             items.map((item)=>(

//                 <Accord item={item} />
            

            
//         ))
//         }

        
        
        
        
//         </>

//     );
// }


// export  function Accord({item} : {item :Data} )
// {

//     const [show , setShow] = useState<Boolean>(false);


//     return(
//         <>
//          <div className="border" onClick={()=>{setShow(!show)}}>

//                 <div style={{margin :"20px"}}>
//                     <div>
                        
//                         {item.title}
//                         </div>
// <div>
//             {show ? item.content :<></>}
// </div>


//                 </div>
            
            
            
            
//             </div>

        
        
        
        
//         </>


//     );



// }



// Task 2 solution 

// import { useState } from "react";

// export interface Data {
//     title : string ;
//     content :string ;
// }

// export interface FinalData
// {

//     items : Data[]

    

// }




// export default function 



// Accordion({items} :{items : Data[]}  )
// {


//     const [num , setNum] = useState<Number>(-1);

//     return(


//         <>

//         {
//             items.map((item, key)=>(

//                        <div className="border" onClick={()=>{setNum(key)}}>

//                 <div style={{margin :"20px"}}>
//                     <div>
                        
//                         {item.title}
//                         </div>
// <div>
//             {(key !== -1 && key === num ) ? item.content :<></>}
// </div>


//                 </div>
            
            
            
            
//             </div>

            

            
//         ))
//         }

        
        
        
        
//         </>

//     );
// }


// export  function Accord({item} : {item :Data} )
// {

//     const [show , setShow] = useState<Boolean>(false);


//     return(
//         <>
//          <div className="border" onClick={()=>{setShow(!show)}}>

//                 <div style={{margin :"20px"}}>
//                     <div>
                        
//                         {item.title}
//                         </div>
// <div>
//             {show ? item.content :<></>}
// </div>


//                 </div>
            
            
            
            
//             </div>

        
        
        
        
//         </>


//     );



// }