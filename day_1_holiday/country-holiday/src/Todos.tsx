
import React, { useEffect } from 'react';
import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

interface Data 
{

    title : string ;
    content : string; 

}

function Todos(d )
{

    const updatedArray = d.map((obj) => ({...obj , val : false}));

    // const array = new Array(props.length).fill(false);






    return (
    <div>

        {

            updatedArray.map((arr)=>(


                <>

                <div className='first' >{arr.title}</div>
                <div  className='second' onClick={() =>{ arr.val = !arr.val }} >{arr.val ? <div> arr.content </div> : <span></span>}</div>
                </>

            ))
        }

        
        
        
        
        </div>    
    );









}


export default Todos ;