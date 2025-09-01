import React, { useEffect } from 'react';
import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

import Todos from './Todos';
function App() {

  interface CountryName {
    language : string;
    text : string;

  }

  interface Country {
    isoCode : string ;
    name : CountryName[];
    officialLanguages : string[];

  }


  //   interface HolidayName {
//     language: string;
//     text: string;
//   }

//   interface Holiday {
//     startDate: string;
//     endDate: string;
//     name: HolidayName[];
//   }

  interface HolidayName {
  language: string;
  text: string;
}

interface Holiday {
  startDate: string;
  endDate: string;
  name: HolidayName[];
}


const data = [

            {
            "title": "What is Github and how does it work?",
            "content":
              "GitHub is the home for all developers—a platform where you can share code, contribute to open source projects, or even automate your workflow with tools like GitHub Actions and Packages. If you’re just getting started with GitHub, you may know us best as a place for version control and collaboration.",
          },
          {
            "title": "How do I see GitHub's availability?",
            "content": "Check our real-time status report",
          },
          {
            "title": "Why is GitHub so popular?",
            "content":
              "GitHub is built by developers for developers, and we’re proud to be home to the world’s largest open source community. With 50 million developers and millions more open source projects, GitHub has become the go-to place to collaborate and build software together.",
          },





]








// const[dropValue , setDropValue ] = useState("");
const[finalObj , setFinalObj ] = useState<Holiday[] >([]);
const[countryIsoCode , setCountryIsoCode ] = useState<string >("");
const [countries , setCountries] = useState<Country[]| null>(null);

  const fetchCountriesOnce  = async() => {



    try {

      const response   = await fetch("https://openholidaysapi.org/Countries?languageIsoCode=EN");

      const res : Country[] = await response.json();
      setCountries(res);
      // console.log(res);

    }
    catch (error : any)
    {
        console.log("Error")

    }
  }

  useEffect(()=>{fetchCountriesOnce()} , []);


  const HolidaysInCountry = async() =>
    
    {


      try 
      {

        console.log(countryIsoCode);
        console.log("hi iso code");
        const response = await fetch(`https://openholidaysapi.org/PublicHolidays?countryIsoCode=${countryIsoCode}&validFrom=2023-01-01&validTo=2023-12-31&languageIsoCode=DE&subdivisionCode=DE-BE`);

        const res = await response.json();


         console.log("holidays"); 
        console.log(res);

        setFinalObj(res);



      }
      catch(error)
      {

        alert("There is  some error "+ error );

      }




  }

  useEffect(()=>{ if(countryIsoCode){HolidaysInCountry()}  }, [countryIsoCode])


// useEffect(() =>{




//   // const   gett : null = async () => 
//   // {
//   //     try {
//   //   const result = await fetch("https://openholidaysapi.org/Countries?languageIsoCode=EN");
//   //   console.log(result);
//   // } catch (error : any) {
//   //   console.error("Error:", error.message);
//   // }



//   }







// },



// [dropValue])

// const getIsoValue () => 
//   {




// }


const setIso = (abc : any) =>{

  setCountryIsoCode(abc);

}

const GetDropDownValue =   (event : any) =>
  {
    const iso = event.target.value ;


    // const country = countries?.find((abc)=> abc.isoCode == iso || null) ;

  
  // setDropValue(event.target.value);
  setCountryIsoCode(iso);
  // setCountryIsoCode()
  // console.log(dropValue);
}
  return (
    <div className="App">
      
      
      
      
  <select name="cars" id="cars" onChange={GetDropDownValue} >

    {
      countries?.map((count)=>
      (

        <option value={count.isoCode}> {count.name[0].text}   </option>



      )

      )
    }
 

</select>

  <div>{
  finalObj?.map((h , idx)=>( 

<li key={idx}> -{h.endDate}   -{h.name[0].text}</li>


  )) }</div>

  <div>{
    
    }</div>


    <Todos d={data} /> 


    </div>
  );
}

export default App;











// import React, { useEffect, useState } from "react";
// import "./App.css";

// function App() {
//   interface CountryName {
//     language: string;
//     text: string;
//   }

//   interface Country {
//     isoCode: string;
//     name: CountryName[];
//     officialLanguages: string[];
//   }

//   interface HolidayName {
//     language: string;
//     text: string;
//   }

//   interface Holiday {
//     startDate: string;
//     endDate: string;
//     name: HolidayName[];
//   }

//   const [countryIsoCode, setCountryIsoCode] = useState<string>("");
//   const [countries, setCountries] = useState<Country[] | null>(null);
//   const [holidays, setHolidays] = useState<Holiday[]>([]);

//   const fetchCountriesOnce = async () => {
//     try {
//       const response = await fetch(
//         "https://openholidaysapi.org/Countries?languageIsoCode=EN"
//       );
//       const res: Country[] = await response.json();
//       setCountries(res);
//     } catch (error) {
//       console.log("Error", error);
//     }
//   };

//   useEffect(() => {
//     fetchCountriesOnce();
//   }, []);

//   const HolidaysInCountry = async () => {
//     try {
//       const response = await fetch(
//         `https://openholidaysapi.org/PublicHolidays?countryIsoCode=${countryIsoCode}&validFrom=2023-01-01&validTo=2023-12-31&languageIsoCode=EN`
//       );
//       const res: Holiday[] = await response.json();
//       setHolidays(res);
//     } catch (error) {
//       alert("There is some error " + error);
//     }
//   };

//   useEffect(() => {
//     if (countryIsoCode) {
//       HolidaysInCountry();
//     }
//   }, [countryIsoCode]);

//   return (
//     <div className="App">
//       <select
//         name="countries"
//         id="countries"
//         onChange={(e) => setCountryIsoCode(e.target.value)}
//       >
//         <option value="">-- Select a Country --</option>
//         {countries?.map((count) => (
//           <option key={count.isoCode} value={count.isoCode}>
//             {count.name[0].text}
//           </option>
//         ))}
//       </select>

//       <div>
//         {holidays.map((h, idx) => (
//           <ul key={idx}>
//             <li>
//               {h.startDate} - {h.endDate} : {h.name[0].text}
//             </li>
//           </ul>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;





// making  of the accordion 

